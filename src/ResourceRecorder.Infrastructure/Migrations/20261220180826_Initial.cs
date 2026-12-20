using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ResourceRecorder.Infrastructure.Migrations;

/// <inheritdoc />
public partial class _20261220180826_Initial : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "ResourceRecords",
            columns: table => new
            {
                Timestamp = table.Column<DateTime>(type: "TEXT", nullable: false),
                CpuLoad = table.Column<int>(type: "INTEGER", nullable: false),
                FreeRam = table.Column<long>(type: "INTEGER", nullable: false),
                UsedRam = table.Column<long>(type: "INTEGER", nullable: false),
                TotalRam = table.Column<long>(type: "INTEGER", nullable: false),
                GpuLoad = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ResourceRecords", x => x.Timestamp);
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "ResourceRecords");
    }
}
