
import { For, type Component, type JSX } from "solid-js";
import { Dynamic } from "solid-js/web";
import {
  Layout,
  Users,
  Cpu,
  HardDrive,
  Zap,
  Coins,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Wrench,
  ArrowRight,
} from "lucide-solid";

import { AI_CRITERIA_LIST } from "../data/mockData";
// import "./AiInputSection.css";

interface AiInputSectionProps {
  onStartAnalysis: () => void;
}

type IconComponent = Component<
  JSX.SvgSVGAttributes<SVGSVGElement>
>;

const ICONS_MAP: Record<string, IconComponent> = {
  Layout,
  Users,
  Cpu,
  HardDrive,
  Zap,
  Coins,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Wrench,
};

export const AiInputSection: Component<AiInputSectionProps> = (
  props
) => {
  return (
    <section
      id="ai-inputs-section"
      class="py-8 sm:py-10 md:py-12 bg-slate-50/60 dark:bg-[#0F1115] border-b border-slate-200/80 dark:border-[#2A303A] relative overflow-hidden"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Ambient background light */}
        <div
          class="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-teal-500/10 blur-3xl pointer-events-none -z-10"
          aria-hidden="true"
        />

        {/* Section header */}
        <div class="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <div class="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/90 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium tracking-wider uppercase mb-1.5 shadow-xs">
            <span>Multi-Factor AI Evaluation Matrix</span>
          </div>

          <h2 class="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight leading-tight">
            Your Recommendation Starts With Understanding Your Website.
          </h2>
        </div>

        {/* Criteria cards */}
        <div class="criteria-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 md:gap-4.5">
          <For each={AI_CRITERIA_LIST}>
            {(item, index) => {
              const Icon = ICONS_MAP[item.iconName] ?? Layout;

              return (
                <div
                  id={`criteria-card-${item.id}`}
                  class="criteria-card group relative bg-white dark:bg-[#181C23] dark:hover:bg-[#1D222B] rounded-2xl p-3.5 sm:p-4.5 border border-slate-200/80 dark:border-[#2A303A] hover:border-blue-500/50 dark:hover:border-[#3979F5] shadow-2xs hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between cursor-pointer select-none overflow-hidden"
                  style={{
                    "--card-index": index(),
                  }}
                  onClick={props.onStartAnalysis}
                >
                  {/* Glowing top edge */}
                  <div class="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Icon */}
                    <div class="flex items-center justify-between mb-2 sm:mb-2.5">
                      <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-50/90 dark:bg-[#1D222B] border border-blue-100/90 dark:border-[#2A303A] flex items-center justify-center text-blue-600 dark:text-[#3979F5] group-hover:bg-blue-600 dark:group-hover:bg-[#3979F5] group-hover:text-white group-hover:border-blue-600 dark:group-hover:border-[#3979F5] transition-all duration-200 shadow-2xs shrink-0">
                        <Dynamic
                          component={Icon}
                          class="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Title and description */}
                    <h3 class="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-[#F4F7FB] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p class="mt-1.5 text-xs text-slate-600 dark:text-[#C7CDD6] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            }}
          </For>
        </div>

        {/* Bottom action bar */}
        <div class="analysis-action mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-200/80 dark:border-[#2A303A] flex items-center justify-center">
          <button
            type="button"
            onClick={props.onStartAnalysis}
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 dark:bg-[#3979F5] dark:hover:bg-blue-600 rounded-xl shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
          >
            <span>Start Tailored Analysis</span>

            <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
