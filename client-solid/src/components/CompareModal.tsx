import { createSignal, For, Show } from "solid-js";
import type { Component } from "solid-js";
import {
  X,
  SlidersHorizontal,
  Zap,
  ArrowRight,
} from "lucide-solid";

import { TOP_PROVIDERS } from "../data/mockData";
import { useCurrency } from "../context/CurrencyContext";

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProvider: (providerName: string) => void;
}

const TIERS = ["All", "Starter", "Pro", "Business", "Cloud"];

export const CompareModal: Component<CompareModalProps> = (props) => {
  const { formatPrice } = useCurrency();
  const [filterTier, setFilterTier] = createSignal<string>("All");

  const filtered = () =>
    filterTier() === "All"
      ? TOP_PROVIDERS
      : TOP_PROVIDERS.filter((provider) => provider.tier === filterTier());

  const handleSelectProvider = (providerName: string) => {
    props.onSelectProvider(providerName);
    props.onClose();
  };

  return (
    <Show when={props.isOpen}>
      <div
        id="compare-modal-overlay"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
        onClick={props.onClose}
      >
        <div
          id="compare-modal-box"
          class="relative w-full max-w-5xl bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-5 sm:p-8 text-slate-900 dark:text-[#F4F7FB] my-6 max-h-[90vh] overflow-y-auto"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Top bar */}
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-[#2A303A] pb-4 mb-6">
            <div>
              <div class="flex items-center gap-2">
                <SlidersHorizontal class="w-5 h-5 text-blue-600 dark:text-[#3979F5]" />

                <h2 class="text-lg sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB]">
                  Compare Top Web Hosting Providers
                </h2>
              </div>

              <p class="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-0.5">
                Verified technical benchmarks, true renewal costs, and AI match
                compatibility.
              </p>
            </div>

            <div class="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Filter pills */}
              <div class="flex items-center gap-1 bg-slate-100 dark:bg-[#1D222B] p-1 rounded-xl text-xs font-medium">
                <For each={TIERS}>
                  {(tier) => (
                    <button
                      onClick={() => setFilterTier(tier)}
                      class={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        filterTier() === tier
                          ? "bg-blue-600 dark:bg-[#3979F5] text-white font-medium"
                          : "text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB]"
                      }`}
                    >
                      {tier}
                    </button>
                  )}
                </For>
              </div>

              <button
                onClick={props.onClose}
                class="p-2 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] rounded-lg hover:bg-slate-100 dark:hover:bg-[#1D222B] cursor-pointer"
                aria-label="Close comparison"
              >
                <X class="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Comparison table */}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse min-w-[700px]">
              <thead>
                <tr class="border-b border-slate-200 dark:border-[#2A303A] text-slate-400 dark:text-[#7D8796] uppercase text-[10px] tracking-wider font-medium">
                  <th class="py-3 px-3">Provider &amp; Plan</th>
                  <th class="py-3 px-3">AI Match</th>
                  <th class="py-3 px-3">Yearly Cost</th>
                  <th class="py-3 px-3">Renewal Price</th>
                  <th class="py-3 px-3">Speed Score</th>
                  <th class="py-3 px-3">Storage &amp; Tech</th>
                  <th class="py-3 px-3">Action</th>
                </tr>
              </thead>

              <tbody class="divide-y divide-slate-100 dark:divide-[#2A303A]">
                <For each={filtered()}>
                  {(host) => (
                    <tr class="hover:bg-slate-50 dark:hover:bg-[#1D222B] transition-colors">
                      {/* Provider name */}
                      <td class="py-4 px-3">
                        <div class="font-medium text-sm text-slate-900 dark:text-[#F4F7FB]">
                          {host.name}
                        </div>

                        <div class="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                          {host.recommendedPlan}
                        </div>

                        <span class="inline-block mt-1 text-[9px] font-medium px-2 py-0.5 rounded bg-blue-50 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] border border-transparent dark:border-[#2A303A]">
                          {host.tier} Tier
                        </span>
                      </td>

                      {/* AI match */}
                      <td class="py-4 px-3">
                        <div class="font-medium text-sm text-emerald-600 dark:text-[#34D399] font-['Inter',sans-serif]">
                          {host.matchScore}%
                        </div>

                        <span class="text-[10px] text-slate-500 dark:text-[#7D8796] font-normal">
                          <span class="font-['Inter',sans-serif] font-medium">
                            {host.uptime}
                          </span>{" "}
                          uptime
                        </span>
                      </td>

                      {/* Yearly cost */}
                      <td class="py-4 px-3">
                        <div class="font-medium text-sm text-slate-900 dark:text-[#F4F7FB] font-['Inter',sans-serif]">
                          {formatPrice(host.basePriceUSD)}/yr
                        </div>

                        <Show when={host.discountPercentage > 0}>
                          <span class="text-[10px] text-emerald-600 dark:text-[#34D399] font-medium">
                            <span class="font-['Inter',sans-serif] font-medium">
                              {host.discountPercentage}%
                            </span>{" "}
                            Off Intro
                          </span>
                        </Show>
                      </td>

                      {/* Renewal price */}
                      <td class="py-4 px-3">
                        <div class="font-medium text-xs text-slate-700 dark:text-[#C7CDD6] font-['Inter',sans-serif]">
                          {formatPrice(host.renewalPriceUSD)}/yr
                        </div>

                        <span class="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">
                          Verified Renewal
                        </span>
                      </td>

                      {/* Speed score */}
                      <td class="py-4 px-3">
                        <div class="flex items-center gap-1 font-medium text-blue-600 dark:text-[#3979F5] font-['Inter',sans-serif]">
                          <Zap class="w-3.5 h-3.5" />
                          <span>{host.speedScore}%</span>
                        </div>

                        <span class="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">
                          TTFB Benchmark
                        </span>
                      </td>

                      {/* Storage and technology */}
                      <td class="py-4 px-3">
                        <div class="font-medium text-slate-800 dark:text-[#C7CDD6]">
                          <For each={host.storage.split(/(\d+[\w%$./-]*)/g)}>
                            {(part) =>
                              /\d/.test(part) ? (
                                <span class="font-['Inter',sans-serif] font-medium">
                                  {part}
                                </span>
                              ) : (
                                <span>{part}</span>
                              )
                            }
                          </For>
                        </div>

                        <div class="text-[10px] text-slate-500 dark:text-[#7D8796] font-normal">
                          {host.support}
                        </div>
                      </td>

                      {/* Action */}
                      <td class="py-4 px-3">
                        <button
                          onClick={() => handleSelectProvider(host.name)}
                          class="px-3 py-1.5 bg-blue-600 dark:bg-[#3979F5] hover:bg-blue-700 text-white font-medium rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>Analyze</span>
                          <ArrowRight class="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>

          {/* Bottom helper */}
          <div class="mt-6 pt-4 border-t border-slate-200 dark:border-[#2A303A] flex items-center justify-between text-xs text-slate-500 dark:text-[#7D8796] font-normal">
            <span>
              Prices verified daily across{" "}
              <span class="font-['Inter',sans-serif] font-medium">48</span>+
              hosting providers.
            </span>

            <button
              onClick={props.onClose}
              class="font-medium text-blue-600 dark:text-[#3979F5] hover:underline cursor-pointer"
            >
              Close Comparison
            </button>
          </div>
        </div>
      </div>
    </Show>
  );
};