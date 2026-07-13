using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ChronoHub.API.Migrations
{
    /// <inheritdoc />
    public partial class RemoveProductAttributes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CaseMaterial",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "DialColor",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "MovementType",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "WaterResistance",
                table: "Products");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CaseMaterial",
                table: "Products",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DialColor",
                table: "Products",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "MovementType",
                table: "Products",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "WaterResistance",
                table: "Products",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
