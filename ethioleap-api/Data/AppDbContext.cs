using Microsoft.EntityFrameworkCore;
using Ethioleap.Api.Models;
using System.Security.Cryptography;
using System.Text;

namespace Ethioleap.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<SiteContent> SiteContents => Set<SiteContent>();
    public DbSet<Service> Services => Set<Service>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<Testimonial> Testimonials => Set<Testimonial>();
    public DbSet<Partner> Partners => Set<Partner>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<VisitBooking> VisitBookings => Set<VisitBooking>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<NewsArticle> NewsArticles => Set<NewsArticle>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();
    public DbSet<Advertisement> Advertisements => Set<Advertisement>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<NewsletterSubscriber> NewsletterSubscribers => Set<NewsletterSubscriber>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<SiteContent>().HasIndex(s => s.Key).IsUnique();
        modelBuilder.Entity<AdminUser>().HasIndex(a => a.Username).IsUnique();

        string HashPassword(string password)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(bytes);
        }

        // Seed admin user
        modelBuilder.Entity<AdminUser>().HasData(new AdminUser
        {
            Id = 1,
            Username = "admin",
            PasswordHash = HashPassword("admin123"),
            FullName = "System Administrator",
            Email = "admin@ethioleap.com",
            Phone = "+251911349835",
            Role = "Admin",
            IsApproved = true,
            CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        });

        // Seed products
        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Fresh Lettuce Pack", Description = "Locally grown hydroponic lettuce, fresh and pesticide-free. Perfect for salads and healthy meals.", Price = 150, Category = "Vegetables", Stock = 100, ImageUrl = "/images/lettuce.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 2, Name = "Spinach Bundle", Description = "Nutrient-rich hydroponic spinach, harvested fresh daily. High in iron and vitamins.", Price = 120, Category = "Vegetables", Stock = 80, ImageUrl = "/images/spinach.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 3, Name = "Basil Herb Pack", Description = "Fresh aromatic basil, perfect for Ethiopian cuisine and Italian dishes.", Price = 80, Category = "Herbs", Stock = 60, ImageUrl = "/images/basil.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 4, Name = "Strawberry Box (1kg)", Description = "Sweet hydroponic strawberries, grown without pesticides. Perfect for desserts and smoothies.", Price = 350, Category = "Fruits", Stock = 40, ImageUrl = "/images/strawberry.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 5, Name = "Tomato Pack (2kg)", Description = "Vine-ripened hydroponic tomatoes, full of flavor. Ideal for cooking and salads.", Price = 200, Category = "Vegetables", Stock = 90, ImageUrl = "/images/tomato.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 6, Name = "Microgreens Sampler", Description = "Assorted microgreens including radish, sunflower, and pea shoots. Rich in nutrients.", Price = 250, Category = "Specialty", Stock = 30, ImageUrl = "/images/microgreens.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 7, Name = "Hydroponic Starter Kit", Description = "Complete beginner kit to start your own hydroponic garden at home. Includes seeds, nutrients, and instructions.", Price = 2500, Category = "Kits", Stock = 20, ImageUrl = "/images/starter-kit.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 8, Name = "Greenhouse Setup Consultation", Description = "Professional consultation for setting up your own greenhouse. Includes site visit and custom plan.", Price = 5000, Category = "Services", Stock = 999, ImageUrl = "/images/consultation.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<SiteContent>().HasData(
            new SiteContent { Id = 1, Key = "hero_title", Value = "Welcome to the future of agriculture!", Section = "hero" },
            new SiteContent { Id = 2, Key = "hero_subtitle", Value = "Grow More With Less", Section = "hero" },
            new SiteContent { Id = 3, Key = "about_title", Value = "Ethio-Leap Agrotech", Section = "about" },
            new SiteContent { Id = 4, Key = "about_description", Value = "Ethio-Leap is an agrotech company focusing on providing agricultural products and services that increase productivity.", Section = "about" },
            new SiteContent { Id = 5, Key = "mission_text", Value = "To revolutionize Ethiopia's agricultural landscape by leveraging cutting-edge technology and sustainable practices.", Section = "mission" },
            new SiteContent { Id = 6, Key = "vision_text", Value = "By the year 2030, our goal is to revolutionize the agricultural methods of 100,000 Ethiopian smallholder farmers.", Section = "vision" }
        );

        modelBuilder.Entity<Service>().HasData(
            new Service { Id = 1, Title = "Controlled Environment - Solar Powered Greenhouse", Description = "Our solar-powered controlled environment offers a revolutionary approach to farming.", Icon = "greenhouse", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 2, Title = "Hydroponic Products", Description = "Hydroponic farming is a cutting-edge agricultural technique.", Icon = "hydroponic", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 3, Title = "Nursery Systems", Description = "Our state-of-the-art facilities produce high-quality seedlings.", Icon = "nursery", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 4, Title = "Precision Agriculture", Description = "Data analytics and sensor technologies for actionable insights.", Icon = "precision", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 5, Title = "ሁሌ Fresh - Franchise Model", Description = "A value chain system that follows seed-to-fork concept.", Icon = "franchise", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<Project>().HasData(
            new Project { Id = 1, Title = "Mayor Office Project", Description = "A large-scale hydroponic farming project.", Location = "Addis Ababa", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Project { Id = 2, Title = "Bishoftu Farm", Description = "An advanced controlled environment agriculture facility.", Location = "Bishoftu", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<Testimonial>().HasData(
            new Testimonial { Id = 1, Name = "Frankie Mills", Role = "Farmer", Quote = "Ethio-Leap has completely transformed how I approach farming.", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Testimonial { Id = 2, Name = "Lydia Morris", Role = "Agricultural Specialist", Quote = "The precision agriculture tools provided by Ethio-Leap have been invaluable.", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Testimonial { Id = 3, Name = "Scarlett Jackson", Role = "Farm Manager", Quote = "The greenhouse installation exceeded our expectations.", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<Partner>().HasData(
            new Partner { Id = 1, Name = "Endeavor", WebsiteUrl = "https://endev.org", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Partner { Id = 2, Name = "SNV", WebsiteUrl = "https://snv.org", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<NewsArticle>().HasData(
            new NewsArticle { Id = 1, Title = "Welcome to Ethio-Leap Agrotech", Summary = "Introducing our mission to revolutionize agriculture in Ethiopia.", Content = "We are excited to launch Ethio-Leap Agrotech.", Author = "Ethio-Leap Team", IsPublished = true, CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );
    }
}
