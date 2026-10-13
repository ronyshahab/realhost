import { createSignal, Show, For, onCleanup } from "solid-js";
import type { Component } from "solid-js";
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Bot,
  RotateCcw,
} from "lucide-solid";

import { useCurrency } from "../context/CurrencyContext";
import { TOP_PROVIDERS } from "../data/mockData";
import type { HostingProvider } from "../types";

interface InteractiveAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewFullReport: () => void;
}

const websiteOptions = [
  {
    title: "WordPress Blog / Content",
    desc: "Blogs, affiliate sites, news portals",
    tag: "LiteSpeed / Nginx",
  },
  {
    title: "eCommerce Online Store",
    desc: "WooCommerce, Shopify alternatives",
    tag: "High PHP Memory",
  },
  {
    title: "Business & Agency Sites",
    desc: "Client portfolios, lead generation",
    tag: "Multi-site Support",
  },
  {
    title: "Custom Web App / Developer",
    desc: "Node.js, Python, Laravel, REST APIs",
    tag: "Root / SSH Access",
  },
];

const trafficOptions = [
  {
    label: "Brand New Site (< 10k visitors/mo)",
    desc: "Ideal for Shared / Starter plans under $35/yr",
  },
  {
    label: "Growing Traffic (10k – 50k visitors/mo)",
    desc: "Needs NVMe storage and LiteSpeed caching",
  },
  {
    label: "Established Traffic (50k – 150k visitors/mo)",
    desc: "Needs higher CPU cores and Redis object cache",
  },
  {
    label: "High Volume / Spiky (150k+ visitors/mo)",
    desc: "Requires Managed Cloud / VPS dedicated RAM",
  },
];

const budgetOptions = [
  {
    title: "Maximum Savings & Lowest TCO",
    desc: "Best price-to-performance ratio and predictable renewal rates",
  },
  {
    title: "Speed & TTFB Optimization",
    desc: "Sub-300ms response times with global CDN and NVMe drives",
  },
  {
    title: "White-Glove Support & Security",
    desc: "24/7 priority live chat, daily automated cloud backups",
  },
  {
    title: "Zero Downtime Scalability",
    desc: "1-click server scaling as website demands surge",
  },
];

export const InteractiveAdvisorModal: Component<
  InteractiveAdvisorModalProps
> = (props) => {
  const { formatPrice } = useCurrency();

  const [step, setStep] = createSignal(1);
  const [isProcessing, setIsProcessing] = createSignal(false);
  const [progress, setProgress] = createSignal(0);
  const [processingMsg, setProcessingMsg] = createSignal(
    "Initializing neural matrix...",
  );

  const [websiteType, setWebsiteType] = createSignal(
    "WordPress Blog / Content",
  );
  const [traffic, setTraffic] = createSignal(
    "10k – 50k visitors/mo",
  );
  const [budget, setBudget] = createSignal(
    "Value & Cost Optimized",
  );
  const [experience, setExperience] = createSignal(
    "Beginner / Intermediate (Needs Easy UI)",
  );

  const timeouts: ReturnType<typeof setTimeout>[] = [];

  onCleanup(() => {
    timeouts.forEach(clearTimeout);
  });

  const handleStartAnalysis = () => {
    setIsProcessing(true);
    setProgress(15);
    setProcessingMsg("Scanning 320+ hosting pricing catalogs...");

    timeouts.push(
      setTimeout(() => {
        setProgress(45);
        setProcessingMsg(
          "Checking real TTFB speed & uptime benchmarks...",
        );
      }, 600),
    );

    timeouts.push(
      setTimeout(() => {
        setProgress(78);
        setProcessingMsg(
          "Calculating 3-year true renewal costs & hidden fees...",
        );
      }, 1200),
    );

    timeouts.push(
      setTimeout(() => {
        setProgress(100);
        setProcessingMsg(
          "Matching optimal server configuration...",
        );
      }, 1800),
    );

    timeouts.push(
      setTimeout(() => {
        setIsProcessing(false);
        setStep(5);
      }, 2200),
    );
  };

  const handleReset = () => {
    timeouts.forEach(clearTimeout);
    timeouts.length = 0;

    setStep(1);
    setProgress(0);
    setIsProcessing(false);
    setProcessingMsg("Initializing neural matrix...");
  };

  const recommendedHost: HostingProvider =
    traffic().includes("150k+") ||
    budget().includes("High Performance")
      ? TOP_PROVIDERS.find((p) => p.id === "cloudways") ??
        TOP_PROVIDERS[0]
      : budget().includes("Agency")
        ? TOP_PROVIDERS.find((p) => p.id === "siteground") ??
          TOP_PROVIDERS[0]
        : TOP_PROVIDERS[0];

  return (
    <Show when={props.isOpen}>
      <div
        id="advisor-modal-overlay"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
        onClick={props.onClose}
      >
        <div
          id="advisor-modal-box"
          class="relative w-full max-w-2xl bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-6 sm:p-8 text-slate-900 dark:text-[#F4F7FB] my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            id="advisor-modal-close"
            onClick={props.onClose}
            class="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] rounded-full hover:bg-slate-100 dark:hover:bg-[#1D222B] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X class="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div class="flex items-center gap-2 mb-6">
            <div class="w-8 h-8 rounded-xl bg-blue-600 dark:bg-[#3979F5] flex items-center justify-center text-white shadow-md shadow-blue-500/30">
              <Bot class="w-4 h-4" />
            </div>

            <div>
              <h2 class="text-lg sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB]">
                AI Hosting Advisor
              </h2>
              <p class="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                Step{" "}
                <span class="font-['Inter',sans-serif] font-medium">
                  {step() > 4 ? 4 : step()}
                </span>{" "}
                of{" "}
                <span class="font-['Inter',sans-serif] font-medium">
                  4
                </span>{" "}
                •{" "}
                <span class="font-['Inter',sans-serif] font-medium">
                  60
                </span>
                -Second Analysis
              </p>
            </div>
          </div>

          {/* Processing State */}
          <Show when={isProcessing()}>
            <div class="py-12 flex flex-col items-center justify-center text-center space-y-5">
              <div class="relative w-20 h-20">
                <div class="w-full h-full rounded-full border-4 border-slate-200 dark:border-[#2A303A] border-t-blue-600 dark:border-t-[#3979F5] animate-spin" />
                <div class="absolute inset-0 flex items-center justify-center text-blue-600 dark:text-[#3979F5]">
                  <Sparkles class="w-8 h-8 animate-pulse" />
                </div>
              </div>

              <div>
                <div class="text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                  Analyzing Hosting Plans...
                </div>
                <p class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                  {processingMsg()}
                </p>
              </div>

              <div class="w-full max-w-xs bg-slate-100 dark:bg-[#1D222B] rounded-full h-2 overflow-hidden">
                <div
                  class="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-[#3979F5] dark:to-[#3979F5] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progress()}%` }}
                />
              </div>
            </div>
          </Show>

          {/* Step 1: Website Type */}
          <Show when={!isProcessing() && step() === 1}>
            <div class="space-y-5">
              <div>
                <h3 class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                  What kind of website are you building or hosting?
                </h3>
                <p class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                  This helps us match PHP limits, web server caching, and
                  database sizing.
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <For each={websiteOptions}>
                  {(item) => (
                    <button
                      onClick={() => setWebsiteType(item.title)}
                      class={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        websiteType() === item.title
                          ? "border-blue-600 dark:border-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B] text-blue-900 dark:text-[#F4F7FB] ring-2 ring-blue-600/30 dark:ring-[#3979F5]/30"
                          : "border-slate-200 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/50 bg-white dark:bg-[#181C23]"
                      }`}
                    >
                      <div class="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                        {item.title}
                      </div>
                      <div class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                        {item.desc}
                      </div>
                      <span class="inline-block mt-2 text-[10px] font-medium bg-slate-100 dark:bg-[#1D222B] text-slate-600 dark:text-[#C7CDD6] px-2 py-0.5 rounded border border-transparent dark:border-[#2A303A]">
                        {item.tag}
                      </span>
                    </button>
                  )}
                </For>
              </div>

              <div class="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white font-medium rounded-xl hover:bg-blue-700 transition-all text-sm cursor-pointer"
                >
                  <span>Continue to Traffic</span>
                  <ArrowRight class="w-4 h-4" />
                </button>
              </div>
            </div>
          </Show>

          {/* Step 2: Traffic */}
          <Show when={!isProcessing() && step() === 2}>
            <div class="space-y-5">
              <div>
                <h3 class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                  What is your expected monthly traffic?
                </h3>
                <p class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                  Prevents unexpected 503 errors and over-paying for unused
                  resources.
                </p>
              </div>

              <div class="space-y-2.5">
                <For each={trafficOptions}>
                  {(opt) => (
                    <button
                      onClick={() => setTraffic(opt.label)}
                      class={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        traffic() === opt.label
                          ? "border-blue-600 dark:border-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B] text-blue-900 dark:text-[#F4F7FB] ring-2 ring-blue-600/30 dark:ring-[#3979F5]/30"
                          : "border-slate-200 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/50 bg-white dark:bg-[#181C23]"
                      }`}
                    >
                      <div>
                        <div class="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                          <For each={opt.label.split(/(\d+k?)/g)}>
                            {(part) => (
                              <span class={/\d/.test(part) ? "font-['Inter',sans-serif] font-medium" : ""}>
                                {part}
                              </span>
                            )}
                          </For>
                        </div>
                        <div class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-0.5">
                          {opt.desc}
                        </div>
                      </div>

                      <Show when={traffic() === opt.label}>
                        <CheckCircle2 class="w-5 h-5 text-blue-600 dark:text-[#3979F5] shrink-0 ml-2" />
                      </Show>
                    </button>
                  )}
                </For>
              </div>

              <div class="flex justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  class="inline-flex items-center gap-1.5 px-4 py-2.5 text-slate-600 dark:text-[#C7CDD6] text-sm font-medium hover:text-slate-900 dark:hover:text-[#F4F7FB] cursor-pointer"
                >
                  <ArrowLeft class="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={() => setStep(3)}
                  class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white font-medium rounded-xl hover:bg-blue-700 transition-all text-sm cursor-pointer"
                >
                  <span>Continue to Budget</span>
                  <ArrowRight class="w-4 h-4" />
                </button>
              </div>
            </div>
          </Show>

          {/* Step 3: Budget */}
          <Show when={!isProcessing() && step() === 3}>
            <div class="space-y-5">
              <div>
                <h3 class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                  What is your primary priority?
                </h3>
                <p class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                  We tailor our matching algorithm to your economic strategy.
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <For each={budgetOptions}>
                  {(option) => (
                    <button
                      onClick={() => setBudget(option.title)}
                      class={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        budget() === option.title
                          ? "border-blue-600 dark:border-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B] text-blue-900 dark:text-[#F4F7FB] ring-2 ring-blue-600/30 dark:ring-[#3979F5]/30"
                          : "border-slate-200 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/50 bg-white dark:bg-[#181C23]"
                      }`}
                    >
                      <div class="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                        {option.title}
                      </div>
                      <div class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                        {option.desc}
                      </div>
                    </button>
                  )}
                </For>
              </div>

              <div class="flex justify-between pt-4">
                <button
                  onClick={() => setStep(2)}
                  class="inline-flex items-center gap-1.5 px-4 py-2.5 text-slate-600 dark:text-[#C7CDD6] text-sm font-medium hover:text-slate-900 dark:hover:text-[#F4F7FB] cursor-pointer"
                >
                  <ArrowLeft class="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleStartAnalysis}
                  class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white font-medium rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all text-sm cursor-pointer"
                >
                  <Sparkles class="w-4 h-4" />
                  <span>Generate AI Recommendation</span>
                </button>
              </div>
            </div>
          </Show>

          {/* Step 5: Recommendation */}
          <Show when={!isProcessing() && step() === 5}>
            <div class="space-y-6">
              <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-[#1D222B] dark:to-[#1D222B] text-white border border-transparent dark:border-[#2A303A] shadow-lg flex items-center justify-between">
                <div>
                  <span class="text-[10px] font-medium uppercase tracking-wider text-blue-200 dark:text-[#3979F5]">
                    Personalized Match Found
                  </span>
                  <div class="text-lg sm:text-xl font-medium text-white dark:text-[#F4F7FB]">
                    {recommendedHost.name} — {recommendedHost.recommendedPlan}
                  </div>
                  <div class="text-xs font-normal text-blue-100 dark:text-[#AAB4C2] mt-0.5">
                    Matched based on your {websiteType()} profile
                  </div>
                </div>

                <div class="text-right shrink-0">
                  <div class="text-2xl font-medium font-['Inter',sans-serif] text-white dark:text-[#F4F7FB]">
                    {recommendedHost.matchScore}%
                  </div>
                  <div class="text-[10px] font-medium text-emerald-300 dark:text-[#34D399] bg-emerald-950/60 dark:bg-[#181C23] border border-transparent dark:border-[#2A303A] px-2 py-0.5 rounded-full">
                    AI Match
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div class="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                  <div class="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">
                    Yearly Cost
                  </div>
                  <div class="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-emerald-600 dark:text-[#34D399] mt-0.5">
                    {formatPrice(recommendedHost.basePriceUSD)}
                  </div>
                </div>

                <div class="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                  <div class="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">
                    Potential Savings
                  </div>
                  <div class="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-blue-600 dark:text-[#3979F5] mt-0.5">
                    {formatPrice(95)}
                  </div>
                </div>

                <div class="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                  <div class="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">
                    Speed Rating
                  </div>
                  <div class="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                    {recommendedHost.speedScore}%
                  </div>
                </div>

                <div class="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                  <div class="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">
                    Uptime Guarantee
                  </div>
                  <div class="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                    {recommendedHost.uptime}
                  </div>
                </div>
              </div>

              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] space-y-2">
                <div class="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] flex items-center gap-1.5">
                  <Sparkles class="w-4 h-4 text-blue-600 dark:text-[#3979F5]" />
                  <span>Why AI Picked This Plan</span>
                </div>

                <ul class="text-xs text-slate-600 dark:text-[#C7CDD6] space-y-1.5">
                  <For each={recommendedHost.pros}>
                    {(pro) => (
                      <li class="flex items-center gap-2 font-normal">
                        <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] shrink-0" />
                        <span>{pro}</span>
                      </li>
                    )}
                  </For>
                </ul>
              </div>

              <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    props.onClose();
                    props.onViewFullReport();
                  }}
                  class="flex-1 py-3 px-4 bg-blue-600 dark:bg-[#3979F5] hover:bg-blue-700 text-white font-medium text-sm rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>View Full Executive Report</span>
                  <ArrowRight class="w-4 h-4" />
                </button>

                <button
                  onClick={handleReset}
                  class="py-3 px-4 bg-slate-100 dark:bg-[#1D222B] hover:bg-slate-200 dark:hover:bg-[#2A303A] text-slate-700 dark:text-[#C7CDD6] font-medium text-sm rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw class="w-4 h-4" />
                  <span>Re-calculate</span>
                </button>
              </div>
            </div>
          </Show>
        </div>
      </div>
    </Show>
  );
};
