using System.ComponentModel.DataAnnotations;

namespace Ethioleap.Api.Models;

public class Testimonial
{
    [Key]
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Role { get; set; }
    public string Quote { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public bool IsDeleted { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class TestimonialDto
{
    public string Name { get; set; } = string.Empty;
    public string? Role { get; set; }
    public string Quote { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
}
