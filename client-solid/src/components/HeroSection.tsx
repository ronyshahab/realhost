import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Check,
  SlidersHorizontal,
} from "lucide-solid";
import type { Component } from "solid-js";
import { HeroDashboard } from "./HeroDashboard";

interface HeroSectionProps {
  onStartAnalysis: () => void;
  onOpenCompare: () => void;
  onOpenReport: () => void;
}

export const HeroSection: Component<HeroSectionProps> = (props) => {
  return (
    <section
      id="hero-section"
      class="relative overflow-hidden pt-5 sm:pt-7 md:pt-9 pb-8 sm:pb-10 lg:pb-12 bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#0F1115] dark:via-[#0F1115] dark:to-[#0F1115]"
    >
      {/* Background decorative gradient */}
      <div
        class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[420px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/8 to-purple-600/10 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left column: Hero content */}
          <div class="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
            {/* Eyebrow pill */}
            <div>
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/90 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium tracking-wider uppercase shadow-xs">
                <Sparkles class="w-3.5 h-3.5" />
                <span>Next-Gen AI Hosting Engine</span>
              </div>
            </div>

            {/* Main headline */}
            <div class="space-y-2">
              <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-['Manrope',sans-serif] font-medium tracking-tight text-slate-900 dark:text-[#F4F7FB] leading-[1.12]">
                Meet Your Personal{" "}
                <span class="font-medium bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400">
                  AI Hosting
                </span>{" "}
                Expert.
              </h1>

              <p class="text-base sm:text-lg md:text-xl font-medium text-slate-800 dark:text-[#AAB4C2]">
                Find the Perfect Hosting Plan in Just{" "}
                <span class="font-['Inter',sans-serif] font-medium">
                  60
                </span>{" "}
                Seconds.
              </p>
            </div>

            {/* Description */}
            <p class="text-sm sm:text-base font-normal text-slate-600 dark:text-[#C7CDD6] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Whether you're starting your first website or scaling an
              enterprise platform, our AI evaluates performance, traffic, true
              renewal costs, and future growth to pinpoint your ideal host.
            </p>

            {/* Trust badges */}
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 pt-0.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-[#C7CDD6]">
              <div class="flex items-center gap-1.5 text-slate-800 dark:text-[#C7CDD6]">
                <CheckCircle2 class="w-4 h-4 text-blue-600 dark:text-[#3979F5] shrink-0" />
                <span>Zero Jargon</span>
              </div>

              <div class="flex items-center gap-1.5 text-slate-800 dark:text-[#C7CDD6]">
                <CheckCircle2 class="w-4 h-4 text-blue-600 dark:text-[#3979F5] shrink-0" />
                <span>
                  <span class="font-['Inter',sans-serif] font-medium">
                    100%
                  </span>{" "}
                  Unbiased
                </span>
              </div>

              <div class="flex items-center gap-1.5 text-slate-800 dark:text-[#C7CDD6]">
                <CheckCircle2 class="w-4 h-4 text-blue-600 dark:text-[#3979F5] shrink-0" />
                <span>True Cost Forecaster</span>
              </div>
            </div>

            {/* Call-to-action buttons */}
            <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1">
              <button
                id="hero-primary-cta"
                type="button"
                onClick={props.onStartAnalysis}
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 active:bg-blue-800 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
              >
                <span>Start Free AI Analysis</span>
                <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-secondary-cta"
                type="button"
                onClick={props.onOpenCompare}
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-medium text-slate-700 dark:text-[#F4F7FB] hover:text-blue-600 dark:hover:text-[#3979F5] bg-slate-100/90 dark:bg-[#181C23] hover:bg-slate-200/80 dark:hover:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <SlidersHorizontal class="w-4 h-4" />
                <span>
                  Compare{" "}
                  <span class="font-['Inter',sans-serif] font-medium">
                    48+
                  </span>{" "}
                  Hosts
                </span>
              </button>
            </div>

            {/* Bottom checklist */}
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5 pt-0.5 text-xs font-medium text-slate-500 dark:text-[#7D8796]">
              <div class="flex items-center gap-1.5">
                <Check class="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                <span>No Credit Card or Signup</span>
              </div>

              <div class="flex items-center gap-1.5">
                <Check class="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                <span>
                  Instant{" "}
                  <span class="font-['Inter',sans-serif] font-medium">
                    60s
                  </span>{" "}
                  Report
                </span>
              </div>

              <div class="flex items-center gap-1.5">
                <Check class="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                <span>
                  <span class="font-['Inter',sans-serif] font-medium">
                    100%
                  </span>{" "}
                  Free Forever
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Hosting dashboard */}
          <div class="lg:col-span-6 w-full">
            <HeroDashboard
              onStartAnalysis={props.onStartAnalysis}
              onOpenReport={props.onOpenReport}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
