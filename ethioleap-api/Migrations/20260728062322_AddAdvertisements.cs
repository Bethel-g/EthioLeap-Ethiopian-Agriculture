using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Ethioleap.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddAdvertisements : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Advertisements",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: true),
                    ImageUrl = table.Column<string>(type: "TEXT", nullable: true),
                    VideoUrl = table.Column<string>(type: "TEXT", nullable: true),
                    LinkUrl = table.Column<string>(type: "TEXT", nullable: true),
                    LinkTarget = table.Column<string>(type: "TEXT", nullable: true),
                    Position = table.Column<string>(type: "TEXT", nullable: false),
                    DisplayOrder = table.Column<int>(type: "INTEGER", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    StartDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    EndDate = table.Column<DateTime>(type: "TEXT", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Advertisements", x => x.Id);
                });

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
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2813));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 4,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2814));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 5,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2815));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 6,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2817));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 7,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2818));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 8,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2819));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 9,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2820));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 10,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2823));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 11,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2825));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 12,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2826));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 13,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2827));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 14,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2828));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 15,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2829));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 16,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2830));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 17,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2831));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 18,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2833));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 19,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2834));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 20,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2835));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 21,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2836));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 22,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2837));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 23,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2839));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 24,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2840));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 25,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2841));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 26,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2842));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 27,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2843));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 28,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2844));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 29,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2845));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 30,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2847));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 31,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2848));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 32,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2849));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 33,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2850));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 34,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2851));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 35,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 28, 6, 23, 21, 932, DateTimeKind.Utc).AddTicks(2908));
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Advertisements");

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 1,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2047));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 2,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2050));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 3,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2051));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 4,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2052));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 5,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2053));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 6,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2054));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 7,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2054));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 8,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2055));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 9,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2056));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 10,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2057));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 11,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2060));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 12,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2061));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 13,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2061));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 14,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2062));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 15,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2063));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 16,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2064));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 17,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2065));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 18,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2066));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 19,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2067));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 20,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2068));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 21,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2069));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 22,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2070));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 23,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2071));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 24,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2072));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 25,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2073));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 26,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2074));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 27,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2074));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 28,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2075));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 29,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2076));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 30,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2077));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 31,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2078));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 32,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2079));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 33,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2080));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 34,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2081));

            migrationBuilder.UpdateData(
                table: "SiteContents",
                keyColumn: "Id",
                keyValue: 35,
                column: "UpdatedAt",
                value: new DateTime(2026, 7, 27, 12, 0, 42, 412, DateTimeKind.Utc).AddTicks(2082));
        }
    }
}
