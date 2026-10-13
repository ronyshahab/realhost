import { createSignal, onMount, onCleanup, For, Show } from "solid-js";
import type { Component } from "solid-js";
import {
  XCircle,
  AlertTriangle,
  TrendingDown,
  Sparkles,
  Cpu,
} from "lucide-solid";

interface ProblemSectionProps {
  onStartAnalysis: () => void;
}

const terminalLogs = [
  {
    id: "INIT",
    hex: "0x01A",
    text: "Initializing AI Matrix & Neural Scoring Engine",
    latency: "4ms",
  },
  {
    id: "APIS",
    hex: "0x04B",
    text: "Connecting Provider Telemetry (AWS, GCP, Azure, DO, Cloudways, SiteGround)",
    latency: "12ms",
  },
  {
    id: "HARDWARE",
    hex: "0x09C",
    text: "Scanning 320+ architecture configurations & LiteSpeed/Nginx stacks",
    latency: "28ms",
  },
  {
    id: "TCO_AUDIT",
    hex: "0x12D",
    text: "Evaluating 3-year TCO renewals, hidden add-ons & lock-in traps",
    latency: "46ms",
  },
  {
    id: "TTFB_SIM",
    hex: "0x18E",
    text: "Simulating concurrent spikes & global TTFB across 18 edge CDN nodes",
    latency: "--",
  },
  {
    id: "SLA_VERIFY",
    hex: "0x21F",
    text: "Cross-referencing verified user reviews, uptime SLA & support response",
    latency: "--",
  },
];

const buyingReasons = [
  "YouTube sponsorships & paid affiliate reviews",
  "Commercial blogs ranking top for commission payout",
  "Misleading intro discount countdown timers",
  "Exaggerated marketing speed & unlimited claims",
  "Overly complex & opaque technical jargon",
];

const discoveredProblems = [
  <>
    Locked into overpriced renewal rates (
    <span class="font-['Inter',sans-serif] font-medium">+300%</span> to{" "}
    <span class="font-['Inter',sans-serif] font-medium">+400%</span>)
  </>,
  "Frequent server slowdowns & TTFB performance spikes",
  "Surprise add-on charges for basic SSL, backups, & email",
  "Lacking automated daily backup restores or snapshots",
  "Frustrating lock-in and complex migration paywalls",
];

export const ProblemSection: Component<ProblemSectionProps> = (props) => {
  const [percent, setPercent] = createSignal(78);
  const [activeScanIndex, setActiveScanIndex] = createSignal(3);

  let progressInterval: ReturnType<typeof setInterval>;
  let scanInterval: ReturnType<typeof setInterval>;

  onMount(() => {
    progressInterval = setInterval(() => {
      setPercent((prev) => (prev >= 98 ? 72 : prev + 1));
    }, 800);

    scanInterval = setInterval(() => {
      setActiveScanIndex((prev) => (prev + 1) % terminalLogs.length);
    }, 2400);
  });

  onCleanup(() => {
    clearInterval(progressInterval);
    clearInterval(scanInterval);
  });

  return (
    <section
      id="problem-section"
      class="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] text-slate-900 dark:text-[#C7CDD6] border-b border-slate-100 dark:border-[#2A303A] overflow-hidden relative"
    >
      {/* Ambient Background Glows */}
      <div
        class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        class="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[80px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div class="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <div class="inline-flex items-center px-3.5 py-1 rounded-full bg-rose-50 dark:bg-[#181C23] border border-rose-200/80 dark:border-[#2A303A] text-rose-600 dark:text-[#F87171] text-xs font-medium uppercase tracking-wider mb-1.5 shadow-2xs">
            <span>The Hosting Dilemma</span>
          </div>

          <h2 class="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight leading-tight">
            Choosing Hosting Shouldn't Feel Like Gambling.
          </h2>
        </div>

        {/* Dilemma Breakdown */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 items-stretch mb-4 sm:mb-5 animate-[fadeIn_0.5s_ease-out]">
          {/* Buying Pitfalls */}
          <div class="bg-rose-50/50 dark:bg-[#181C23] border border-rose-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between hover:border-rose-300 dark:hover:border-[#2A303A] transition-all duration-300">
            <div>
              <div class="text-xs font-medium uppercase tracking-wider text-rose-700 dark:text-[#F87171] mb-2.5 sm:mb-3 flex items-center gap-2">
                <AlertTriangle class="w-4 h-4 text-rose-600 dark:text-[#F87171] shrink-0" />
                <span>How People Usually Choose</span>
              </div>

              <ul class="space-y-2 sm:space-y-2.5">
                <For each={buyingReasons}>
                  {(item) => (
                    <li class="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-slate-700 dark:text-[#C7CDD6]">
                      <XCircle class="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          </div>

          {/* Discovered Consequences */}
          <div class="bg-amber-50/50 dark:bg-[#181C23] border border-amber-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between hover:border-amber-300 dark:hover:border-[#2A303A] transition-all duration-300">
            <div>
              <div class="text-xs font-medium uppercase tracking-wider text-amber-700 dark:text-[#F5B14C] mb-2.5 sm:mb-3 flex items-center gap-2">
                <TrendingDown class="w-4 h-4 text-amber-600 dark:text-[#F5B14C] shrink-0" />
                <span>What Actually Happens Later</span>
              </div>

              <ul class="space-y-2 sm:space-y-2.5">
                <For each={discoveredProblems}>
                  {(item) => (
                    <li class="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-slate-700 dark:text-[#C7CDD6]">
                      <XCircle class="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          </div>
        </div>

        {/* Neural Engine & Live Terminal */}
        <div class="bg-gradient-to-br from-slate-900 via-[#071329] to-[#040C1A] dark:from-[#181C23] dark:via-[#12151B] dark:to-[#0F1115] border border-blue-500/20 dark:border-[#2A303A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-7 lg:p-8 shadow-2xl relative overflow-hidden text-white group animate-[fadeIn_0.7s_ease-out]">
          {/* Ambient Backlight */}
          <div class="absolute -top-24 -left-24 w-80 h-80 bg-blue-500/15 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div class="absolute -bottom-24 -right-24 w-80 h-80 bg-cyan-500/15 dark:bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6 pb-3.5 border-b border-slate-800/80 dark:border-[#2A303A] relative z-10">
            <div class="flex items-center gap-2.5">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
              </span>

              <span class="text-xs font-medium uppercase tracking-widest bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Real-Time Benchmark Engine
              </span>
            </div>

            <span class="text-[10px] sm:text-xs font-mono font-medium text-emerald-400 dark:text-[#34D399] bg-emerald-950/60 dark:bg-[#1D222B] border border-emerald-800/50 dark:border-[#2A303A] px-2.5 py-1 rounded-md">
              SYS_ONLINE
            </span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            {/* Neural Engine Visualizer */}
            <div class="lg:col-span-5 flex flex-col items-center justify-center py-2">
              <div class="relative w-56 h-56 xs:w-64 xs:h-64 sm:w-80 sm:h-80 md:w-88 md:h-88 flex items-center justify-center">
                {/* Radial Halo */}
                <div class="absolute inset-2 rounded-full bg-radial from-blue-500/30 via-cyan-500/15 to-transparent blur-3xl pointer-events-none animate-[pulse_4.5s_ease-in-out_infinite]" />

                {/* Radar Compass */}
                <svg
                  class="absolute inset-0 w-full h-full pointer-events-none opacity-40 animate-[spin_120s_linear_infinite]"
                  viewBox="0 0 300 300"
                >
                  <circle cx="150" cy="150" r="145" fill="none" stroke="rgba(56, 189, 248, 0.3)" stroke-width="1" stroke-dasharray="4 8" />
                  <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(59, 130, 246, 0.25)" stroke-width="1" />
                  <circle cx="150" cy="150" r="115" fill="none" stroke="rgba(34, 211, 238, 0.2)" stroke-width="1" stroke-dasharray="2 6" />
                  <line x1="150" y1="5" x2="150" y2="25" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1.5" />
                  <line x1="150" y1="275" x2="150" y2="295" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1.5" />
                  <line x1="5" y1="150" x2="25" y2="150" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1.5" />
                  <line x1="275" y1="150" x2="295" y2="150" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1.5" />
                </svg>

                {/* Radar Sweep */}
                <div class="absolute inset-4 rounded-full pointer-events-none overflow-hidden animate-[spin_8s_linear_infinite]">
                  <div class="w-1/2 h-1/2 origin-bottom-right bg-gradient-to-br from-cyan-400/20 via-blue-500/5 to-transparent" />
                </div>

                {/* Pulse Rings */}
                <div class="absolute inset-2 rounded-full border border-blue-500/30 animate-[pulse_5s_ease-in-out_infinite]" />
                <div class="absolute inset-[10%] rounded-full border border-cyan-400/40 animate-[pulse_3.8s_ease-in-out_infinite]" />

                <div class="absolute inset-[18%] rounded-full border border-dashed border-blue-400/35 animate-[spin_32s_linear_infinite]" />

                {/* Orbiting Ring 1 */}
                <div class="absolute inset-6 sm:inset-8 rounded-full border border-blue-500/40 pointer-events-none animate-[spin_16s_linear_infinite]">
                  <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 shadow-[0_0_18px_rgba(217,70,239,1)] flex items-center justify-center border border-white/40">
                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  </div>

                  <div class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-400 shadow-[0_0_18px_rgba(34,211,238,1)] flex items-center justify-center border border-white/40">
                    <span class="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>

                  <div class="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,1)] border border-white/40" />

                  <div class="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,1)] border border-white/40" />
                </div>

                {/* Counter-Rotating Ring 2 */}
                <div class="absolute inset-11 sm:inset-14 rounded-full border border-dashed border-cyan-400/40 pointer-events-none animate-[spin_22s_linear_infinite_reverse]">
                  <div class="absolute top-0 right-1/4 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                  <div class="absolute bottom-0 left-1/4 w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.9)]" />
                </div>

                {/* Central Core */}
                <div class="relative w-36 h-36 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full bg-gradient-to-b from-[#102754] via-[#0A1A3D] to-[#030B1E] dark:from-[#1D222B] dark:via-[#181C23] dark:to-[#0F1115] backdrop-blur-2xl border-2 border-cyan-400/80 shadow-[0_0_55px_rgba(34,211,238,0.45)] flex flex-col items-center justify-center z-20 transition-all duration-300 group cursor-default hover:scale-105">
                  <div class="absolute top-2 w-20 h-5 bg-gradient-to-b from-white/20 to-transparent rounded-full blur-xs pointer-events-none" />

                  <div class="w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-500/25 border border-cyan-400/50 flex items-center justify-center mb-1 shadow-[inset_0_0_14px_rgba(34,211,238,0.4)] group-hover:border-cyan-300 transition-colors">
                    <Cpu class="w-4.5 h-4.5 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-cyan-300 animate-pulse" />
                  </div>

                  <span class="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-medium text-white dark:text-[#F4F7FB] tracking-tight font-['Inter',sans-serif] drop-shadow-[0_0_14px_rgba(255,255,255,0.5)]">
                    {percent()}%
                  </span>

                  <div class="flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-cyan-950/90 dark:bg-[#12151B] border border-cyan-400/60 shadow-[0_0_12px_rgba(34,211,238,0.35)]">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping shrink-0" />
                    <span class="text-[9px] sm:text-[10px] font-medium text-cyan-300 uppercase tracking-widest whitespace-nowrap font-['Inter',sans-serif]">
                      Live Telemetry
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Audit Terminal */}
            <div class="lg:col-span-7">
              <div class="relative rounded-xl sm:rounded-2xl bg-[#020712]/95 dark:bg-[#12151B] border border-blue-900/50 dark:border-[#2A303A] p-4 sm:p-5 md:p-6 font-mono text-xs sm:text-sm shadow-2xl backdrop-blur-xl overflow-hidden">
                <div class="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Terminal Header */}
                <div class="flex items-center justify-between pb-3 mb-3.5 border-b border-slate-800/90 dark:border-[#2A303A] relative z-10">
                  <div class="flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-rose-500/90 shadow-xs" />
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-500/90 shadow-xs" />
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/90 shadow-xs" />
                    <span class="ml-2 text-[11px] font-mono text-slate-300 dark:text-[#F4F7FB] font-medium tracking-wide truncate max-w-[140px] sm:max-w-none">
                      AUDIT_TELEMETRY.log
                    </span>
                  </div>

                  <div class="flex items-center gap-2 text-[10px] sm:text-[11px] text-cyan-300 font-medium shrink-0">
                    <span class="relative flex h-2 w-2">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                      <span class="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                    </span>
                    <span class="text-[10px] sm:text-[11px] text-cyan-300 font-medium uppercase tracking-wider bg-cyan-950/80 dark:bg-[#181C23] px-2 py-0.5 rounded border border-cyan-500/30 dark:border-[#2A303A]">
                      Live Verification
                    </span>
                  </div>
                </div>

                {/* Audit Items */}
                <div class="space-y-2 relative z-10">
                  <For each={terminalLogs}>
                    {(log, idxAccessor) => {
                      const idx = idxAccessor();
                      const isScanning = () => idx === activeScanIndex();
                      const isDone = () =>
                        idx < activeScanIndex() ||
                        (activeScanIndex() === 0 &&
                          idx === terminalLogs.length - 1);

                      return (
                        <div
                          class={`px-3 py-2 sm:py-2.5 rounded-lg border flex items-center justify-between gap-2.5 text-[11px] sm:text-xs leading-relaxed transition-all duration-300 ${
                            isScanning()
                              ? "bg-blue-900/40 border-[#3979F5]/80 scale-[1.01] shadow-lg text-white dark:text-[#F4F7FB]"
                              : isDone()
                                ? "bg-[#181C23]/95 border-[#2A303A]/90 text-slate-300 dark:text-[#C7CDD6]"
                                : "bg-[#0F1115]/60 border-[#2A303A]/40 text-slate-500 dark:text-[#7D8796]"
                          }`}
                        >
                          <div class="flex items-center gap-2 min-w-0 flex-1">
                            <span
                              class={`text-[10px] sm:text-[11px] font-mono shrink-0 font-medium ${
                                isScanning()
                                  ? "text-cyan-400 dark:text-[#3979F5]"
                                  : isDone()
                                    ? "text-emerald-400 dark:text-[#34D399]"
                                    : "text-slate-600 dark:text-[#7D8796]"
                              }`}
                            >
                              {isScanning() ? "▶" : isDone() ? "✓" : "›"}
                            </span>

                            <span
                              class={`truncate font-mono text-[11px] sm:text-xs ${
                                isScanning()
                                  ? "text-white dark:text-[#F4F7FB] font-medium drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                                  : isDone()
                                    ? "text-slate-300 dark:text-[#C7CDD6]"
                                    : "text-slate-500 dark:text-[#7D8796]"
                              }`}
                            >
                              {log.text}
                            </span>

                            <Show when={isScanning()}>
                              <span class="inline-block w-1.5 h-3 bg-cyan-400 dark:bg-[#3979F5] shrink-0 align-middle shadow-[0_0_8px_#22d3ee] animate-pulse" />
                            </Show>
                          </div>

                          {/* Status & Latency */}
                          <div class="flex items-center gap-2 shrink-0">
                            <Show when={log.latency !== "--"}>
                              <span class="text-[10px] font-['Inter',sans-serif] font-medium text-slate-400 dark:text-[#7D8796] bg-slate-900/90 dark:bg-[#181C23] px-2 py-0.5 rounded border border-slate-800 dark:border-[#2A303A] hidden md:inline-block">
                                {log.latency}
                              </span>
                            </Show>

                            <span
                              class={`text-[10px] font-['Inter',sans-serif] font-medium px-2 py-0.5 rounded border uppercase tracking-wider ${
                                isScanning()
                                  ? "bg-blue-600/40 text-cyan-300 border-cyan-400/60 shadow-[0_0_12px_rgba(34,211,238,0.35)]"
                                  : isDone()
                                    ? "bg-emerald-950/70 dark:bg-[#181C23] text-emerald-400 dark:text-[#34D399] border-emerald-800/60 dark:border-[#34D399]/40"
                                    : "bg-slate-900/60 dark:bg-[#181C23] text-slate-500 dark:text-[#7D8796] border-slate-800/50 dark:border-[#2A303A]"
                              }`}
                            >
                              {isScanning()
                                ? "AUDIT"
                                : isDone()
                                  ? "VERIFIED"
                                  : "QUEUED"}
                            </span>
                          </div>
                        </div>
                      );
                    }}
                  </For>
                </div>

                {/* Footer Equalizer */}
                <div class="mt-4 pt-3 border-t border-slate-800/90 dark:border-[#2A303A] flex items-center justify-end text-[11px] font-mono text-slate-400 dark:text-[#7D8796] relative z-10">
                  <div class="flex items-end gap-1 h-4 px-2.5 py-1 bg-slate-900/90 dark:bg-[#181C23] rounded border border-slate-800 dark:border-[#2A303A]">
                    <For each={[35, 75, 100, 60, 85, 45, 90, 55, 70, 40]}>
                      {(height, idx) => (
                        <span
                          class="w-1 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-full animate-[pulse_1.2s_ease-in-out_infinite]"
                          style={{
                            height: `${height}%`,
                            "animation-delay": `${idx() * 0.1}s`,
                          }}
                        />
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
