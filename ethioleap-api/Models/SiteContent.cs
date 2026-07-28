using System.ComponentModel.DataAnnotations;

namespace Ethioleap.Api.Models;

public class SiteContent
{
    [Key]
    public int Id { get; set; }
    [Required]
    public string Key { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public string? Section { get; set; }
    public string? ImageUrl { get; set; }
    public string? ContentType { get; set; } = "text";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class SiteContentDto
{
    public string Key { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public string? Section { get; set; }
    public string? ImageUrl { get; set; }
    public string? ContentType { get; set; }
}
