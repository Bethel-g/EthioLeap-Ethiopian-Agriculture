using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public AuthController(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    private static string HashPassword(string password)
    {
        using var sha = SHA256.Create();
        var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToBase64String(bytes);
    }

    private string GenerateJwtToken(AdminUser user)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(
            _config["Jwt:Key"] ?? "EthioLeap-Super-Secret-JWT-Key-2024-Change-In-Production!"));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Username),
            new Claim(ClaimTypes.GivenName, user.FullName ?? user.Username),
            new Claim(ClaimTypes.Role, user.Role),
        };

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var hash = HashPassword(dto.Password);
        var user = await _db.AdminUsers.FirstOrDefaultAsync(
            u => u.Username == dto.Username && u.PasswordHash == hash);

        if (user == null)
            return Ok(new AuthResponseDto { Success = false, Message = "Invalid username or password" });

        if (!user.IsApproved)
            return Ok(new AuthResponseDto { Success = false, Message = "Your account is pending approval. Please wait for admin approval." });

        var token = GenerateJwtToken(user);
        return Ok(new AuthResponseDto
        {
            Success = true,
            Token = token,
            Username = user.Username,
            FullName = user.FullName,
            Role = user.Role,
            Message = "Login successful"
        });
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Password))
            return BadRequest(new { message = "Username and password are required" });

        if (dto.Username.Length < 3)
            return BadRequest(new { message = "Username must be at least 3 characters" });

        if (dto.Password.Length < 6)
            return BadRequest(new { message = "Password must be at least 6 characters" });

        var exists = await _db.AdminUsers.AnyAsync(u => u.Username == dto.Username);
        if (exists)
            return Ok(new AuthResponseDto { Success = false, Message = "Username already exists" });

        var user = new AdminUser
        {
            Username = dto.Username,
            PasswordHash = HashPassword(dto.Password),
            FullName = dto.FullName,
            Email = dto.Email,
            Phone = dto.Phone,
            Role = "User",
            IsApproved = false,
            CreatedAt = DateTime.UtcNow
        };

        _db.AdminUsers.Add(user);
        await _db.SaveChangesAsync();

        return Ok(new AuthResponseDto
        {
            Success = true,
            Message = "Registration successful. Your account is pending admin approval."
        });
    }

    [Authorize]
    [HttpGet("profile")]
    public async Task<IActionResult> Profile()
    {
        var username = User.Identity?.Name;
        var user = await _db.AdminUsers.FirstOrDefaultAsync(u => u.Username == username);
        if (user == null) return NotFound();
        return Ok(new
        {
            user.Id,
            user.Username,
            user.FullName,
            user.Email,
            user.Phone,
            user.Role,
            user.IsApproved,
            user.CreatedAt
        });
    }
}
