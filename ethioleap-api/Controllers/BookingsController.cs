using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly AppDbContext _db;
    public BookingsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? status)
    {
        var query = _db.VisitBookings.AsQueryable();
        if (!string.IsNullOrEmpty(status))
            query = query.Where(b => b.Status == status);
        return Ok(await query.OrderByDescending(b => b.CreatedAt).ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.VisitBookings.FindAsync(id);
        return item == null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] VisitBookingDto dto)
    {
        var item = new VisitBooking
        {
            FullName = dto.FullName,
            Email = dto.Email,
            Phone = dto.Phone,
            VisitDate = dto.VisitDate,
            NumberOfVisitors = dto.NumberOfVisitors,
            Purpose = dto.Purpose,
            Notes = dto.Notes
        };
        _db.VisitBookings.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] VisitBookingStatusDto dto)
    {
        var item = await _db.VisitBookings.FindAsync(id);
        if (item == null) return NotFound();
        item.Status = dto.Status;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.VisitBookings.FindAsync(id);
        if (item == null) return NotFound();
        _db.VisitBookings.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
