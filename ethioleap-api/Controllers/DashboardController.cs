using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;

namespace Ethioleap.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _db;
    public DashboardController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetStats()
    {
        return Ok(new
        {
            TotalOrders = await _db.Orders.CountAsync(),
            PendingOrders = await _db.Orders.CountAsync(o => o.Status == "Pending"),
            TotalBookings = await _db.VisitBookings.CountAsync(),
            PendingBookings = await _db.VisitBookings.CountAsync(b => b.Status == "Pending"),
            TotalMessages = await _db.ContactMessages.CountAsync(),
            UnreadMessages = await _db.ContactMessages.CountAsync(c => !c.IsRead),
            TotalServices = await _db.Services.CountAsync(s => !s.IsDeleted),
            TotalProjects = await _db.Projects.CountAsync(p => !p.IsDeleted),
            TotalTestimonials = await _db.Testimonials.CountAsync(t => !t.IsDeleted),
            TotalNews = await _db.NewsArticles.CountAsync(),
            RecentOrders = await _db.Orders.OrderByDescending(o => o.CreatedAt).Take(5).ToListAsync(),
            RecentBookings = await _db.VisitBookings.OrderByDescending(b => b.CreatedAt).Take(5).ToListAsync(),
            RecentMessages = await _db.ContactMessages.OrderByDescending(c => c.CreatedAt).Take(5).ToListAsync()
        });
    }
}
