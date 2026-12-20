using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ResourceRecorder.Domain.Entities;

namespace ResourceRecorder.Infrastructure.Data.Configurations;

public class ResourceRecordConfiguration : IEntityTypeConfiguration<ResourceRecord>
{
    public void Configure(EntityTypeBuilder<ResourceRecord> builder)
    {
        builder.ToTable("ResourceRecords");

        builder.HasKey(r => r.Timestamp);
        
        builder.Property(r => r.Timestamp)
            .ValueGeneratedNever()
            .IsRequired();

        builder.Property(r => r.CpuLoad)
            .IsRequired();

        builder.Property(r => r.FreeRam)
            .IsRequired();

        builder.Property(r => r.UsedRam)
            .IsRequired();

        builder.Property(r => r.TotalRam)
            .IsRequired();

        builder.Property(r => r.GpuLoad)
            .IsRequired();
    }
}