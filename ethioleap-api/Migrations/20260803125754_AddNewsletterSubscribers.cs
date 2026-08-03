using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Ethioleap.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddNewsletterSubscribers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "NewsletterSubscribers",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    SubscribedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_NewsletterSubscribers", x => x.Id);
                });

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 1,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 57, 53, 762, DateTimeKind.Utc).AddTicks(6616));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 2,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 57, 53, 762, DateTimeKind.Utc).AddTicks(6620));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 3,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 57, 53, 762, DateTimeKind.Utc).AddTicks(6622));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 4,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 57, 53, 762, DateTimeKind.Utc).AddTicks(6623));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 5,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 57, 53, 762, DateTimeKind.Utc).AddTicks(6624));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 6,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 57, 53, 762, DateTimeKind.Utc).AddTicks(6625));
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "NewsletterSubscribers");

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
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9556));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 4,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9558));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 5,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9560));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 6,
                column: "UpdatedAt",
                value: new DateTime(2026, 8, 3, 12, 49, 51, 69, DateTimeKind.Utc).AddTicks(9562));
        }
    }
}
