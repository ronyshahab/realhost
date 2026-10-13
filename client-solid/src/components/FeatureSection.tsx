import { For } from "solid-js";
import type { Component } from "solid-js";
import { ChevronLeft, ChevronRight } from "lucide-solid";
import { FEATURES_LIST } from "../data/mockData";

interface FeaturesSectionProps {
  onStartAnalysis: () => void;
}

export const FeaturesSection: Component<FeaturesSectionProps> = (props) => {
  let scrollRef: HTMLDivElement | undefined;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef) return;

    const { scrollLeft, clientWidth } = scrollRef;
    const scrollAmount = clientWidth * 0.75;

    scrollRef.scrollTo({
      left:
        direction === "left"
          ? scrollLeft - scrollAmount
          : scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="features"
      class="relative border-b border-slate-100 bg-white py-8 dark:border-[#2A303A] dark:bg-[#0F1115] sm:py-10 md:py-12"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Navigation Controls */}
        <div class="mb-3.5 flex flex-col items-center justify-between gap-4 sm:mb-4 sm:flex-row">
          <div class="text-center sm:text-left">
            <h2 class="text-2xl font-medium tracking-tight text-slate-900 dark:text-[#F4F7FB] sm:text-3xl md:text-4xl">
              What You Get with AI Hosting Advisor
            </h2>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              class="cursor-pointer rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-xs hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#3979F5] dark:border-[#2A303A] dark:bg-[#181C23] dark:text-[#C7CDD6] dark:hover:bg-[#1D222B]"
              aria-label="Previous feature"
            >
              <ChevronLeft class="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              class="cursor-pointer rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-xs hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#3979F5] dark:border-[#2A303A] dark:bg-[#181C23] dark:text-[#C7CDD6] dark:hover:bg-[#1D222B]"
              aria-label="Next feature"
            >
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontally Scrollable Feature Cards */}
        <div
          ref={scrollRef}
          class="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 sm:gap-5"
          style={{
            "scrollbar-width": "none",
            "-ms-overflow-style": "none",
          }}
        >
          <For each={FEATURES_LIST}>
            {(feat) => (
              <div
                id={`feature-card-${feat.id}`}
                class="group relative flex w-[270px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 dark:border-[#2A303A] dark:bg-[#181C23] dark:hover:border-[#3979F5]/50 dark:hover:shadow-none sm:w-[290px] sm:p-5"
              >
                <div>
                  <h3 class="text-base font-medium text-slate-900 transition-colors group-hover:text-blue-600 dark:text-[#F4F7FB] dark:group-hover:text-[#3979F5]">
                    {feat.title}
                  </h3>

                  <p class="mt-1.5 text-xs font-normal leading-relaxed text-slate-600 dark:text-[#C7CDD6] sm:mt-2 sm:text-sm">
                    {feat.description}
                  </p>
                </div>

                <div class="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-[11px] font-medium text-slate-500 dark:border-[#2A303A] dark:text-[#7D8796]">
                  <span>{feat.badge}</span>

                  <span class="font-medium text-blue-600 group-hover:underline dark:text-[#3979F5]">
                    Included Free
                  </span>
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
};