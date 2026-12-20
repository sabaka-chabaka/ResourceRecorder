using ResourceRecorder.Domain.Entities;

namespace ResourceRecorder.Domain.Interfaces;

public interface IResourceMonitor
{
    ResourceRecord Capture();
}