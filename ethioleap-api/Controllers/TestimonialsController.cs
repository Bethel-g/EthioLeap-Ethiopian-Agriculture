using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestimonialsController : ControllerBase
{
    private readonly AppDbContext _db;
    public TestimonialsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
        => Ok(await _db.Testimonials.Where(t => !t.IsDeleted).ToListAsync());

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.Testimonials.FindAsync(id);
        return item == null || item.IsDeleted ? NotFound() : Ok(item);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TestimonialDto dto)
    {
        var item = new Testimonial { Name = dto.Name, Role = dto.Role, Quote = dto.Quote, ImageUrl = dto.ImageUrl };
        _db.Testimonials.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] TestimonialDto dto)
    {
        var item = await _db.Testimonials.FindAsync(id);
        if (item == null) return NotFound();
        item.Name = dto.Name;
        item.Role = dto.Role;
        item.Quote = dto.Quote;
        item.ImageUrl = dto.ImageUrl;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Testimonials.FindAsync(id);
        if (item == null) return NotFound();
        item.IsDeleted = true;
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
