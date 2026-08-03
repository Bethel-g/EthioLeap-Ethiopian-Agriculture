using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ContactsController : ControllerBase
{
    private readonly AppDbContext _db;
    public ContactsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] bool? unread)
    {
        var query = _db.ContactMessages.AsQueryable();
        if (unread == true)
            query = query.Where(c => !c.IsRead);
        return Ok(await query.OrderByDescending(c => c.CreatedAt).ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.ContactMessages.FindAsync(id);
        if (item == null) return NotFound();
        if (!item.IsRead)
        {
            item.IsRead = true;
            await _db.SaveChangesAsync();
        }
        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ContactMessageDto dto)
    {
        var item = new ContactMessage
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Subject = dto.Subject,
            Message = dto.Message
        };
        _db.ContactMessages.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.ContactMessages.FindAsync(id);
        if (item == null) return NotFound();
        _db.ContactMessages.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
