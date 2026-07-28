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

        modelBuilder.Entity<AdminUser>().HasData(new AdminUser
        {
            Id = 1,
            Username = "admin",
            PasswordHash = HashPassword("admin123"),
            FullName = "System Administrator",
            Email = "admin@ethioleap.com",
            CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        });

        modelBuilder.Entity<SiteContent>().HasData(
            new SiteContent { Id = 1, Key = "hero_title", Value = "Welcome to the future of agriculture!", Section = "hero" },
            new SiteContent { Id = 2, Key = "hero_subtitle", Value = "Grow More With Less", Section = "hero" },
            new SiteContent { Id = 3, Key = "hero_description", Value = "Pioneering sustainable agriculture in Ethiopia through cutting-edge technology and innovation.", Section = "hero" },
            new SiteContent { Id = 4, Key = "hero_cta_primary", Value = "Get Started", Section = "hero" },
            new SiteContent { Id = 5, Key = "hero_cta_secondary", Value = "Learn More", Section = "hero" },
            new SiteContent { Id = 6, Key = "hero_badge_1", Value = "No Soil Needed", Section = "hero" },
            new SiteContent { Id = 7, Key = "hero_badge_2", Value = "Water Based", Section = "hero" },
            new SiteContent { Id = 8, Key = "hero_badge_3", Value = "3-4X Faster", Section = "hero" },
            new SiteContent { Id = 9, Key = "hero_badge_4", Value = "30% MORE YIELD", Section = "hero" },
            new SiteContent { Id = 10, Key = "about_label", Value = "Who we are", Section = "about" },
            new SiteContent { Id = 11, Key = "about_title", Value = "Ethio-Leap Agrotech", Section = "about" },
            new SiteContent { Id = 12, Key = "about_description", Value = "Ethio-Leap is an agrotech company, focusing on providing agricultural products and services that increase productivity. We are committed to providing innovative solutions that meet the needs of today's consumers and farmers.", Section = "about" },
            new SiteContent { Id = 13, Key = "mission_title", Value = "Our Mission", Section = "mission" },
            new SiteContent { Id = 14, Key = "mission_description", Value = "Our mission is to revolutionize Ethiopia's agricultural landscape by leveraging cutting-edge technology and sustainable practices.", Section = "mission" },
            new SiteContent { Id = 15, Key = "vision_title", Value = "Our Vision", Section = "vision" },
            new SiteContent { Id = 16, Key = "vision_description", Value = "By the year 2030, our goal is to revolutionize the agricultural methods of 100,000 Ethiopian smallholder farmers.", Section = "vision" },
            new SiteContent { Id = 17, Key = "services_label", Value = "Our products and services", Section = "services" },
            new SiteContent { Id = 18, Key = "services_title", Value = "Empowering Agriculture Through Innovation", Section = "services" },
            new SiteContent { Id = 19, Key = "services_description", Value = "Our products and services are designed to be user-friendly, cost-effective, and environmentally sustainable, helping to promote healthy living and support the growth and development of local communities.", Section = "services" },
            new SiteContent { Id = 20, Key = "stats_countries", Value = "10+", Section = "stats" },
            new SiteContent { Id = 21, Key = "stats_hectares", Value = "50M+", Section = "stats" },
            new SiteContent { Id = 22, Key = "stats_farms", Value = "100K+", Section = "stats" },
            new SiteContent { Id = 23, Key = "stats_experience", Value = "10+", Section = "stats" },
            new SiteContent { Id = 24, Key = "stats_label", Value = "International hydroponic cultivation projects", Section = "stats" },
            new SiteContent { Id = 25, Key = "why_label", Value = "Why Choose us", Section = "why" },
            new SiteContent { Id = 26, Key = "why_title", Value = "Excellent for the environment, and also good for your health.", Section = "why" },
            new SiteContent { Id = 27, Key = "newsletter_title", Value = "Grow More With Less", Section = "newsletter" },
            new SiteContent { Id = 28, Key = "newsletter_description", Value = "Subscribe to our newsletter for updates, insights, and promotions.", Section = "newsletter" },
            new SiteContent { Id = 29, Key = "footer_tagline", Value = "Pioneering sustainable agriculture in Ethiopia through cutting-edge technology and innovation.", Section = "footer" },
            new SiteContent { Id = 30, Key = "cta_title", Value = "Join us in creating a carbon-free, sustainable future!", Section = "cta" },
            new SiteContent { Id = 31, Key = "cta_description", Value = "Partner with us to build a sustainable agricultural ecosystem that benefits farmers, communities, and the environment.", Section = "cta" },
            new SiteContent { Id = 32, Key = "visit_title", Value = "Book a Farm Visit", Section = "visit" },
            new SiteContent { Id = 33, Key = "visit_description", Value = "Experience our hydroponic farms firsthand. Schedule a visit to see our technology in action.", Section = "visit" },
            new SiteContent { Id = 34, Key = "contact_title", Value = "Get in Touch", Section = "contact" },
            new SiteContent { Id = 35, Key = "contact_description", Value = "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.", Section = "contact" }
        );

        modelBuilder.Entity<Service>().HasData(
            new Service { Id = 1, Title = "Controlled Environment - Solar Powered Greenhouse", Description = "Our solar-powered controlled environment offers a revolutionary approach to farming, combining cutting-edge technology with renewable energy to create an optimal growing environment for plants. Say goodbye to traditional farming constraints and hello to a greener, more efficient way of growing crops.", Icon = "sun", ImageUrl = "/images/greenhouse.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 2, Title = "Hydroponic Products", Description = "Hydroponic farming is a cutting-edge agricultural technique that revolutionizes how we grow crops. Instead of traditional soil-based methods, hydroponics nurtures plants in a nutrient-rich water solution.", Icon = "droplets", ImageUrl = "/images/hydroponic.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 3, Title = "Nursery Systems", Description = "Our state-of-the-art facilities leverage advanced automation, hydroponic cultivation, and optimized growing mediums to produce high-quality seedlings with superior vigor, uniformity, and disease resistance.", Icon = "sprout", ImageUrl = "/images/nursery.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 4, Title = "Precision Agriculture", Description = "We specialize in harnessing the power of data analytics, sensor technologies, and digital tools to empower Ethiopian farmers with actionable insights and decision support solutions.", Icon = "bar-chart-3", ImageUrl = "/images/precision.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Service { Id = 5, Title = "ሁሌ Fresh - Franchise Model", Description = "Our flagship solution, 'ሁሌ Fresh', is a value chain system that follows seed-to-fork concept. We manage the whole ecosystem of the supply chain; by collaborating with different strategic partners, we manage the flow of produces and information using a digitized system.", Icon = "store", ImageUrl = "/images/hulefresh.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<Project>().HasData(
            new Project { Id = 1, Title = "Mayor Office Project", Description = "A large-scale hydroponic farming project established in collaboration with the Mayor's office, demonstrating the viability of urban agriculture.", Location = "Addis Ababa", ImageUrl = "/images/mayor-office.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Project { Id = 2, Title = "Bishoftu Farm", Description = "An advanced controlled environment agriculture facility in Bishoftu, producing fresh vegetables year-round using solar-powered hydroponic systems.", Location = "Bishoftu", ImageUrl = "/images/bishoftu.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<Testimonial>().HasData(
            new Testimonial { Id = 1, Name = "Frankie Mills", Role = "Farmer", Quote = "Ethio-Leap has completely transformed how I approach farming. The hydroponic system increased my yield significantly while using less water.", ImageUrl = "/images/testimonial-1.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Testimonial { Id = 2, Name = "Lydia Morris", Role = "Agricultural Specialist", Quote = "The precision agriculture tools provided by Ethio-Leap have been invaluable. Data-driven decisions have improved our crop quality.", ImageUrl = "/images/testimonial-2.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Testimonial { Id = 3, Name = "Scarlett Jackson", Role = "Farm Manager", Quote = "The greenhouse installation exceeded our expectations. The technology is world-class and the support team is always available.", ImageUrl = "/images/testimonial-3.jpg", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<Partner>().HasData(
            new Partner { Id = 1, Name = "Endeavor", LogoUrl = "/images/partner-endeavor.png", WebsiteUrl = "https://endev.org", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Partner { Id = 2, Name = "SNV", LogoUrl = "/images/partner-snv.png", WebsiteUrl = "https://snv.org", CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );

        modelBuilder.Entity<NewsArticle>().HasData(
            new NewsArticle { Id = 1, Title = "Welcome to Ethio-Leap Agrotech", Summary = "Introducing our mission to revolutionize agriculture in Ethiopia.", Content = "We are excited to launch Ethio-Leap Agrotech, a company dedicated to bringing cutting-edge agricultural technology to Ethiopia. Our goal is to help smallholder farmers increase their productivity through sustainable, technology-driven solutions.", Author = "Ethio-Leap Team", IsPublished = true, CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) }
        );
    }
}
