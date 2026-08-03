using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ContentController : ControllerBase
{
    private readonly AppDbContext _db;
    public ContentController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? section)
    {
        var query = _db.SiteContents.AsQueryable();
        if (!string.IsNullOrEmpty(section))
            query = query.Where(s => s.Section == section);
        return Ok(await query.OrderBy(s => s.Key).ToListAsync());
    }

    [HttpGet("public")]
    public async Task<IActionResult> GetPublic()
    {
        var contents = await _db.SiteContents.OrderBy(s => s.Key).ToListAsync();
        var grouped = contents.GroupBy(c => c.Section)
            .ToDictionary(g => g.Key ?? "general", g => g.ToDictionary(c => c.Key, c => c.Value));
        return Ok(grouped);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.SiteContents.FindAsync(id);
        return item == null ? NotFound() : Ok(item);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] SiteContentDto dto)
    {
        var item = await _db.SiteContents.FindAsync(id);
        if (item == null) return NotFound();
        item.Value = dto.Value;
        item.ImageUrl = dto.ImageUrl ?? item.ImageUrl;
        item.Section = dto.Section ?? item.Section;
        item.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpPut("bulk")]
    public async Task<IActionResult> BulkUpdate([FromBody] List<SiteContentDto> dtos)
    {
        foreach (var dto in dtos)
        {
            var item = await _db.SiteContents.FirstOrDefaultAsync(s => s.Key == dto.Key);
            if (item != null)
            {
                item.Value = dto.Value;
                if (dto.ImageUrl != null) item.ImageUrl = dto.ImageUrl;
                if (dto.Section != null) item.Section = dto.Section;
                item.UpdatedAt = DateTime.UtcNow;
            }
            else
            {
                _db.SiteContents.Add(new SiteContent
                {
                    Key = dto.Key,
                    Value = dto.Value,
                    Section = dto.Section,
                    ImageUrl = dto.ImageUrl,
                    ContentType = dto.ContentType ?? "text"
                });
            }
        }
        await _db.SaveChangesAsync();
        return Ok(new { message = "Content updated successfully" });
    }
}
