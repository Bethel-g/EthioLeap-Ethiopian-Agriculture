using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Ethioleap.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddProductsAndUserRoles : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 21);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 22);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 23);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 24);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 25);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 26);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 27);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 28);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 29);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 30);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 31);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 32);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 33);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 34);

            migrationBuilder.DeleteData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 35);

            migrationBuilder.AddColumn<int>(
                name: "UserId",
                table: "VisitBookings",
                type: "INTEGER",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "UserId",
                table: "Orders",
                type: "INTEGER",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsApproved",
                table: "AdminUsers",
                type: "INTEGER",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "Phone",
                table: "AdminUsers",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Role",
                table: "AdminUsers",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false),
                    Price = table.Column<decimal>(type: "TEXT", nullable: false),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    Category = table.Column<string>(type: "TEXT", nullable: true),
                    Stock = table.Column<int>(type: "INTEGER", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    IsDeleted = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.UpdateData(
                table: "AdminUsers",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "IsApproved", "Phone", "Role" },
                values: new object[] { true, "+251911349835", "Admin" });

            migrationBuilder.UpdateData(
                table: "NewsArticles",
                keyColumn: "Id",
                keyValue: 1,
                column: "Content",
                value: "We are excited to launch Ethio-Leap Agrotech.");

            migrationBuilder.UpdateData(
                table: "Partners",
                keyColumn: "Id",
                keyValue: 1,
                column: "LogoUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Partners",
                keyColumn: "Id",
                keyValue: 2,
                column: "LogoUrl",
                value: null);

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Category", "CreatedAt", "Description", "ImageUrl", "IsActive", "IsDeleted", "Name", "Price", "Stock" },
                values: new object[,]
                {
                    { 1, "Vegetables", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Locally grown hydroponic lettuce, fresh and pesticide-free. Perfect for salads and healthy meals.", "/images/lettuce.jpg", true, false, "Fresh Lettuce Pack", 150m, 100 },
                    { 2, "Vegetables", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Nutrient-rich hydroponic spinach, harvested fresh daily. High in iron and vitamins.", "/images/spinach.jpg", true, false, "Spinach Bundle", 120m, 80 },
                    { 3, "Herbs", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Fresh aromatic basil, perfect for Ethiopian cuisine and Italian dishes.", "/images/basil.jpg", true, false, "Basil Herb Pack", 80m, 60 },
                    { 4, "Fruits", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Sweet hydroponic strawberries, grown without pesticides. Perfect for desserts and smoothies.", "/images/strawberry.jpg", true, false, "Strawberry Box (1kg)", 350m, 40 },
                    { 5, "Vegetables", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Vine-ripened hydroponic tomatoes, full of flavor. Ideal for cooking and salads.", "/images/tomato.jpg", true, false, "Tomato Pack (2kg)", 200m, 90 },
                    { 6, "Specialty", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Assorted microgreens including radish, sunflower, and pea shoots. Rich in nutrients.", "/images/microgreens.jpg", true, false, "Microgreens Sampler", 250m, 30 },
                    { 7, "Kits", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Complete beginner kit to start your own hydroponic garden at home. Includes seeds, nutrients, and instructions.", "/images/starter-kit.jpg", true, false, "Hydroponic Starter Kit", 2500m, 20 },
                    { 8, "Services", new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Professional consultation for setting up your own greenhouse. Includes site visit and custom plan.", "/images/consultation.jpg", true, false, "Greenhouse Setup Consultation", 5000m, 999 }
                });

            migrationBuilder.UpdateData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Description", "ImageUrl" },
                values: new object[] { "A large-scale hydroponic farming project.", null });

            migrationBuilder.UpdateData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Description", "ImageUrl" },
                values: new object[] { "An advanced controlled environment agriculture facility.", null });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Our solar-powered controlled environment offers a revolutionary approach to farming.", "greenhouse", null });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Hydroponic farming is a cutting-edge agricultural technique.", "hydroponic", null });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Our state-of-the-art facilities produce high-quality seedlings.", "nursery", null });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Data analytics and sensor technologies for actionable insights.", "precision", null });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "A value chain system that follows seed-to-fork concept.", "franchise", null });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 1,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9551));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 2,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9554));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "about_title", "about", new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9556), "Ethio-Leap Agrotech" });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "about_description", "about", new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9558), "Ethio-Leap is an agrotech company focusing on providing agricultural products and services that increase productivity." });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "mission_text", "mission", new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9560), "To revolutionize Ethiopia's agricultural landscape by leveraging cutting-edge technology and sustainable practices." });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 6,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "vision_text", "vision", new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9562), "By the year 2030, our goal is to revolutionize the agricultural methods of 100,000 Ethiopian smallholder farmers." });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ImageUrl", "Quote" },
                values: new object[] { null, "Ethio-Leap has completely transformed how I approach farming." });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "ImageUrl", "Quote" },
                values: new object[] { null, "The precision agriculture tools provided by Ethio-Leap have been invaluable." });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "ImageUrl", "Quote" },
                values: new object[] { null, "The greenhouse installation exceeded our expectations." });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Products");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "VisitBookings");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "Orders");

            migrationBuilder.DropColumn(
                name: "IsApproved",
                table: "AdminUsers");

            migrationBuilder.DropColumn(
                name: "Phone",
                table: "AdminUsers");

            migrationBuilder.DropColumn(
                name: "Role",
                table: "AdminUsers");

            migrationBuilder.UpdateData(
                table: "NewsArticles",
                keyColumn: "Id",
                keyValue: 1,
                column: "Content",
                value: "We are excited to launch Ethio-Leap Agrotech, a company dedicated to bringing cutting-edge agricultural technology to Ethiopia. Our goal is to help smallholder farmers increase their productivity through sustainable, technology-driven solutions.");

            migrationBuilder.UpdateData(
                table: "Partners",
                keyColumn: "Id",
                keyValue: 1,
                column: "LogoUrl",
                value: "/images/partner-endeavor.png");

            migrationBuilder.UpdateData(
                table: "Partners",
                keyColumn: "Id",
                keyValue: 2,
                column: "LogoUrl",
                value: "/images/partner-snv.png");

            migrationBuilder.UpdateData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Description", "ImageUrl" },
                values: new object[] { "A large-scale hydroponic farming project established in collaboration with the Mayor's office, demonstrating the viability of urban agriculture.", "/images/mayor-office.jpg" });

            migrationBuilder.UpdateData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Description", "ImageUrl" },
                values: new object[] { "An advanced controlled environment agriculture facility in Bishoftu, producing fresh vegetables year-round using solar-powered hydroponic systems.", "/images/bishoftu.jpg" });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Our solar-powered controlled environment offers a revolutionary approach to farming, combining cutting-edge technology with renewable energy to create an optimal growing environment for plants. Say goodbye to traditional farming constraints and hello to a greener, more efficient way of growing crops.", "sun", "/images/greenhouse.jpg" });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Hydroponic farming is a cutting-edge agricultural technique that revolutionizes how we grow crops. Instead of traditional soil-based methods, hydroponics nurtures plants in a nutrient-rich water solution.", "droplets", "/images/hydroponic.jpg" });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Our state-of-the-art facilities leverage advanced automation, hydroponic cultivation, and optimized growing mediums to produce high-quality seedlings with superior vigor, uniformity, and disease resistance.", "sprout", "/images/nursery.jpg" });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "We specialize in harnessing the power of data analytics, sensor technologies, and digital tools to empower Ethiopian farmers with actionable insights and decision support solutions.", "bar-chart-3", "/images/precision.jpg" });

            migrationBuilder.UpdateData(
                table: "Services",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "Description", "Icon", "ImageUrl" },
                values: new object[] { "Our flagship solution, 'ሁሌ Fresh', is a value chain system that follows seed-to-fork concept. We manage the whole ecosystem of the supply chain; by collaborating with different strategic partners, we manage the flow of produces and information using a digitized system.", "store", "/images/hulefresh.jpg" });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 1,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2808));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 2,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2812));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "hero_description", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2813), "Pioneering sustainable agriculture in Ethiopia through cutting-edge technology and innovation." });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 4,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "hero_cta_primary", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2814), "Get Started" });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 5,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "hero_cta_secondary", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2815), "Learn More" });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 6,
                columns: new[] { "Key", "Section", "UpdatedAt", "Value" },
                values: new object[] { "hero_badge_1", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2817), "No Soil Needed" });

            migrationBuilder.InsertData(
                table: "SiteContents",
                columns: new[] { "Id", "ContentType", "ImageUrl", "Key", "Section", "UpdatedAt", "Value" },
                values: new object[,]
                {
                    { 7, "text", null, "hero_badge_2", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2818), "Water Based" },
                    { 8, "text", null, "hero_badge_3", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2819), "3-4X Faster" },
                    { 9, "text", null, "hero_badge_4", "hero", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2820), "30% MORE YIELD" },
                    { 10, "text", null, "about_label", "about", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2823), "Who we are" },
                    { 11, "text", null, "about_title", "about", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2825), "Ethio-Leap Agrotech" },
                    { 12, "text", null, "about_description", "about", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2826), "Ethio-Leap is an agrotech company, focusing on providing agricultural products and services that increase productivity. We are committed to providing innovative solutions that meet the needs of today's consumers and farmers." },
                    { 13, "text", null, "mission_title", "mission", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2827), "Our Mission" },
                    { 14, "text", null, "mission_description", "mission", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2828), "Our mission is to revolutionize Ethiopia's agricultural landscape by leveraging cutting-edge technology and sustainable practices." },
                    { 15, "text", null, "vision_title", "vision", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2829), "Our Vision" },
                    { 16, "text", null, "vision_description", "vision", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2830), "By the year 2030, our goal is to revolutionize the agricultural methods of 100,000 Ethiopian smallholder farmers." },
                    { 17, "text", null, "services_label", "services", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2831), "Our products and services" },
                    { 18, "text", null, "services_title", "services", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2833), "Empowering Agriculture Through Innovation" },
                    { 19, "text", null, "services_description", "services", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2834), "Our products and services are designed to be user-friendly, cost-effective, and environmentally sustainable, helping to promote healthy living and support the growth and development of local communities." },
                    { 20, "text", null, "stats_countries", "stats", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2835), "10+" },
                    { 21, "text", null, "stats_hectares", "stats", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2836), "50M+" },
                    { 22, "text", null, "stats_farms", "stats", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2837), "100K+" },
                    { 23, "text", null, "stats_experience", "stats", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2839), "10+" },
                    { 24, "text", null, "stats_label", "stats", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2840), "International hydroponic cultivation projects" },
                    { 25, "text", null, "why_label", "why", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2841), "Why Choose us" },
                    { 26, "text", null, "why_title", "why", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2842), "Excellent for the environment, and also good for your health." },
                    { 27, "text", null, "newsletter_title", "newsletter", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2843), "Grow More With Less" },
                    { 28, "text", null, "newsletter_description", "newsletter", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2844), "Subscribe to our newsletter for updates, insights, and promotions." },
                    { 29, "text", null, "footer_tagline", "footer", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2845), "Pioneering sustainable agriculture in Ethiopia through cutting-edge technology and innovation." },
                    { 30, "text", null, "cta_title", "cta", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2847), "Join us in creating a carbon-free, sustainable future!" },
                    { 31, "text", null, "cta_description", "cta", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2848), "Partner with us to build a sustainable agricultural ecosystem that benefits farmers, communities, and the environment." },
                    { 32, "text", null, "visit_title", "visit", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2849), "Book a Farm Visit" },
                    { 33, "text", null, "visit_description", "visit", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2850), "Experience our hydroponic farms firsthand. Schedule a visit to see our technology in action." },
                    { 34, "text", null, "contact_title", "contact", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2851), "Get in Touch" },
                    { 35, "text", null, "contact_description", "contact", new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2908), "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible." }
                });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ImageUrl", "Quote" },
                values: new object[] { "/images/testimonial-1.jpg", "Ethio-Leap has completely transformed how I approach farming. The hydroponic system increased my yield significantly while using less water." });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "ImageUrl", "Quote" },
                values: new object[] { "/images/testimonial-2.jpg", "The precision agriculture tools provided by Ethio-Leap have been invaluable. Data-driven decisions have improved our crop quality." });

            migrationBuilder.UpdateData(
                table: "Testimonials",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "ImageUrl", "Quote" },
                values: new object[] { "/images/testimonial-3.jpg", "The greenhouse installation exceeded our expectations. The technology is world-class and the support team is always available." });
        }
    }
}
