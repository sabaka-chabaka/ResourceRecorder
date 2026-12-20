namespace ResourceRecorder.Domain.Entities;

public class ResourceRecord
{
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    public int CpuLoad { get; set; }
    public long FreeRam { get; set; }
    public long UsedRam { get; set; }
    public long TotalRam { get; set; }
    public int GpuLoad { get; set; }
}