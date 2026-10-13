import { For } from 'solid-js';
import {
  Pencil,
  Rocket,
  Building2,
  Code2,
  Briefcase,
  Star,
  ShieldCheck,
} from 'lucide-solid';

export const TrustBar = () => {
  const categories = [
    {
      label: 'Bloggers',
      icon: Pencil,
      color: 'text-purple-600 dark:text-purple-400',
    },
    {
      label: 'Startups',
      icon: Rocket,
      color: 'text-amber-500 dark:text-amber-400',
    },
    {
      label: 'Agencies',
      icon: Building2,
      color: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Developers',
      icon: Code2,
      color: 'text-purple-600 dark:text-purple-400',
    },
    {
      label: 'Freelancers',
      icon: Briefcase,
      color: 'text-teal-600 dark:text-teal-400',
    },
  ];

  return (
    <section
      id="trust-bar-section"
      class="relative z-10 -mt-4 sm:-mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div
        id="trust-bar-card"
        class="relative bg-white/95 dark:bg-[#181C23] backdrop-blur-md rounded-2xl shadow-lg shadow-slate-900/5 dark:shadow-black/50 border border-slate-200/90 dark:border-[#2A303A] p-3.5 sm:p-4 lg:py-2.5 lg:px-5 transition-all duration-300"
      >
        <div class="flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4 lg:gap-5">
          {/* Left & Center Wrapper */}
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 flex-1">
            {/* Trusted By Label */}
            <div class="flex items-center gap-1.5 mr-1 sm:mr-2">
              <ShieldCheck class="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-[#3979F5] shrink-0" />

              <span class="text-xs sm:text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-[#7D8796] select-none whitespace-nowrap">
                TRUSTED BY
              </span>
            </div>

            {/* Category Pills */}
            <div class="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <For each={categories}>
                {(cat) => (
                  <div class="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-1.5 sm:px-3.5 rounded-xl bg-white dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] text-slate-800 dark:text-[#F4F7FB] text-xs sm:text-sm font-medium shadow-2xs hover:border-slate-300 dark:hover:border-[#3979F5] transition-all cursor-default select-none whitespace-nowrap">
                    <cat.icon
                      class={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${cat.color}`}
                    />
                    <span>{cat.label}</span>
                  </div>
                )}
              </For>
            </div>
          </div>

          {/* Right: Metric & Review Rating */}
          <div class="shrink-0 w-full lg:w-auto flex justify-center">
            <div class="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 sm:gap-3.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl bg-white dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] shadow-2xs">
              {/* Stars & Score */}
              <div class="flex items-center gap-1.5 shrink-0">
                <div class="flex items-center gap-0.5 text-amber-400">
                  <For each={[1, 2, 3, 4, 5]}>
                    {() => (
                      <Star class="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    )}
                  </For>
                </div>

                <span class="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB] font-['Inter',sans-serif] ml-0.5">
                  4.9/5
                </span>
              </div>

              {/* Vertical Divider */}
              <div class="hidden sm:block h-5 w-px bg-slate-200 dark:bg-[#2A303A]" />

              {/* Completed Analysis Metric */}
              <div class="text-center sm:text-left">
                <div class="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB] font-['Inter',sans-serif] leading-tight">
                  250,000+
                </div>

                <div class="text-[10px] sm:text-[11px] font-normal text-slate-500 dark:text-[#7D8796] leading-tight mt-0.5">
                  AI Hosting Analyses Completed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
