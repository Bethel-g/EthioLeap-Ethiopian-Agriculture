using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Ethioleap.Api.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AdminUsers",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Username = table.Column<string>(type: "TEXT", nullable: false),
                    PasswordHash = table.Column<string>(type: "TEXT", nullable: false),
                    FullName = table.Column<string>(type: "TEXT", nullable: true),
                    Email = table.Column<string>(type: "TEXT", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AdminUsers", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ContactMessages",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    Phone = table.Column<string>(type: "TEXT", nullable: true),
                    Subject = table.Column<string>(type: "TEXT", nullable: true),
                    Message = table.Column<string>(type: "TEXT", nullable: false),
                    IsRead = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContactMessages", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "NewsArticles",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    Summary = table.Column<string>(type: "TEXT", nullable: true),
                    Content = table.Column<string>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    Author = table.Column<string>(type: "TEXT", nullable: true),
                    IsPublished = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_NewsArticles", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Orders",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    CustomerName = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    Phone = table.Column<string>(type: "TEXT", nullable: false),
                    Address = table.Column<string>(type: "TEXT", nullable: true),
                    ProductName = table.Column<string>(type: "TEXT", nullable: false),
                    Quantity = table.Column<int>(type: "INTEGER", nullable: false),
                    Message = table.Column<string>(type: "TEXT", nullable: true),
                    Status = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Orders", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Partners",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    LogoUrl = table.Column<string>(type: "TEXT", nullable: true),
                    WebsiteUrl = table.Column<string>(type: "TEXT", nullable: true),
                    IsDeleted = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Partners", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Projects",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    Location = table.Column<string>(type: "TEXT", nullable: true),
                    IsDeleted = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Projects", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Services",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    Icon = table.Column<string>(type: "TEXT", nullable: true),
                    IsDeleted = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Services", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "SiteContents",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Key = table.Column<string>(type: "TEXT", nullable: false),
                    Value = table.Column<string>(type: "TEXT", nullable: false),
                    Section = table.Column<string>(type: "TEXT", nullable: true),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    ContentType = table.Column<string>(type: "TEXT", nullable: true),
                    UpdatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SiteContents", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Testimonials",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Role = table.Column<string>(type: "TEXT", nullable: true),
                    Quote = table.Column<string>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    IsDeleted = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Testimonials", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "VisitBookings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    FullName = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    Phone = table.Column<string>(type: "TEXT", nullable: false),
                    VisitDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    NumberOfVisitors = table.Column<int>(type: "INTEGER", nullable: false),
                    Purpose = table.Column<string>(type: "TEXT", nullable: true),
                    Status = table.Column<string>(type: "TEXT", nullable: false),
                    Notes = table.Column<string>(type: "TEXT", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VisitBookings", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "AdminUsers",
                columns: new[] { "Id", "CreatedAt", "Email", "FullName", "PasswordHash", "Username" },
                values: new object[] { 1, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "admin@ethioleap.com", "System Administrator", "JAvlGPq9JyTdtvBO6x2llnRI1+gxwIyPqCKAn3THIKk=", "admin" });

            migrationBuilder.InsertData(
                table: "NewsArticles",
                columns: new[] { "Id", "Author", "Content", "CreatedAt", "ImageUrl", "IsPublished", "Summary", "Title", "UpdatedAt" },
                values: new object[] { 1, "Ethio-Leap Team", "We are excited to launch Ethio-Leap Agrotech, a company dedicated to bringing cutting-edge agricultural technology to Ethiopia. Our goal is to help smallholder farmers increase their productivity through sustainable, technology-driven solutions.", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), null, true, "Introducing our mission to revolutionize agriculture in Ethiopia.", "Welcome to Ethio-Leap Agrotech", null });

            migrationBuilder.InsertData(
                table: "Partners",
                columns: new[] { "Id", "CreatedAt", "IsDeleted", "LogoUrl", "Name", "WebsiteUrl" },
                values: new object[,]
                {
                    { 1, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), false, "/images/partner-endeavor.png", "Endeavor", "https://endev.org" },
                    { 2, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), false, "/images/partner-snv.png", "SNV", "https://snv.org" }
                });

            migrationBuilder.InsertData(
                table: "Projects",
                columns: new[] { "Id", "CreatedAt", "Description", "ImageUrl", "IsDeleted", "Location", "Title" },
                values: new object[,]
                {
                    { 1, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "A large-scale hydroponic farming project established in collaboration with the Mayor's office, demonstrating the viability of urban agriculture.", "/images/mayor-office.jpg", false, "Addis Ababa", "Mayor Office Project" },
                    { 2, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "An advanced controlled environment agriculture facility in Bishoftu, producing fresh vegetables year-round using solar-powered hydroponic systems.", "/images/bishoftu.jpg", false, "Bishoftu", "Bishoftu Farm" }
                });

            migrationBuilder.InsertData(
                table: "Services",
                columns: new[] { "Id", "CreatedAt", "Description", "Icon", "ImageUrl", "IsDeleted", "Title" },
                values: new object[,]
                {
                    { 1, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Our solar-powered controlled environment offers a revolutionary approach to farming, combining cutting-edge technology with renewable energy to create an optimal growing environment for plants. Say goodbye to traditional farming constraints and hello to a greener, more efficient way of growing crops.", "sun", "/images/greenhouse.jpg", false, "Controlled Environment - Solar Powered Greenhouse" },
                    { 2, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Hydroponic farming is a cutting-edge agricultural technique that revolutionizes how we grow crops. Instead of traditional soil-based methods, hydroponics nurtures plants in a nutrient-rich water solution.", "droplets", "/images/hydroponic.jpg", false, "Hydroponic Products" },
                    { 3, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Our state-of-the-art facilities leverage advanced automation, hydroponic cultivation, and optimized growing mediums to produce high-quality seedlings with superior vigor, uniformity, and disease resistance.", "sprout", "/images/nursery.jpg", false, "Nursery Systems" },
                    { 4, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "We specialize in harnessing the power of data analytics, sensor technologies, and digital tools to empower Ethiopian farmers with actionable insights and decision support solutions.", "bar-chart-3", "/images/precision.jpg", false, "Precision Agriculture" },
                    { 5, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Our flagship solution, 'ሁሌ Fresh', is a value chain system that follows seed-to-fork concept. We manage the whole ecosystem of the supply chain; by collaborating with different strategic partners, we manage the flow of produces and information using a digitized system.", "store", "/images/hulefresh.jpg", false, "ሁሌ Fresh - Franchise Model" }
                });

            migrationBuilder.InsertData(
                table: "SiteContents",
                columns: new[] { "Id", "ContentType", "ImageUrl", "Key", "Section", "UpdatedAt", "Value" },
                values: new object[,]
                {
                    { 1, "text", null, "hero_title", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2047), "Welcome to the future of agriculture!" },
                    { 2, "text", null, "hero_subtitle", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2050), "Grow More With Less" },
                    { 3, "text", null, "hero_description", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2051), "Pioneering sustainable agriculture in Ethiopia through cutting-edge technology and innovation." },
                    { 4, "text", null, "hero_cta_primary", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2052), "Get Started" },
                    { 5, "text", null, "hero_cta_secondary", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2053), "Learn More" },
                    { 6, "text", null, "hero_badge_1", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2054), "No Soil Needed" },
                    { 7, "text", null, "hero_badge_2", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2054), "Water Based" },
                    { 8, "text", null, "hero_badge_3", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2055), "3-4X Faster" },
                    { 9, "text", null, "hero_badge_4", "hero", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2056), "30% MORE YIELD" },
                    { 10, "text", null, "about_label", "about", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2057), "Who we are" },
                    { 11, "text", null, "about_title", "about", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2060), "Ethio-Leap Agrotech" },
                    { 12, "text", null, "about_description", "about", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2061), "Ethio-Leap is an agrotech company, focusing on providing agricultural products and services that increase productivity. We are committed to providing innovative solutions that meet the needs of today's consumers and farmers." },
                    { 13, "text", null, "mission_title", "mission", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2061), "Our Mission" },
                    { 14, "text", null, "mission_description", "mission", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2062), "Our mission is to revolutionize Ethiopia's agricultural landscape by leveraging cutting-edge technology and sustainable practices." },
                    { 15, "text", null, "vision_title", "vision", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2063), "Our Vision" },
                    { 16, "text", null, "vision_description", "vision", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2064), "By the year 2030, our goal is to revolutionize the agricultural methods of 100,000 Ethiopian smallholder farmers." },
                    { 17, "text", null, "services_label", "services", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2065), "Our products and services" },
                    { 18, "text", null, "services_title", "services", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2066), "Empowering Agriculture Through Innovation" },
                    { 19, "text", null, "services_description", "services", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2067), "Our products and services are designed to be user-friendly, cost-effective, and environmentally sustainable, helping to promote healthy living and support the growth and development of local communities." },
                    { 20, "text", null, "stats_countries", "stats", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2068), "10+" },
                    { 21, "text", null, "stats_hectares", "stats", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2069), "50M+" },
                    { 22, "text", null, "stats_farms", "stats", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2070), "100K+" },
                    { 23, "text", null, "stats_experience", "stats", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2071), "10+" },
                    { 24, "text", null, "stats_label", "stats", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2072), "International hydroponic cultivation projects" },
                    { 25, "text", null, "why_label", "why", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2073), "Why Choose us" },
                    { 26, "text", null, "why_title", "why", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2074), "Excellent for the environment, and also good for your health." },
                    { 27, "text", null, "newsletter_title", "newsletter", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2074), "Grow More With Less" },
                    { 28, "text", null, "newsletter_description", "newsletter", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2075), "Subscribe to our newsletter for updates, insights, and promotions." },
                    { 29, "text", null, "footer_tagline", "footer", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2076), "Pioneering sustainable agriculture in Ethiopia through cutting-edge technology and innovation." },
                    { 30, "text", null, "cta_title", "cta", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2077), "Join us in creating a carbon-free, sustainable future!" },
                    { 31, "text", null, "cta_description", "cta", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2078), "Partner with us to build a sustainable agricultural ecosystem that benefits farmers, communities, and the environment." },
                    { 32, "text", null, "visit_title", "visit", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2079), "Book a Farm Visit" },
                    { 33, "text", null, "visit_description", "visit", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2080), "Experience our hydroponic farms firsthand. Schedule a visit to see our technology in action." },
                    { 34, "text", null, "contact_title", "contact", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2081), "Get in Touch" },
                    { 35, "text", null, "contact_description", "contact", new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2082), "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible." }
                });

            migrationBuilder.InsertData(
                table: "Testimonials",
                columns: new[] { "Id", "CreatedAt", "ImageUrl", "IsDeleted", "Name", "Quote", "Role" },
                values: new object[,]
                {
                    { 1, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "/images/testimonial-1.jpg", false, "Frankie Mills", "Ethio-Leap has completely transformed how I approach farming. The hydroponic system increased my yield significantly while using less water.", "Farmer" },
                    { 2, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "/images/testimonial-2.jpg", false, "Lydia Morris", "The precision agriculture tools provided by Ethio-Leap have been invaluable. Data-driven decisions have improved our crop quality.", "Agricultural Specialist" },
                    { 3, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "/images/testimonial-3.jpg", false, "Scarlett Jackson", "The greenhouse installation exceeded our expectations. The technology is world-class and the support team is always available.", "Farm Manager" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_AdminUsers_Username",
                table: "AdminUsers",
                column: "Username",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_SiteContents_Key",
                table: "SiteContents",
                column: "Key",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AdminUsers");

            migrationBuilder.DropTable(
                name: "ContactMessages");

            migrationBuilder.DropTable(
                name: "NewsArticles");

            migrationBuilder.DropTable(
                name: "Orders");

            migrationBuilder.DropTable(
                name: "Partners");

            migrationBuilder.DropTable(
                name: "Projects");

            migrationBuilder.DropTable(
                name: "Services");

            migrationBuilder.DropTable(
                name: "SiteContents");

            migrationBuilder.DropTable(
                name: "Testimonials");

            migrationBuilder.DropTable(
                name: "VisitBookings");
        }
    }
}
