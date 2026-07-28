using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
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
    public AuthController(AppDbContext db) => _db = db;

    private static string HashPassword(string password)
    {
        using var sha = SHA256.Create();
        var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToBase64String(bytes);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var hash = HashPassword(dto.Password);
        var user = await _db.AdminUsers.FirstOrDefaultAsync(u => u.Username == dto.Username && u.PasswordHash == hash);
        if (user == null)
            return Ok(new AuthResponseDto { Success = false, Message = "Invalid username or password" });

        var token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
        return Ok(new AuthResponseDto
        {
            Success = true,
            Token = token,
            Username = user.Username,
            FullName = user.FullName,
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
            CreatedAt = DateTime.UtcNow
        };

        _db.AdminUsers.Add(user);
        await _db.SaveChangesAsync();

        var token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
        return Ok(new AuthResponseDto
        {
            Success = true,
            Token = token,
            Username = user.Username,
            FullName = user.FullName,
            Message = "Registration successful"
        });
    }

    [HttpGet("profile")]
    public async Task<IActionResult> Profile([FromQuery] string username)
    {
        var user = await _db.AdminUsers.FirstOrDefaultAsync(u => u.Username == username);
        if (user == null) return NotFound();
        return Ok(new { user.Username, user.FullName, user.Email, user.CreatedAt });
    }
}
