# ResourceRecorder

A lightweight .NET background service for monitoring Windows system resources and logging load history to a database.

**Website:** [sabaka-chabaka.github.io/ResourceRecorder](https://sabaka-chabaka.github.io/ResourceRecorder/) | **Download (Windows):** [app.zip (v1)](https://github.com/sabaka-chabaka/ResourceRecorder/releases/download/v1/app.zip)

## Collected Metrics
* **CPU** — overall processor utilization (%)
* **GPU** — graphics adapter utilization (`3D` / `Compute`, %)
* **RAM** — free, used, and total physical memory (MB)

## Tech Stack & Architecture
* **Platform:** .NET 11+ (Windows)
* **Telemetry:** `System.Diagnostics.PerformanceCounter` + WinAPI (`GlobalMemoryStatusEx`)
* **Persistence:** Entity Framework Core (SQLite)
* **Solution Structure:**
  * `ResourceRecorder.Domain` — entities and interfaces
  * `ResourceRecorder.Infrastructure` — `DbContext`, EF Core configurations, repositories, resource monitor
  * `ResourceRecorder.Cli` — console host and background worker (`BackgroundService`)

## Configuration
Settings are located in `src/ResourceRecorder.Cli/appsettings.json`:

```json
{
  "RecorderSettings": {
    "IntervalSeconds": 5
  }
}
```

## Usage

### Console Mode (Debug)
```bash
dotnet run --project src/ResourceRecorder.Cli
```

### Install as a Windows Service
1. Publish the release build:
   ```bash
   dotnet publish src/ResourceRecorder.Cli -c Release -o C:\Services\ResourceRecorder
   ```
2. Register and start the service as Administrator (PowerShell):
   ```powershell
   New-Service -Name "ResourceRecorder" -BinaryPathName "C:\Services\ResourceRecorder\ResourceRecorder.Cli.exe" -StartupType Automatic
   Start-Service -Name "ResourceRecorder"
   ```
---

<p align="center">
  Part of <a href="https://github.com/sabaka-chabaka"><b>sabaka-chabaka's community</b></a> 🐾
</p>