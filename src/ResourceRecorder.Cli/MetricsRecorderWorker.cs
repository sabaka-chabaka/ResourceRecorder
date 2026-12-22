using System.Globalization;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ResourceRecorder.Domain.Interfaces;
using ResourceRecorder.Domain.Repositories;

namespace ResourceRecorder.Cli;

public sealed class MetricsRecorderWorker : BackgroundService
{
    readonly IResourceMonitor _monitor;
    readonly IServiceScopeFactory _scopeFactory;
    readonly ILogger<MetricsRecorderWorker> _logger;
    readonly TimeSpan _interval;

    public MetricsRecorderWorker(
        IResourceMonitor monitor,
        IServiceScopeFactory scopeFactory,
        IConfiguration configuration,
        ILogger<MetricsRecorderWorker> logger)
    {
        _monitor = monitor;
        _scopeFactory = scopeFactory;
        _logger = logger;

        var seconds = configuration.GetValue("RecorderSettings:IntervalSeconds", 5);
        _interval = TimeSpan.FromSeconds(seconds);
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Monitoring started. Interval: {Interval} sec.", _interval.TotalSeconds);

        await Task.Delay(1000, stoppingToken);

        using var timer = new PeriodicTimer(_interval);

        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            try
            {
                var record = _monitor.Capture();

                await using var scope = _scopeFactory.CreateAsyncScope();
                var repository = scope.ServiceProvider.GetRequiredService<IResourceRecordRepository>();
                await repository.AddAsync(record, stoppingToken);

                var deleted = await repository.DeleteOlderThanAsync(DateTime.UtcNow.AddDays(-1), stoppingToken);

                _logger.LogInformation(
                    "[{Time}] CPU: {Cpu}% | GPU: {Gpu}% | RAM: {Used}/{Total} MB | Deleted: {Deleted}",
                    record.Timestamp.ToLocalTime().ToString("HH:mm:ss", CultureInfo.InvariantCulture),
                    record.CpuLoad,
                    record.GpuLoad,
                    record.UsedRam,
                    record.TotalRam,
                    deleted);
            }
            catch (OperationCanceledException)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error when saving metrics.");
            }
        }
    }
}
