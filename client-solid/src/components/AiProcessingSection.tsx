
import { For, createSignal, onMount, onCleanup } from "solid-js";
import type { Component, JSX } from "solid-js";
import {
  CheckCircle2,
  BrainCircuit,
} from "lucide-solid";

// import "./AiProcessingSection.css";

export const AiProcessingSection: Component = () => {
  const [percent, setPercent] = createSignal(92);

  const checks: JSX.Element[] = [
    <>
      Scanning{" "}
      <span class="font-['Inter',sans-serif] font-medium">320</span>
      + Hosting Plans
    </>,
    <>Analyzing Renewal Prices</>,
    <>Checking Uptime &amp; Speed</>,
    <>Evaluating Support Quality</>,
    <>
      Comparing{" "}
      <span class="font-['Inter',sans-serif] font-medium">300</span>
      + Data Points
    </>,
    <>Predicting Future Performance</>,
  ];

  onMount(() => {
    const interval = setInterval(() => {
      setPercent((prev) => (prev >= 98 ? 92 : prev + 1));
    }, 800);

    onCleanup(() => clearInterval(interval));
  });

  const circumference = 251.2;

  return (
    <section
      id="ai-processing-section"
      class="py-6 sm:py-8 md:py-9 bg-[#0F1115] text-[#C7CDD6] relative overflow-hidden"
    >
      {/* Neural background grid */}
      <div
        class="absolute inset-0 bg-[radial-gradient(#2A303A_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main banner */}
        <div
          id="ai-processing-card"
          class="bg-gradient-to-r from-[#181C23] via-[#12151B] to-[#181C23] border border-[#2A303A] rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Ambient lights */}
          <div class="absolute top-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div class="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left: AI visual */}
            <div class="md:col-span-4 lg:col-span-3 flex justify-center">
              <div class="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#181C23] border-2 border-[#3979F5]/40 flex items-center justify-center shadow-xl shadow-blue-500/10 group">
                {/* Orbiting ring */}
                <div class="absolute inset-2 border border-dashed border-[#3979F5]/50 rounded-full animate-radar" />

                {/* Center AI node */}
                <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-[#3979F5] to-blue-600 flex flex-col items-center justify-center text-white shadow-lg shadow-blue-500/30">
                  <BrainCircuit class="w-8 h-8 sm:w-10 sm:h-10 text-white animate-pulse" />
                  <span class="text-xs font-medium tracking-widest mt-1">
                    AI
                  </span>
                </div>
              </div>
            </div>

            {/* Center: checklist */}
            <div class="md:col-span-8 lg:col-span-6 space-y-4">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-ping" />

                <h3 class="text-2xl sm:text-3xl font-medium text-[#F4F7FB] tracking-tight">
                  AI is Analyzing...
                </h3>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-normal">
                <For each={checks}>
                  {(item) => (
                    <div class="flex items-center gap-2 text-[#34D399] bg-[#181C23] p-2.5 rounded-xl border border-[#2A303A] shadow-xs">
                      <CheckCircle2 class="w-4 h-4 shrink-0 text-[#34D399]" />

                      <span class="text-[#C7CDD6] font-normal">
                        {item}
                      </span>
                    </div>
                  )}
                </For>
              </div>
            </div>

            {/* Right: progress gauge */}
            <div class="md:col-span-12 lg:col-span-3 flex flex-col items-center justify-center text-center pt-4 lg:pt-0 lg:border-l lg:border-[#2A303A]">
              <div class="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                <svg
                  class="w-full h-full -rotate-90"
                  viewBox="0 0 100 100"
                  role="img"
                  aria-label={`Analysis progress: ${percent()}%`}
                >
                  {/* Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    class="stroke-[#2A303A]"
                    stroke-width="8"
                    fill="none"
                  />

                  {/* Progress */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    class="progress-ring stroke-[#3979F5] transition-all duration-500"
                    stroke-width="8"
                    stroke-dasharray={String(circumference)}
                    stroke-dashoffset={
                      circumference - (circumference * percent()) / 100
                    }
                    stroke-linecap="round"
                    fill="none"
                  />
                </svg>

                <div class="absolute inset-0 flex flex-col items-center justify-center">
                  <span class="text-2xl sm:text-3xl font-medium text-[#F4F7FB] font-['Inter',sans-serif]">
                    {percent()}%
                  </span>

                  <span class="text-[10px] uppercase font-medium text-[#34D399] tracking-wider">
                    Complete
                  </span>
                </div>
              </div>

              <p class="mt-3 text-xs font-normal text-[#AAB4C2] max-w-[200px] leading-relaxed">
                Almost there! Generating verified recommendations...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
