using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProjectsController : ControllerBase
{
    private readonly AppDbContext _db;
    public ProjectsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
        => Ok(await _db.Projects.Where(p => !p.IsDeleted).ToListAsync());

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.Projects.FindAsync(id);
        return item == null || item.IsDeleted ? NotFound() : Ok(item);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ProjectDto dto)
    {
        var item = new Project { Title = dto.Title, Description = dto.Description, ImageUrl = dto.ImageUrl, Location = dto.Location };
        _db.Projects.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] ProjectDto dto)
    {
        var item = await _db.Projects.FindAsync(id);
        if (item == null) return NotFound();
        item.Title = dto.Title;
        item.Description = dto.Description;
        item.ImageUrl = dto.ImageUrl;
        item.Location = dto.Location;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Projects.FindAsync(id);
        if (item == null) return NotFound();
        item.IsDeleted = true;
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
