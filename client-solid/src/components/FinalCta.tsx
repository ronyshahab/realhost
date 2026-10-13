import type { Component } from "solid-js";
import {
  Bot,
  ArrowRight,
  Check,
  Sparkles,
  SlidersHorizontal,
  ShieldCheck,
  Zap,
  Lock,
} from "lucide-solid";

interface FinalCtaProps {
  onStartAnalysis: () => void;
  onOpenCompare: () => void;
}

export const FinalCta: Component<FinalCtaProps> = (props) => {
  return (
    <section
      id="final-cta-section"
      class="relative overflow-hidden bg-white py-8 transition-colors dark:bg-[#0F1115] sm:py-10 md:py-12"
    >
      <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="final-cta-card"
          class="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-[#0A1227] p-5 text-white shadow-2xl shadow-blue-950/30 dark:border-[#2A303A] dark:bg-[#181C23] dark:shadow-none sm:p-7 lg:p-9"
        >
          {/* Background Glow Effects */}
          <div class="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br from-blue-600/40 via-indigo-600/30 to-purple-600/40 blur-3xl dark:from-[#3979F5]/20 dark:via-[#3979F5]/10 dark:to-purple-600/10" />

          <div class="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 animate-pulse rounded-full bg-gradient-to-tr from-cyan-500/30 via-blue-600/30 to-emerald-500/20 blur-3xl dark:from-cyan-500/10 dark:via-[#3979F5]/10 dark:to-emerald-500/10" />

          {/* Background Grid */}
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] opacity-15 [background-size:24px_24px]" />

          {/* Status Badges */}
          <div class="relative z-10 mb-4 flex flex-wrap items-center gap-3">
            <div class="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 text-xs font-medium text-blue-300 shadow-inner backdrop-blur-md dark:border-[#2A303A] dark:bg-[#1D222B] dark:text-[#3979F5]">
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75 dark:bg-[#3979F5]" />
                <span class="relative inline-flex h-2 w-2 rounded-full bg-cyan-400 dark:bg-[#3979F5]" />
              </span>

              <span>
                <span class="font-['Inter',sans-serif] font-medium">100%</span>{" "}
                Unbiased AI Engine
              </span>
            </div>

            <div class="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 dark:border-[#34D399]/30 dark:bg-[#1D222B] dark:text-[#34D399] sm:inline-flex">
              <Zap class="h-3.5 w-3.5 text-emerald-400 dark:text-[#34D399]" />
              <span>Real Benchmark Audits</span>
            </div>
          </div>

          <div class="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: Mascot and Headline */}
            <div class="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left lg:col-span-7">
              {/* Bot Mascot */}
              <div class="group relative shrink-0 transition-transform duration-300 hover:rotate-2 hover:scale-105">
                <div class="h-20 w-20 rounded-2xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 p-0.5 shadow-xl shadow-blue-500/25">
                  <div class="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[14px] bg-[#050C1F] text-blue-400 dark:bg-[#12151B]">
                    <Bot class="h-10 w-10 animate-bounce text-cyan-400 drop-shadow-[0_0_8px_rgba(57,121,245,0.5)] dark:text-[#3979F5]" />

                    <Sparkles class="absolute right-2 top-2 h-3.5 w-3.5 animate-pulse text-amber-300" />
                  </div>
                </div>

                {/* Live Badge */}
                <div class="absolute -bottom-2 -right-2 rounded-full border border-emerald-300/40 bg-gradient-to-r from-emerald-500 to-teal-500 px-2 py-0.5 text-[10px] font-medium text-slate-950 shadow-lg">
                  LIVE
                </div>
              </div>

              {/* Headline and Description */}
              <div class="space-y-3">
                <h2 class="text-2xl font-medium leading-tight tracking-tight text-white dark:text-[#F4F7FB] sm:text-3xl lg:text-4xl">
                  Stop Guessing.{" "}
                  <br class="hidden sm:inline" />
                  <span class="bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent dark:from-[#F4F7FB] dark:via-blue-200 dark:to-cyan-200">
                    Let AI Find the Right Hosting for You.
                  </span>
                </h2>

                <p class="max-w-xl text-sm font-normal leading-relaxed text-slate-300 dark:text-[#C7CDD6] sm:text-base">
                  Receive an unbiased, data-backed recommendation calibrated to
                  your actual traffic, CMS stack, and true renewal costs — in
                  under{" "}
                  <span class="font-['Inter',sans-serif] font-medium">30</span>{" "}
                  seconds.
                </p>

                {/* Trust Pills */}
                <div class="flex flex-wrap items-center justify-center gap-3 pt-1 sm:justify-start">
                  <div class="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800/60 px-2.5 py-1 text-xs text-slate-300 dark:border-[#2A303A] dark:bg-[#1D222B] dark:text-[#AAB4C2]">
                    <ShieldCheck class="h-3.5 w-3.5 text-emerald-400 dark:text-[#34D399]" />

                    <span>
                      <span class="font-['Inter',sans-serif] font-medium">
                        0%
                      </span>{" "}
                      Affiliate Bias
                    </span>
                  </div>

                  <div class="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800/60 px-2.5 py-1 text-xs text-slate-300 dark:border-[#2A303A] dark:bg-[#1D222B] dark:text-[#AAB4C2]">
                    <Lock class="h-3.5 w-3.5 text-cyan-400 dark:text-[#3979F5]" />
                    <span>No Credit Card Required</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Action Buttons and Trust Indicators */}
            <div class="flex flex-col items-center justify-center space-y-4 lg:col-span-5 lg:items-end">
              <div class="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
                <button
                  id="final-primary-cta"
                  type="button"
                  onClick={props.onStartAnalysis}
                  class="group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-300 via-white to-blue-200 px-7 py-4 text-sm font-medium text-slate-950 shadow-xl shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:from-white hover:to-cyan-200 hover:shadow-cyan-500/30 active:scale-[0.98] sm:text-base"
                >
                  <span class="relative z-10">Start Free AI Analysis</span>

                  <ArrowRight class="relative z-10 h-4 w-4 text-slate-950 transition-transform group-hover:translate-x-1" />

                  {/* Hover Sweep */}
                  <div class="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </button>

                <button
                  id="final-secondary-cta"
                  type="button"
                  onClick={props.onOpenCompare}
                  class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-400/40 bg-slate-900/90 px-5 py-4 text-sm font-medium text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:border-cyan-400/60 hover:bg-slate-800 hover:text-cyan-200 active:scale-[0.98] dark:border-[#2A303A] dark:bg-[#1D222B] dark:hover:border-[#3979F5] dark:hover:bg-[#181C23] dark:hover:text-white sm:text-base"
                >
                  <SlidersHorizontal class="h-4 w-4 text-blue-400 dark:text-[#3979F5]" />

                  <span>
                    Compare{" "}
                    <span class="font-['Inter',sans-serif] font-medium">
                      48
                    </span>
                    + Providers
                  </span>
                </button>
              </div>

              {/* Trust Checkmarks */}
              <div class="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-medium text-slate-300 dark:text-[#AAB4C2]">
                <div class="flex items-center gap-1.5">
                  <Check class="h-3.5 w-3.5 text-emerald-400 dark:text-[#34D399]" />
                  <span>No Registration</span>
                </div>

                <div class="flex items-center gap-1.5">
                  <Check class="h-3.5 w-3.5 text-emerald-400 dark:text-[#34D399]" />

                  <span>
                    <span class="font-['Inter',sans-serif] font-medium">
                      100%
                    </span>{" "}
                    Free Forever
                  </span>
                </div>

                <div class="flex items-center gap-1.5">
                  <Check class="h-3.5 w-3.5 text-emerald-400 dark:text-[#34D399]" />
                  <span>Instant Results</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};