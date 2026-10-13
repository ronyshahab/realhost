
import { Show } from "solid-js";
import {
  X,
  Download,
  Printer,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Server,
} from "lucide-solid";
import { useCurrency } from "../context/CurrencyContext";

interface ReportPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportPreviewModal = (props: ReportPreviewModalProps) => {
  const { formatPrice } = useCurrency();

  const handlePrint = () => {
    window.print();
  };

  return (
    <Show when={props.isOpen}>
      <div
        id="report-modal-overlay"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
        onClick={props.onClose}
      >
        <div
          id="report-modal-box"
          class="relative w-full max-w-3xl bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-6 sm:p-8 text-slate-900 dark:text-[#F4F7FB] my-6 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Top Actions */}
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-[#2A303A] pb-4 mb-6">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-xl bg-blue-600 dark:bg-[#3979F5] flex items-center justify-center text-white font-medium">
                <Sparkles class="w-4 h-4" />
              </div>

              <div>
                <h2 class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                  RealHostingCost AI — Executive Report
                </h2>
                <span class="text-xs text-slate-500 dark:text-[#7D8796] font-normal">
                  Generated: August{" "}
                  <span class="font-['Inter',sans-serif] font-medium">
                    2026
                  </span>{" "}
                  • Verified Benchmark ID #RHC-
                  <span class="font-['Inter',sans-serif] font-medium">
                    9824
                  </span>
                </span>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button
                onClick={handlePrint}
                class="p-2 text-slate-500 hover:text-slate-900 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] hover:bg-slate-100 dark:hover:bg-[#1D222B] rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                title="Print or Save PDF"
              >
                <Printer class="w-4 h-4" />
                <span class="hidden sm:inline">Print / Save PDF</span>
              </button>

              <button
                onClick={props.onClose}
                class="p-2 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] rounded-lg hover:bg-slate-100 dark:hover:bg-[#1D222B] cursor-pointer"
                aria-label="Close report modal"
              >
                <X class="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Report Content Body */}
          <div class="space-y-6 text-slate-800 dark:text-[#C7CDD6]">
            {/* Executive Summary Card */}
            <div class="p-5 rounded-2xl bg-gradient-to-r from-blue-900 via-[#0A1D3D] to-[#0D182E] dark:from-[#1D222B] dark:via-[#1D222B] dark:to-[#1D222B] text-white dark:text-[#F4F7FB] border border-blue-500/30 dark:border-[#2A303A] flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
              <div>
                <span class="text-[10px] uppercase font-medium text-blue-300 dark:text-[#3979F5] tracking-wider">
                  Top Recommendation
                </span>
                <h3 class="text-xl sm:text-2xl font-medium mt-0.5 text-white dark:text-[#F4F7FB]">
                  Hostinger — Shared Hosting Pro / Starter
                </h3>
                <p class="text-xs text-slate-300 dark:text-[#C7CDD6] font-normal mt-1 max-w-md">
                  Ranked #1 for optimal price-to-speed ratio, zero renewal
                  surprises on locked tiers, and native LiteSpeed caching
                  support.
                </p>
              </div>

              <div class="text-left sm:text-right shrink-0 bg-blue-950/60 dark:bg-[#181C23] p-3 rounded-xl border border-blue-500/30 dark:border-[#2A303A]">
                <div class="text-2xl font-medium font-['Inter',sans-serif] text-emerald-400 dark:text-[#34D399]">
                  97.8%
                </div>
                <div class="text-[10px] font-medium text-slate-300 dark:text-[#7D8796] uppercase">
                  AI Fit Score
                </div>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-3.5 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <span class="text-xs text-slate-500 dark:text-[#7D8796] font-medium">
                  Year 1 Cost
                </span>
                <div class="text-lg font-medium font-['Inter',sans-serif] text-emerald-600 dark:text-[#34D399] mt-0.5">
                  {formatPrice(35)}
                </div>
                <span class="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">
                  Includes Free Domain
                </span>
              </div>

              <div class="p-3.5 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <span class="text-xs text-slate-500 dark:text-[#7D8796] font-medium">
                  Estimated 3-Yr TCO
                </span>
                <div class="text-lg font-medium font-['Inter',sans-serif] text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                  {formatPrice(213)}
                </div>
                <span class="text-[10px] text-emerald-600 dark:text-[#34D399] font-medium">
                  Saves{" "}
                  <span class="font-['Inter',sans-serif] font-medium">
                    {formatPrice(95)}
                  </span>
                </span>
              </div>

              <div class="p-3.5 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <span class="text-xs text-slate-500 dark:text-[#7D8796] font-medium">
                  Server Speed Index
                </span>
                <div class="text-lg font-medium font-['Inter',sans-serif] text-blue-600 dark:text-[#3979F5] mt-0.5">
                  98 / 100
                </div>
                <span class="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">
                  TTFB: 210ms avg
                </span>
              </div>

              <div class="p-3.5 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <span class="text-xs text-slate-500 dark:text-[#7D8796] font-medium">
                  Migration Difficulty
                </span>
                <div class="text-lg font-medium text-emerald-600 dark:text-[#34D399] mt-0.5">
                  Very Easy
                </div>
                <span class="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">
                  Free 1-Click Migration
                </span>
              </div>
            </div>

            {/* Renewal Analysis */}
            <div class="p-4 rounded-2xl bg-amber-50/70 dark:bg-[#1D222B] border border-amber-200 dark:border-[#F5B14C]/30 space-y-2">
              <div class="flex items-center gap-2 text-amber-800 dark:text-[#F5B14C] font-medium text-sm">
                <AlertCircle class="w-4 h-4 text-amber-600 dark:text-[#F5B14C]" />
                <span>Renewal Rate Transparency (Crucial)</span>
              </div>
              <p class="text-xs text-slate-700 dark:text-[#C7CDD6] leading-relaxed font-normal">
                Unlike traditional providers who increase renewal costs by up
                to 350% after the introductory year, Hostinger's renewal rate
                on this plan is locked at {formatPrice(89)}/year. This protects
                your operating budget from the common "year 2 surprise trap."
              </p>
            </div>

            {/* Technical Specs */}
            <div class="space-y-3">
              <h4 class="text-sm font-medium text-slate-900 dark:text-[#F4F7FB] flex items-center gap-2">
                <Server class="w-4 h-4 text-blue-600 dark:text-[#3979F5]" />
                <span>Recommended Hardware & Server Configuration</span>
              </h4>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] flex justify-between items-center">
                  <span class="text-slate-500 dark:text-[#7D8796] font-normal">
                    Storage Technology
                  </span>
                  <span class="font-medium text-slate-900 dark:text-[#F4F7FB]">
                    100 GB NVMe SSD Storage
                  </span>
                </div>

                <div class="p-3 rounded-xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] flex justify-between items-center">
                  <span class="text-slate-500 dark:text-[#7D8796] font-normal">
                    Web Server Software
                  </span>
                  <span class="font-medium text-slate-900 dark:text-[#F4F7FB]">
                    LiteSpeed Web Server + LSCache
                  </span>
                </div>

                <div class="p-3 rounded-xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] flex justify-between items-center">
                  <span class="text-slate-500 dark:text-[#7D8796] font-normal">
                    PHP Memory Limit
                  </span>
                  <span class="font-medium text-slate-900 dark:text-[#F4F7FB]">
                    512 MB High Concurrency
                  </span>
                </div>

                <div class="p-3 rounded-xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] flex justify-between items-center">
                  <span class="text-slate-500 dark:text-[#7D8796] font-normal">
                    Data Center Location
                  </span>
                  <span class="font-medium text-slate-900 dark:text-[#F4F7FB]">
                    India / Singapore / US / EU Edge
                  </span>
                </div>
              </div>
            </div>

            {/* Growth Roadmap */}
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] space-y-2">
              <h4 class="text-sm font-medium text-slate-900 dark:text-[#F4F7FB] flex items-center gap-2">
                <TrendingUp class="w-4 h-4 text-purple-600 dark:text-[#3979F5]" />
                <span>Future Scalability & Upgrade Threshold</span>
              </h4>
              <p class="text-xs text-slate-600 dark:text-[#C7CDD6] leading-relaxed font-normal">
                This plan comfortably sustains up to 35,000 monthly visitors.
                When your analytics surpass 60,000 visitors/month, upgrade
                with 1 click to{" "}
                <strong>Cloud Startup (Managed)</strong> with zero DNS downtime.
              </p>
            </div>
          </div>

          {/* Modal Footer */}
          <div class="mt-8 pt-4 border-t border-slate-200 dark:border-[#2A303A] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span class="text-xs text-slate-500 dark:text-[#7D8796] font-normal">
              RealHostingCost AI Report • 100% Independent
            </span>

            <div class="flex gap-2.5 w-full sm:w-auto">
              <button
                onClick={handlePrint}
                class="flex-1 sm:flex-initial px-4 py-2.5 bg-blue-600 dark:bg-[#3979F5] hover:bg-blue-700 text-white font-medium text-xs rounded-xl shadow flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download class="w-3.5 h-3.5" />
                <span>Download PDF Analysis</span>
              </button>

              <button
                onClick={props.onClose}
                class="px-4 py-2.5 border border-slate-200 dark:border-[#2A303A] text-slate-700 dark:text-[#C7CDD6] text-xs font-medium rounded-xl hover:bg-slate-100 dark:hover:bg-[#1D222B] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </Show>
  );
};
