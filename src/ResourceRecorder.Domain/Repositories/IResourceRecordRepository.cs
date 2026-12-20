using ResourceRecorder.Domain.Entities;

namespace ResourceRecorder.Domain.Repositories;

public interface IResourceRecordRepository
{
    Task AddAsync(ResourceRecord record, CancellationToken cancellationToken = default);
    Task AddRangeAsync(IEnumerable<ResourceRecord> records, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ResourceRecord>> GetLatestAsync(int count, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ResourceRecord>> GetByPeriodAsync(DateTime fromUtc, DateTime toUtc, CancellationToken cancellationToken = default);
    Task<int> DeleteOlderThanAsync(DateTime cutoffUtc, CancellationToken cancellationToken = default);
}