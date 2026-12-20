using Microsoft.EntityFrameworkCore;
using ResourceRecorder.Domain.Entities;
using ResourceRecorder.Domain.Repositories;

namespace ResourceRecorder.Infrastructure.Data.Repositories;

public class ResourceRecordRepository(AppDbContext context) : IResourceRecordRepository
{
    public async Task AddAsync(ResourceRecord record, CancellationToken cancellationToken = default)
    {
        await context.ResourceRecords.AddAsync(record, cancellationToken);
        await context.SaveChangesAsync(cancellationToken);
    }

    public async Task AddRangeAsync(IEnumerable<ResourceRecord> records, CancellationToken cancellationToken = default)
    {
        await context.ResourceRecords.AddRangeAsync(records, cancellationToken);
        await context.SaveChangesAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<ResourceRecord>> GetLatestAsync(int count, CancellationToken cancellationToken = default)
    {
        return await context.ResourceRecords
            .AsNoTracking()
            .OrderByDescending(r => r.Timestamp)
            .Take(count)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<ResourceRecord>> GetByPeriodAsync(
        DateTime fromUtc, 
        DateTime toUtc, 
        CancellationToken cancellationToken = default)
    {
        return await context.ResourceRecords
            .AsNoTracking()
            .Where(r => r.Timestamp >= fromUtc && r.Timestamp <= toUtc)
            .OrderBy(r => r.Timestamp)
            .ToListAsync(cancellationToken);
    }

    public async Task<int> DeleteOlderThanAsync(DateTime cutoffUtc, CancellationToken cancellationToken = default)
    {
        return await context.ResourceRecords
            .Where(r => r.Timestamp < cutoffUtc)
            .ExecuteDeleteAsync(cancellationToken);
    }
}