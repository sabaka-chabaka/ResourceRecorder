using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using ResourceRecorder.Domain.Entities;
using ResourceRecorder.Domain.Interfaces;

namespace ResourceRecorder.Infrastructure.Services;

[SupportedOSPlatform("windows")]
public sealed class WindowsResourceMonitor : IResourceMonitor, IDisposable
{
    readonly PerformanceCounter _cpuCounter;
    readonly PerformanceCounterCategory _gpuCategory;
    readonly List<PerformanceCounter> _gpuCounters = [];
    DateTime _lastGpuRefresh = DateTime.MinValue;

    public WindowsResourceMonitor()
    {
        _cpuCounter = new PerformanceCounter("Processor Information", "% Processor Utility", "_Total");
        _cpuCounter.NextValue();

        _gpuCategory = new PerformanceCounterCategory("GPU Engine");
        RefreshGpuCounters();
    }

    public ResourceRecord Capture()
    {
        int cpuLoad = (int)Math.Clamp(Math.Round(_cpuCounter.NextValue()), 0, 100);

        var memStatus = new MEMORYSTATUSEX();
        GlobalMemoryStatusEx(memStatus);

        long totalRamMb = (long)(memStatus.ullTotalPhys / (1024 * 1024));
        long freeRamMb = (long)(memStatus.ullAvailPhys / (1024 * 1024));
        long usedRamMb = totalRamMb - freeRamMb;

        int gpuLoad = GetGpuLoad();

        return new ResourceRecord
        {
            Timestamp = DateTime.UtcNow,
            CpuLoad = cpuLoad,
            FreeRam = freeRamMb,
            UsedRam = usedRamMb,
            TotalRam = totalRamMb,
            GpuLoad = gpuLoad
        };
    }

    private int GetGpuLoad()
    {
        if ((DateTime.UtcNow - _lastGpuRefresh).TotalSeconds > 15)
        {
            RefreshGpuCounters();
        }

        float totalGpu = 0f;
        foreach (var counter in _gpuCounters)
        {
            try
            {
                totalGpu += counter.NextValue();
            }
            catch (InvalidOperationException) { /* ignore */ }
        }

        return (int)Math.Clamp(Math.Round(totalGpu), 0, 100);
    }

    private void RefreshGpuCounters()
    {
        foreach (var c in _gpuCounters) c.Dispose();
        _gpuCounters.Clear();

        try
        {
            var instances = _gpuCategory.GetInstanceNames()
                .Where(name => name.EndsWith("engtype_3D", StringComparison.OrdinalIgnoreCase) 
                            || name.EndsWith("engtype_Compute", StringComparison.OrdinalIgnoreCase));

            foreach (var instance in instances)
            {
                var counter = new PerformanceCounter("GPU Engine", "Utilization Percentage", instance);
                counter.NextValue();
                _gpuCounters.Add(counter);
            }
        }
        catch { /* if machine doesn't have GPU */ }

        _lastGpuRefresh = DateTime.UtcNow;
    }

    public void Dispose()
    {
        _cpuCounter.Dispose();
        foreach (var c in _gpuCounters) c.Dispose();
    }

    #region WinAPI for RAM

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Auto)]
    private class MEMORYSTATUSEX
    {
        public uint dwLength = (uint)Marshal.SizeOf(typeof(MEMORYSTATUSEX));
        public uint dwMemoryLoad;
        public ulong ullTotalPhys;
        public ulong ullAvailPhys;
        public ulong ullTotalPageFile;
        public ulong ullAvailPageFile;
        public ulong ullTotalVirtual;
        public ulong ullAvailVirtual;
        public ulong ullAvailExtendedVirtual;
    }

    [return: MarshalAs(UnmanagedType.Bool)]
    [DllImport("kernel32.dll", CharSet = CharSet.Auto, SetLastError = true)]
    private static extern bool GlobalMemoryStatusEx([In, Out] MEMORYSTATUSEX lpBuffer);

    #endregion
}
