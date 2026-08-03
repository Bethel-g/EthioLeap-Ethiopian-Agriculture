using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NewsController : ControllerBase
{
    private readonly AppDbContext _db;
    public NewsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] bool? publishedOnly)
    {
        var query = _db.NewsArticles.AsQueryable();
        if (publishedOnly == true)
            query = query.Where(n => n.IsPublished);
        return Ok(await query.OrderByDescending(n => n.CreatedAt).ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.NewsArticles.FindAsync(id);
        return item == null ? NotFound() : Ok(item);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] NewsArticleDto dto)
    {
        var item = new NewsArticle
        {
            Title = dto.Title,
            Summary = dto.Summary,
            Content = dto.Content,
            ImageUrl = dto.ImageUrl,
            Author = dto.Author,
            IsPublished = dto.IsPublished
        };
        _db.NewsArticles.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] NewsArticleDto dto)
    {
        var item = await _db.NewsArticles.FindAsync(id);
        if (item == null) return NotFound();
        item.Title = dto.Title;
        item.Summary = dto.Summary;
        item.Content = dto.Content;
        item.ImageUrl = dto.ImageUrl;
        item.Author = dto.Author;
        item.IsPublished = dto.IsPublished;
        item.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.NewsArticles.FindAsync(id);
        if (item == null) return NotFound();
        _db.NewsArticles.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
