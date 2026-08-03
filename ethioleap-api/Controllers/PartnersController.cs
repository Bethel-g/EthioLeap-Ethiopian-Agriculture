using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PartnersController : ControllerBase
{
    private readonly AppDbContext _db;
    public PartnersController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
        => Ok(await _db.Partners.Where(p => !p.IsDeleted).ToListAsync());

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.Partners.FindAsync(id);
        return item == null || item.IsDeleted ? NotFound() : Ok(item);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] PartnerDto dto)
    {
        var item = new Partner { Name = dto.Name, LogoUrl = dto.LogoUrl, WebsiteUrl = dto.WebsiteUrl };
        _db.Partners.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] PartnerDto dto)
    {
        var item = await _db.Partners.FindAsync(id);
        if (item == null) return NotFound();
        item.Name = dto.Name;
        item.LogoUrl = dto.LogoUrl;
        item.WebsiteUrl = dto.WebsiteUrl;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Partners.FindAsync(id);
        if (item == null) return NotFound();
        item.IsDeleted = true;
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
