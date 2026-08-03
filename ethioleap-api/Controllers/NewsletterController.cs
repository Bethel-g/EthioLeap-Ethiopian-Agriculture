using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NewsletterController : ControllerBase
{
    private readonly AppDbContext _context;

    public NewsletterController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> Subscribe([FromBody] NewsletterDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var existing = await _context.NewsletterSubscribers
            .FirstOrDefaultAsync(s => s.Email == dto.Email);

        if (existing != null)
        {
            if (existing.IsActive)
                return Ok(new { success = true, message = "You are already subscribed!" });
            
            existing.IsActive = true;
            existing.SubscribedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return Ok(new { success = true, message = "Welcome back! Your subscription has been reactivated." });
        }

        var subscriber = new NewsletterSubscriber
        {
            Email = dto.Email,
            IsActive = true,
            SubscribedAt = DateTime.UtcNow
        };

        _context.NewsletterSubscribers.Add(subscriber);
        await _context.SaveChangesAsync();

        return Ok(new { success = true, message = "Thank you for subscribing!" });
    }
}
