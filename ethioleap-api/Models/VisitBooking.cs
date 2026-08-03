using System.ComponentModel.DataAnnotations;

namespace Ethioleap.Api.Models;

public class VisitBooking
{
    [Key]
    public int Id { get; set; }
    public int? UserId { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public DateTime VisitDate { get; set; }
    public int NumberOfVisitors { get; set; } = 1;
    public string? Purpose { get; set; }
    public string Status { get; set; } = "Pending";
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class VisitBookingDto
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public DateTime VisitDate { get; set; }
    public int NumberOfVisitors { get; set; } = 1;
    public string? Purpose { get; set; }
    public string? Notes { get; set; }
}

public class VisitBookingStatusDto
{
    public string Status { get; set; } = string.Empty;
}
