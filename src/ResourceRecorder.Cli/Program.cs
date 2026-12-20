using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using ResourceRecorder.Cli;
using ResourceRecorder.Domain.Interfaces;
using ResourceRecorder.Domain.Repositories;
using ResourceRecorder.Infrastructure.Data;
using ResourceRecorder.Infrastructure.Data.Repositories;
using ResourceRecorder.Infrastructure.Services;

var builder = Host.CreateApplicationBuilder();

builder.Services.AddWindowsService(options =>
{
    options.ServiceName = "ResourceRecorderService";
});

var dbFolder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "ResourceRecorder");
Directory.CreateDirectory(dbFolder);
var dbPath = Path.Combine(dbFolder, "metrics.db");
var connectionString = $"Data Source={dbPath}";
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(connectionString));
    
builder.Services.AddSingleton<IResourceMonitor, WindowsResourceMonitor>();
builder.Services.AddScoped<IResourceRecordRepository, ResourceRecordRepository>();

builder.Services.AddHostedService<MetricsRecorderWorker>();

var host = builder.Build();

using (var scope = host.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.MigrateAsync();
}

await host.RunAsync();