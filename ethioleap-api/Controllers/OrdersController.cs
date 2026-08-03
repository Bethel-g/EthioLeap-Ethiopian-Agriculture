using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Data;
using Ethioleap.Api.Models;

namespace Ethioleap.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;
    public OrdersController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? status)
    {
        var query = _db.Orders.AsQueryable();
        if (!string.IsNullOrEmpty(status))
            query = query.Where(o => o.Status == status);
        return Ok(await query.OrderByDescending(o => o.CreatedAt).ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _db.Orders.FindAsync(id);
        return item == null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] OrderDto dto)
    {
        var item = new Order
        {
            CustomerName = dto.CustomerName,
            Email = dto.Email,
            Phone = dto.Phone,
            Address = dto.Address,
            ProductName = dto.ProductName,
            Quantity = dto.Quantity,
            Message = dto.Message
        };
        _db.Orders.Add(item);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    [AllowAnonymous]
    [HttpPost("public")]
    public async Task<IActionResult> CreatePublic([FromBody] OrderDto dto)
    {
        var item = new Order
        {
            CustomerName = dto.CustomerName,
            Email = dto.Email,
            Phone = dto.Phone,
            Address = dto.Address,
            ProductName = dto.ProductName,
            Quantity = dto.Quantity,
            Message = dto.Message,
            Status = "Pending"
        };
        _db.Orders.Add(item);
        await _db.SaveChangesAsync();
        return Ok(new { success = true, message = "Order placed successfully! We will contact you soon.", orderId = item.Id });
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] OrderStatusDto dto)
    {
        var item = await _db.Orders.FindAsync(id);
        if (item == null) return NotFound();
        item.Status = dto.Status;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _db.Orders.FindAsync(id);
        if (item == null) return NotFound();
        _db.Orders.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
