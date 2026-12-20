import { useState } from 'react';
import {
  Activity,
  Cpu,
  HardDrive,
  Database,
  Layers,
  Terminal,
  Settings,
  Check,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Zap,
  Server
} from 'lucide-react';

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function App() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const metrics = [
    {
      icon: <Cpu className="w-8 h-8 text-violet-400" />,
      title: "CPU Utilization",
      description: "Continuously tracks overall processor utilization (%) using Windows PerformanceCounters with minimal overhead."
    },
    {
      icon: <Activity className="w-8 h-8 text-indigo-400" />,
      title: "GPU Performance",
      description: "Monitors graphics adapter load across 3D and Compute engines (%) in real time."
    },
    {
      icon: <HardDrive className="w-8 h-8 text-blue-400" />,
      title: "RAM Monitoring",
      description: "Inspects free, used, and total physical system memory (MB) directly through WinAPI GlobalMemoryStatusEx."
    }
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-violet-400" />,
      title: "High Performance & Lightweight",
      description: "Low-footprint background worker designed to run 24/7 without degrading user experience or gaming performance."
    },
    {
      icon: <Database className="w-6 h-6 text-indigo-400" />,
      title: "SQLite & EF Core Persistence",
      description: "Automatic schema management and resilient storage of load metrics history using Entity Framework Core with SQLite."
    },
    {
      icon: <Server className="w-6 h-6 text-blue-400" />,
      title: "Windows Service Ready",
      description: "Native support for deployment as an automated Windows Service or standalone console process for debugging."
    },
    {
      icon: <Layers className="w-6 h-6 text-purple-400" />,
      title: "Clean Modular Architecture",
      description: "Strict separation of concerns across Domain, Infrastructure, and CLI layers for easy extensibility."
    }
  ];

  const codeSnippets = [
    {
      title: "Run in Console Mode (Debug)",
      code: "dotnet run --project src/ResourceRecorder.Cli"
    },
    {
      title: "Publish for Production",
      code: "dotnet publish src/ResourceRecorder.Cli -c Release -o C:\\Services\\ResourceRecorder"
    },
    {
      title: "Install as Windows Service (Admin PowerShell)",
      code: `New-Service -Name "ResourceRecorder" -BinaryPathName "C:\\Services\\ResourceRecorder\\ResourceRecorder.Cli.exe" -StartupType Automatic\nStart-Service -Name "ResourceRecorder"`
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0a1a] text-slate-100 flex flex-col font-sans selection:bg-violet-600 selection:text-white">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0a1a]/85 border-b border-violet-950/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-600/25">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white">ResourceRecorder</span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-medium rounded-full bg-violet-950/80 text-violet-300 border border-violet-800/70">
                .NET 11+
              </span>
            </div>
          </div>

          <nav className="flex items-center space-x-6">
            <a href="#metrics" className="text-sm text-slate-300 hover:text-violet-400 transition-colors">Metrics</a>
            <a href="#architecture" className="text-sm text-slate-300 hover:text-violet-400 transition-colors">Architecture</a>
            <a href="#installation" className="text-sm text-slate-300 hover:text-violet-400 transition-colors">Installation</a>
            <a
              href="https://github.com/sabaka-chabaka/ResourceRecorder/releases/download/v1/app.zip"
              className="hidden sm:flex items-center space-x-1.5 text-sm bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 hover:text-violet-200 px-3 py-1.5 rounded-lg border border-violet-500/40 hover:border-violet-500/60 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </a>
            <a
              href="https://github.com/sabaka-chabaka/ResourceRecorder"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-sm bg-slate-900/80 hover:bg-slate-800 text-slate-200 px-3.5 py-1.5 rounded-lg border border-violet-900/40 hover:border-violet-600/50 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-32">
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-violet-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/90 border border-violet-900/60 text-violet-300 text-xs font-semibold mb-6 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-violet-400" />
            <span>Windows Background Telemetry Service</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
            Lightweight System Resource Telemetry for <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-blue-400">Windows</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            A fast, native .NET background service for monitoring CPU, GPU, and RAM loads and persisting historical telemetry to an embedded SQLite database.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://github.com/sabaka-chabaka/ResourceRecorder/releases/download/v1/app.zip"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-lg shadow-violet-600/30 transition-all transform active:scale-95 text-center flex items-center justify-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download for Windows (.zip)</span>
            </a>
            <a
              href="#installation"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-violet-900/50 hover:border-violet-600/60 transition-all text-center flex items-center justify-center space-x-2"
            >
              <Terminal className="w-5 h-5 text-violet-400" />
              <span>Quick Start</span>
            </a>
            <a
              href="https://github.com/sabaka-chabaka/ResourceRecorder"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-violet-900/50 hover:border-violet-600/60 transition-all text-center flex items-center justify-center space-x-2"
            >
              <GithubIcon className="w-5 h-5" />
              <span>GitHub</span>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section id="metrics" className="py-20 bg-slate-950/60 border-y border-violet-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
              Real-Time Collected Metrics
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Precise low-level hardware utilization sampling directly through Windows native APIs and performance counters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {metrics.map((metric, i) => (
              <div
                key={i}
                className="bg-slate-900/70 border border-violet-950/60 rounded-2xl p-8 hover:border-violet-600/40 transition-all shadow-md hover:shadow-violet-600/10"
              >
                <div className="p-3 bg-violet-950/40 border border-violet-900/40 rounded-xl w-fit mb-6">
                  {metric.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{metric.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Stack Section */}
      <section id="architecture" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
              Architecture & Tech Stack
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Constructed with modern .NET best practices and clear layer separation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Tech Stack Card */}
            <div className="bg-slate-900/60 border border-violet-950/60 rounded-2xl p-8 hover:border-violet-800/40 transition-all">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <Terminal className="w-5 h-5 text-violet-400" />
                <span>Core Technologies</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-violet-400 mt-2" />
                  <div>
                    <strong className="text-slate-200">Platform:</strong>{" "}
                    <span className="text-slate-400">.NET 11+ targeted for Windows OS</span>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2" />
                  <div>
                    <strong className="text-slate-200">Telemetry Engine:</strong>{" "}
                    <span className="text-slate-400">System.Diagnostics.PerformanceCounter + WinAPI (GlobalMemoryStatusEx)</span>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mt-2" />
                  <div>
                    <strong className="text-slate-200">Persistence Layer:</strong>{" "}
                    <span className="text-slate-400">Entity Framework Core with SQLite provider</span>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-purple-400 mt-2" />
                  <div>
                    <strong className="text-slate-200">Hosting:</strong>{" "}
                    <span className="text-slate-400">Microsoft.Extensions.Hosting (BackgroundService)</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Project Structure Card */}
            <div className="bg-slate-900/60 border border-violet-950/60 rounded-2xl p-8 hover:border-violet-800/40 transition-all">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                <span>Solution Structure</span>
              </h3>
              <div className="space-y-4 text-sm font-mono">
                <div className="p-3 bg-[#080713] rounded-xl border border-violet-950/70">
                  <span className="text-violet-400 font-bold">ResourceRecorder.Domain</span>
                  <p className="text-slate-400 font-sans mt-1 text-xs">Core domain entities, repository contracts, and telemetry interfaces.</p>
                </div>
                <div className="p-3 bg-[#080713] rounded-xl border border-violet-950/70">
                  <span className="text-indigo-400 font-bold">ResourceRecorder.Infrastructure</span>
                  <p className="text-slate-400 font-sans mt-1 text-xs">AppDbContext, EF Core migrations, SQLite repository, and WindowsResourceMonitor implementation.</p>
                </div>
                <div className="p-3 bg-[#080713] rounded-xl border border-violet-950/70">
                  <span className="text-blue-400 font-bold">ResourceRecorder.Cli</span>
                  <p className="text-slate-400 font-sans mt-1 text-xs">Console runner host, Windows Service worker lifecycle, and appsettings configuration.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <div key={idx} className="p-6 bg-slate-900/60 border border-violet-950/60 hover:border-violet-800/40 rounded-xl transition-all">
                <div className="mb-4">{feat.icon}</div>
                <h4 className="font-semibold text-slate-200 mb-2">{feat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Configuration & Setup Section */}
      <section id="installation" className="py-20 bg-slate-950/50 border-t border-violet-950/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
              Configuration & Quick Start
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              Easily configure sampling intervals and register ResourceRecorder as an automatic background service.
            </p>
          </div>

          {/* Config block */}
          <div className="mb-10 bg-slate-900/70 border border-violet-950/60 rounded-2xl overflow-hidden shadow-lg">
            <div className="px-6 py-4 bg-slate-900/90 border-b border-violet-950/60 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm font-medium text-slate-300">
                <Settings className="w-4 h-4 text-violet-400" />
                <span>src/ResourceRecorder.Cli/appsettings.json</span>
              </div>
            </div>
            <pre className="p-6 text-sm font-mono text-violet-300 overflow-x-auto bg-[#080713]">
{`{
  "RecorderSettings": {
    "IntervalSeconds": 5
  }
}`}
            </pre>
          </div>

          {/* Commands */}
          <div className="space-y-6">
            {codeSnippets.map((snippet, idx) => (
              <div key={idx} className="bg-slate-900/70 border border-violet-950/60 rounded-2xl overflow-hidden shadow-lg">
                <div className="px-6 py-3.5 bg-slate-900/90 border-b border-violet-950/60 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-300">{snippet.title}</span>
                  <button
                    onClick={() => copyToClipboard(snippet.code, idx)}
                    className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-violet-900/50 transition-colors"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-6 text-sm font-mono text-slate-200 overflow-x-auto bg-[#080713]">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-violet-950/60 bg-[#070611] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-violet-950/40">
            <div className="flex items-center space-x-3 text-sm text-slate-400">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-violet-600 to-blue-600 flex items-center justify-center">
                <Activity className="w-3.5 h-3.5 text-white" />
              </div>
              <span>ResourceRecorder &copy; {new Date().getFullYear()}. Open source under MIT license.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a
                href="https://github.com/sabaka-chabaka/ResourceRecorder"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-violet-400 transition-colors flex items-center space-x-1.5"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Repository</span>
              </a>
              <a
                href="https://github.com/sabaka-chabaka"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-violet-400 transition-colors flex items-center space-x-1.5"
              >
                <GithubIcon className="w-4 h-4" />
                <span>sabaka-chabaka</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>sabaka-chabaka</span>
            <div className="flex items-center space-x-1.5">
              <span>Created and maintained by</span>
              <a
                href="https://github.com/sabaka-chabaka"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-blue-400 hover:opacity-80 transition-opacity"
              >
                sabaka-chabaka
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
