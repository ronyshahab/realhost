import {
  createSignal,
  createEffect,
  onCleanup,
  For,
  Show,
} from "solid-js";
import type { Component } from "solid-js";
import {
  Sparkles,
  ShieldCheck,
  Layers,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Flame,
  ArrowUpRight,
} from "lucide-solid";
import { useCurrency } from "../context/CurrencyContext";

interface HeroDashboardProps {
  onStartAnalysis: () => void;
  onOpenReport: () => void;
}

type ViewMode = "video" | "dashboard";

const hostingBrands = [
  {
    name: "Hostinger",
    accent:
      "border-purple-500/50 bg-purple-500/10 text-purple-600 dark:text-purple-300",
    logoBg: "bg-purple-600",
    initial: "H",
    trap: "400% Renewal Price Surge",
    speed: "Average TTFB: 820ms",
  },
  {
    name: "Bluehost",
    accent:
      "border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-300",
    logoBg: "bg-blue-600",
    initial: "B",
    trap: "Heavy Upgrades & Slow Admin",
    speed: "Average TTFB: 950ms",
  },
  {
    name: "GoDaddy",
    accent:
      "border-teal-500/50 bg-teal-500/10 text-teal-600 dark:text-teal-300",
    logoBg: "bg-teal-600",
    initial: "G",
    trap: "Aggressive Paid Add-ons ($120+)",
    speed: "Average TTFB: 890ms",
  },
  {
    name: "SiteGround",
    accent:
      "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    logoBg: "bg-emerald-600",
    initial: "S",
    trap: "Expensive $29.99/mo Renewals",
    speed: "Average TTFB: 410ms",
  },
  {
    name: "HostGator",
    accent:
      "border-green-500/50 bg-green-500/10 text-green-600 dark:text-green-300",
    logoBg: "bg-green-600",
    initial: "HG",
    trap: "Shared Server CPU Bottlenecks",
    speed: "Average TTFB: 1100ms",
  },
  {
    name: "A2 Hosting",
    accent:
      "border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-300",
    logoBg: "bg-amber-600",
    initial: "A2",
    trap: "Confusing Tier Features",
    speed: "Average TTFB: 580ms",
  },
];

const phases = [
  { step: 0, label: "1. The Dilemma" },
  { step: 1, label: "2. AI Engine" },
  { step: 2, label: "3. Perfect Match" },
];

export const HeroDashboard: Component<HeroDashboardProps> = (props) => {
  const { formatPrice } = useCurrency();

  const [viewMode, setViewMode] = createSignal<ViewMode>("video");
  const [videoPhase, setVideoPhase] = createSignal(0);
  const [isPlaying, setIsPlaying] = createSignal(true);
  const [selectedBrand, setSelectedBrand] = createSignal<string | null>(null);

  // Automatically cycle through the three simulation phases.
  createEffect(() => {
    if (!isPlaying() || viewMode() !== "video") return;

    const timer = setInterval(() => {
      setVideoPhase((previous) => (previous + 1) % 3);
    }, 4200);

    onCleanup(() => clearInterval(timer));
  });

  const selectedBrandDetails = () =>
    hostingBrands.find((brand) => brand.name === selectedBrand());

  return (
    <div
      id="hero-dashboard-container"
      class="relative w-full max-w-2xl mx-auto lg:max-w-none group"
    >
      {/* Ambient background glow */}
      <div
        class="absolute -inset-1.5 bg-gradient-to-r from-blue-600/30 via-indigo-600/20 to-purple-600/30 rounded-[26px] blur-xl opacity-75 dark:opacity-50 group-hover:opacity-100 transition duration-700 pointer-events-none"
        aria-hidden="true"
      />

      {/* Laptop frame */}
      <div
        id="hero-laptop-frame"
        class="relative bg-slate-900 dark:bg-[#12151B] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 shadow-2xl border border-slate-700/60 dark:border-[#2A303A] flex flex-col"
      >
        {/* Top controls */}
        <div class="flex items-center justify-between px-2 sm:px-3 py-1.5 border-b border-slate-800 dark:border-[#2A303A] text-[11px] text-slate-400 dark:text-[#7D8796]">
          <div class="flex items-center gap-1.5">
            <div class="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div class="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div class="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />

            <span class="ml-2 font-medium text-slate-300 dark:text-[#F4F7FB] hidden sm:inline">
              {viewMode() === "video"
                ? "Interactive Video • The Hosting Dilemma"
                : "AI Live Dashboard"}
            </span>
          </div>

          {/* View mode selector */}
          <div class="flex items-center gap-1 bg-slate-800/80 dark:bg-[#181C23] p-0.5 rounded-lg border border-slate-700/60 dark:border-[#2A303A]">
            <button
              type="button"
              onClick={() => {
                setViewMode("video");
                setIsPlaying(true);
              }}
              class={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1 ${
                viewMode() === "video"
                  ? "bg-blue-600 dark:bg-[#3979F5] text-white shadow-xs"
                  : "text-slate-400 dark:text-[#7D8796] hover:text-slate-200 dark:hover:text-[#F4F7FB]"
              }`}
            >
              <Play class="w-3 h-3 fill-current" />
              <span>Video Simulation</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("dashboard")}
              class={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1 ${
                viewMode() === "dashboard"
                  ? "bg-blue-600 dark:bg-[#3979F5] text-white shadow-xs"
                  : "text-slate-400 dark:text-[#7D8796] hover:text-slate-200 dark:hover:text-[#F4F7FB]"
              }`}
            >
              <Layers class="w-3 h-3" />
              <span>Specs View</span>
            </button>
          </div>
        </div>

        {/* Main display */}
        <div class="bg-slate-950 dark:bg-[#0F1115] text-white rounded-xl overflow-hidden mt-2 border border-slate-800 dark:border-[#2A303A] relative min-h-[380px] sm:min-h-[430px] flex flex-col justify-between">
          <Show
            when={viewMode() === "video"}
            fallback={
              /* Dashboard specifications */
              <div class="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-4">
                <div>
                  <div class="flex items-center justify-between pb-3 border-b border-slate-800 dark:border-[#2A303A]">
                    <div>
                      <h4 class="text-sm font-medium text-white dark:text-[#F4F7FB]">
                        Full Provider Performance Specs
                      </h4>
                      <p class="text-[11px] text-slate-400 dark:text-[#7D8796]">
                        Continuous 24/7 synthetic load testing
                      </p>
                    </div>

                    <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-950 dark:bg-[#181C23] text-emerald-400 dark:text-[#34D399] border border-emerald-800 dark:border-[#34D399]/40">
                      Live Telemetry
                    </span>
                  </div>

                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-3 text-xs">
                    <div class="p-2.5 rounded-xl bg-slate-900 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                      <div class="text-slate-400 dark:text-[#7D8796] text-[10px]">
                        Confidence Index
                      </div>
                      <div class="text-base font-medium text-white dark:text-[#F4F7FB] mt-0.5">
                        9.8 / 10
                      </div>
                    </div>

                    <div class="p-2.5 rounded-xl bg-slate-900 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                      <div class="text-slate-400 dark:text-[#7D8796] text-[10px]">
                        Est. Yearly Cost
                      </div>
                      <div class="text-base font-medium text-emerald-400 dark:text-[#34D399] mt-0.5">
                        {formatPrice(35)}
                      </div>
                    </div>

                    <div class="p-2.5 rounded-xl bg-slate-900 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A] col-span-2 sm:col-span-1">
                      <div class="text-slate-400 dark:text-[#7D8796] text-[10px]">
                        3-Year Savings
                      </div>
                      <div class="text-base font-medium text-blue-400 dark:text-[#3979F5] mt-0.5">
                        {formatPrice(95)}
                      </div>
                    </div>
                  </div>
                </div>

                <div class="p-3 bg-blue-950/40 dark:bg-[#181C23] border border-blue-800/60 dark:border-[#2A303A] rounded-xl flex items-center justify-between gap-3">
                  <span class="text-xs text-blue-200 dark:text-[#C7CDD6]">
                    Want custom parameters for your project?
                  </span>

                  <button
                    type="button"
                    onClick={props.onStartAnalysis}
                    class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 shadow-xs shrink-0"
                  >
                    <span>Start Analysis</span>
                    <ArrowUpRight class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            }
          >
            {/* Video simulation */}
            <div class="relative flex-1 p-3.5 sm:p-5 flex flex-col justify-between overflow-hidden">
              {/* Phase status */}
              <div class="flex items-center justify-between gap-2 z-20">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="flex h-2.5 w-2.5 relative shrink-0">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                    <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
                  </span>

                  <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-slate-300 dark:text-[#AAB4C2]">
                    <Show when={videoPhase() === 0}>
                      Scene 1: The Confusing Market (300+ Hosts)
                    </Show>
                    <Show when={videoPhase() === 1}>
                      Scene 2: AI Neural Evaluation in Action
                    </Show>
                    <Show when={videoPhase() === 2}>
                      Scene 3: Clear Unbiased Match Generated
                    </Show>
                  </span>
                </div>

                <div class="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((playing) => !playing)}
                    class="p-1.5 rounded-lg bg-slate-900 dark:bg-[#181C23] border border-slate-700 dark:border-[#2A303A] text-slate-300 dark:text-[#C7CDD6] hover:text-white dark:hover:text-[#F4F7FB] transition-colors"
                    title={isPlaying() ? "Pause" : "Play"}
                    aria-label={isPlaying() ? "Pause simulation" : "Play simulation"}
                  >
                    <Show when={isPlaying()} fallback={<Play class="w-3.5 h-3.5 fill-current" />}>
                      <Pause class="w-3.5 h-3.5" />
                    </Show>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVideoPhase(0)}
                    class="p-1.5 rounded-lg bg-slate-900 dark:bg-[#181C23] border border-slate-700 dark:border-[#2A303A] text-slate-300 dark:text-[#C7CDD6] hover:text-white dark:hover:text-[#F4F7FB] transition-colors"
                    title="Restart Video"
                    aria-label="Restart video"
                  >
                    <RotateCcw class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Phase 0: Hosting dilemma */}
              <Show when={videoPhase() === 0}>
                <div class="relative my-auto flex flex-col items-center justify-center text-center py-2">
                  <div class="relative z-10 mb-2 animate-bounce">
                    <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-medium text-lg sm:text-xl flex items-center justify-center shadow-lg shadow-blue-500/40 border border-blue-400/50">
                      ?
                    </div>
                  </div>

                  {/* Hosting provider cards */}
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full max-w-lg mb-3 z-10">
                    <For each={hostingBrands}>
                      {(brand, index) => (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedBrand((current) =>
                              current === brand.name ? null : brand.name
                            )
                          }
                          class={`p-2 rounded-xl border dark:border-[#2A303A] text-left transition-all duration-200 shadow-sm backdrop-blur-xs flex items-center gap-2 ${
                            brand.accent
                          } ${
                            selectedBrand() === brand.name
                              ? "ring-2 ring-blue-400 dark:ring-[#3979F5] bg-slate-900/90 dark:bg-[#1D222B]"
                              : "bg-slate-900/60 dark:bg-[#181C23]"
                          }`}
                        >
                          <div class={`w-6 h-6 rounded-lg ${brand.logoBg} text-white font-medium text-[10px] flex items-center justify-center shrink-0 shadow-2xs`}>
                            {brand.initial}
                          </div>

                          <div class="min-w-0 flex-1">
                            <div class="text-xs font-medium truncate leading-tight dark:text-[#F4F7FB]">
                              {brand.name}
                            </div>
                            <div class="text-[9px] opacity-75 truncate dark:text-[#AAB4C2]">
                              {brand.speed}
                            </div>
                          </div>
                        </button>
                      )}
                    </For>
                  </div>

                  {/* Confused buyer avatar */}
                  <div class="relative flex flex-col items-center">
                    <div class="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-slate-800 via-slate-700 to-slate-800 dark:from-[#1D222B] dark:via-[#181C23] dark:to-[#1D222B] border-2 border-slate-600 dark:border-[#2A303A] flex items-center justify-center shadow-xl overflow-hidden">
                      <div class="text-3xl sm:text-4xl select-none">
                        🤔
                      </div>
                    </div>

                    <div class="mt-2.5 bg-rose-500/20 dark:bg-[#181C23] border border-rose-500/40 dark:border-[#F87171]/40 text-rose-300 dark:text-[#F87171] text-xs font-medium px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5">
                      <AlertTriangle class="w-3.5 h-3.5 text-rose-400 dark:text-[#F87171] shrink-0" />
                      <span>Which host won't double my renewal price?</span>
                    </div>
                  </div>

                  {/* Selected provider warning */}
                  <Show when={selectedBrandDetails()}>
                    {(brand) => (
                      <div class="mt-2.5 p-2 bg-slate-900/95 dark:bg-[#181C23] border border-amber-500/40 dark:border-[#F5B14C]/40 rounded-lg text-[11px] text-amber-300 dark:text-[#F5B14C] flex items-center gap-2 max-w-sm text-left">
                        <Flame class="w-4 h-4 text-amber-400 dark:text-[#F5B14C] shrink-0" />
                        <span>
                          <strong class="font-medium">{brand().name}:</strong>{" "}
                          {brand().trap}
                        </span>
                      </div>
                    )}
                  </Show>
                </div>
              </Show>

              {/* Phase 1: AI processing */}
              <Show when={videoPhase() === 1}>
                <div class="relative my-auto flex flex-col items-center justify-center text-center py-4 space-y-4">
                  <div class="relative">
                    <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-purple-500/30">
                      <Cpu class="w-8 h-8 sm:w-10 sm:h-10 animate-pulse" />
                    </div>

                    <span class="absolute -top-1 -right-1 flex h-4 w-4">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span class="relative inline-flex rounded-full h-4 w-4 bg-emerald-500" />
                    </span>
                  </div>

                  <div class="space-y-1 max-w-md">
                    <h4 class="text-base sm:text-lg font-medium text-white dark:text-[#F4F7FB]">
                      AI Filtering 320+ Plans in Real-Time
                    </h4>
                    <p class="text-xs text-slate-400 dark:text-[#AAB4C2] leading-relaxed">
                      Checking NVMe server speeds, TTFB benchmarks, hidden renewal clauses, and real user uptime.
                    </p>
                  </div>

                  <div class="w-full max-w-xs space-y-2">
                    <div class="flex justify-between gap-2 text-[11px] font-medium text-slate-300 dark:text-[#C7CDD6]">
                      <span class="flex items-center gap-1 text-blue-400 dark:text-[#3979F5]">
                        <Sparkles class="w-3 h-3 shrink-0" />
                        Simulating 50K visitor concurrency...
                      </span>
                      <span class="text-emerald-400 dark:text-[#34D399] font-medium shrink-0">
                        94%
                      </span>
                    </div>

                    <div class="w-full bg-slate-800 dark:bg-[#181C23] rounded-full h-2 overflow-hidden">
                      <div class="bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 h-full w-[94%] rounded-full animate-pulse" />
                    </div>
                  </div>
                </div>
              </Show>

              {/* Phase 2: Recommended match */}
              <Show when={videoPhase() === 2}>
                <div class="relative my-auto flex flex-col justify-center py-1 space-y-3">
                  {/* Recommendation card */}
                  <div class="bg-gradient-to-r from-blue-950/80 via-[#0B1A30] to-indigo-950/80 dark:bg-gradient-to-r dark:from-[#181C23] dark:to-[#1D222B] border border-blue-500/40 dark:border-[#3979F5]/40 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-xl bg-blue-600 dark:bg-[#3979F5] text-white flex items-center justify-center shadow-md shadow-blue-500/40 shrink-0">
                        <ShieldCheck class="w-6 h-6" />
                      </div>

                      <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="text-xs font-medium text-white dark:text-[#F4F7FB]">
                            Top Recommended Plan
                          </span>
                          <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/20 dark:bg-[#181C23] text-emerald-400 dark:text-[#34D399] border border-emerald-500/30 dark:border-[#34D399]/30 whitespace-nowrap">
                            9.8 / 10 Match
                          </span>
                        </div>

                        <div class="text-[11px] text-slate-300 dark:text-[#AAB4C2] mt-0.5">
                          Shared Cloud NVMe • Locked-in Renewal Rate
                        </div>
                      </div>
                    </div>

                    <div class="text-left sm:text-right shrink-0">
                      <div class="text-sm sm:text-base font-medium text-emerald-400 dark:text-[#34D399]">
                        {formatPrice(35)}/yr
                      </div>
                      <div class="text-[10px] text-slate-400 dark:text-[#7D8796]">
                        Saves <span class="font-medium">{formatPrice(95)}</span> vs rivals
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div class="p-2 rounded-lg bg-slate-900/90 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                      <div class="text-slate-400 dark:text-[#7D8796] text-[10px]">
                        Speed Score
                      </div>
                      <div class="font-medium text-blue-400 dark:text-[#3979F5] mt-0.5">
                        99.4% (310ms)
                      </div>
                    </div>

                    <div class="p-2 rounded-lg bg-slate-900/90 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                      <div class="text-slate-400 dark:text-[#7D8796] text-[10px]">
                        Uptime SLA
                      </div>
                      <div class="font-medium text-emerald-400 dark:text-[#34D399] mt-0.5">
                        99.98% Real
                      </div>
                    </div>

                    <div class="p-2 rounded-lg bg-slate-900/90 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                      <div class="text-slate-400 dark:text-[#7D8796] text-[10px]">
                        Hidden Fees
                      </div>
                      <div class="font-medium text-slate-200 dark:text-[#F4F7FB] mt-0.5">
                        Zero ($0.00)
                      </div>
                    </div>
                  </div>

                  {/* Report action */}
                  <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span class="text-xs text-slate-300 dark:text-[#AAB4C2] font-medium flex items-center gap-1.5">
                      <CheckCircle2 class="w-4 h-4 text-emerald-400 dark:text-[#34D399] shrink-0" />
                      Full 48-Host Benchmark Ready
                    </span>

                    <button
                      type="button"
                      onClick={props.onOpenReport}
                      class="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 shadow-sm transition-all hover:scale-105"
                    >
                      <span>View Full Report</span>
                      <ArrowRight class="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </Show>

              {/* Video timeline */}
              <div class="pt-2 border-t border-slate-800/80 dark:border-[#2A303A]">
                <div class="grid grid-cols-3 gap-2 mb-1.5">
                  <For each={phases}>
                    {(phase) => (
                      <button
                        type="button"
                        onClick={() => {
                          setVideoPhase(phase.step);
                          setIsPlaying(false);
                        }}
                        class={`text-left text-[10px] font-medium transition-colors flex items-center gap-1.5 min-w-0 ${
                          videoPhase() === phase.step
                            ? "text-blue-400 dark:text-[#3979F5]"
                            : "text-slate-500 dark:text-[#7D8796] hover:text-slate-300 dark:hover:text-[#C7CDD6]"
                        }`}
                      >
                        <span
                          class={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            videoPhase() === phase.step
                              ? "bg-blue-400 dark:bg-[#3979F5] animate-ping"
                              : "bg-slate-700 dark:bg-[#2A303A]"
                          }`}
                        />
                        <span class="truncate">{phase.label}</span>
                      </button>
                    )}
                  </For>
                </div>

                <div class="w-full bg-slate-800 dark:bg-[#181C23] rounded-full h-1 overflow-hidden">
                  <div
                    class="bg-blue-500 dark:bg-[#3979F5] h-full rounded-full transition-all duration-400"
                    style={{
                      width:
                        videoPhase() === 0
                          ? "33%"
                          : videoPhase() === 1
                            ? "66%"
                            : "100%",
                    }}
                  />
                </div>
              </div>
            </div>
          </Show>
        </div>

        {/* Laptop stand */}
        <div class="w-24 sm:w-32 h-1 bg-slate-700/80 dark:bg-[#2A303A] rounded-b-md mx-auto -mt-0.5" />
      </div>
    </div>
  );
};
