using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _db;
    public UsersController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var users = await _db.AdminUsers
            .Select(u => new { u.Id, u.Username, u.FullName, u.Email, u.Phone, u.Role, u.IsApproved, u.CreatedAt })
            .OrderByDescending(u => u.CreatedAt)
            .ToListAsync();
        return Ok(users);
    }

    [HttpGet("pending")]
    public async Task<IActionResult> GetPending()
    {
        var users = await _db.AdminUsers
            .Where(u => !u.IsApproved)
            .Select(u => new { u.Id, u.Username, u.FullName, u.Email, u.Phone, u.Role, u.IsApproved, u.CreatedAt })
            .OrderByDescending(u => u.CreatedAt)
            .ToListAsync();
        return Ok(users);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var user = await _db.AdminUsers
            .Where(u => u.Id == id)
            .Select(u => new { u.Id, u.Username, u.FullName, u.Email, u.Phone, u.Role, u.IsApproved, u.CreatedAt })
            .FirstOrDefaultAsync();
        if (user == null) return NotFound();
        return Ok(user);
    }

    [HttpPut("{id}/approve")]
    public async Task<IActionResult> Approve(int id)
    {
        var user = await _db.AdminUsers.FindAsync(id);
        if (user == null) return NotFound();
        user.IsApproved = true;
        await _db.SaveChangesAsync();
        return Ok(new { message = $"User '{user.Username}' approved successfully" });
    }

    [HttpPut("{id}/reject")]
    public async Task<IActionResult> Reject(int id)
    {
        var user = await _db.AdminUsers.FindAsync(id);
        if (user == null) return NotFound();
        user.IsApproved = false;
        await _db.SaveChangesAsync();
        return Ok(new { message = $"User '{user.Username}' rejected" });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var user = await _db.AdminUsers.FindAsync(id);
        if (user == null) return NotFound();
        if (user.Role == "Admin") return BadRequest(new { message = "Cannot delete admin users" });
        _db.AdminUsers.Remove(user);
        await _db.SaveChangesAsync();
        return Ok(new { message = "User deleted" });
    }
}
