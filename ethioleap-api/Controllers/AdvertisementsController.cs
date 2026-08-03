using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AdvertisementsController : ControllerBase
{
    private readonly AppDbContext _db;
    public AdvertisementsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] bool? activeOnly)
    {
        var query = _db.Advertisements.AsQueryable();
        if (activeOnly == true)
        {
            var now = DateTime.UtcNow;
            query = query.Where(a => a.IsActive && a.StartDate <= now && (a.EndDate == null || a.EndDate >= now));
        }
        return Ok(await query.OrderBy(a => a.DisplayOrder).ThenByDescending(a => a.CreatedAt).ToListAsync());
    }

    [HttpGet("public/{position}")]
    public async Task<IActionResult> GetPublic(string position)
    {
        var now = DateTime.UtcNow;
        var items = await _db.Advertisements
            .Where(a => a.IsActive && a.Position == position && a.StartDate <= now && (a.EndDate == null || a.EndDate >= now))
            .OrderBy(a => a.DisplayOrder)
            .ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.Advertisements.FindAsync(id);
        return item == null ? NotFound() : Ok(item);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AdvertisementDto dto)
    {
        var item = new Advertisement
        {
            Title = dto.Title,
            Description = dto.Description,
            ImageUrl = dto.ImageUrl,
            VideoUrl = dto.VideoUrl,
            LinkUrl = dto.LinkUrl,
            LinkTarget = dto.LinkTarget,
            Position = dto.Position,
            DisplayOrder = dto.DisplayOrder,
            IsActive = dto.IsActive,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate
        };
        _db.Advertisements.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] AdvertisementDto dto)
    {
        var item = await _db.Advertisements.FindAsync(id);
        if (item == null) return NotFound();
        item.Title = dto.Title;
        item.Description = dto.Description;
        item.ImageUrl = dto.ImageUrl;
        item.VideoUrl = dto.VideoUrl;
        item.LinkUrl = dto.LinkUrl;
        item.LinkTarget = dto.LinkTarget;
        item.Position = dto.Position;
        item.DisplayOrder = dto.DisplayOrder;
        item.IsActive = dto.IsActive;
        item.StartDate = dto.StartDate;
        item.EndDate = dto.EndDate;
        item.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Advertisements.FindAsync(id);
        if (item == null) return NotFound();
        _db.Advertisements.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
