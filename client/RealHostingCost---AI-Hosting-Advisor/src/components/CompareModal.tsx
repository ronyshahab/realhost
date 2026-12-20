import React, { useState } from 'react';
import { 
  X, 
  Check, 
  XCircle, 
  SlidersHorizontal, 
  Sparkles, 
  Star, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { TOP_PROVIDERS } from '../data/mockData';
import { useCurrency } from '../context/CurrencyContext';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProvider: (providerName: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose, onSelectProvider }) => {
  const { formatPrice } = useCurrency();
  const [filterTier, setFilterTier] = useState<string>('All');

  if (!isOpen) return null;

  const filtered = filterTier === 'All' 
    ? TOP_PROVIDERS 
    : TOP_PROVIDERS.filter(p => p.tier === filterTier);

  return (
    <div 
      id="compare-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="compare-modal-box"
        className="relative w-full max-w-5xl bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-5 sm:p-8 text-slate-900 dark:text-[#F4F7FB] my-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-[#2A303A] pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-blue-600 dark:text-[#3979F5]" />
              <h2 className="text-lg sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB]">Compare Top Web Hosting Providers</h2>
            </div>
            <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-0.5">
              Verified technical benchmarks, true renewal costs, and AI match compatibility.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#1D222B] p-1 rounded-xl text-xs font-medium">
              {['All', 'Starter', 'Pro', 'Business', 'Cloud'].map((tier) => (
                <button
                  key={tier}
                  onClick={() => setFilterTier(tier)}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    filterTier === tier 
                      ? 'bg-blue-600 dark:bg-[#3979F5] text-white font-medium' 
                      : 'text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] rounded-lg hover:bg-slate-100 dark:hover:bg-[#1D222B] cursor-pointer"
              aria-label="Close comparison"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#2A303A] text-slate-400 dark:text-[#7D8796] uppercase text-[10px] tracking-wider font-medium">
                <th className="py-3 px-3">Provider & Plan</th>
                <th className="py-3 px-3">AI Match</th>
                <th className="py-3 px-3">Yearly Cost</th>
                <th className="py-3 px-3">Renewal Price</th>
                <th className="py-3 px-3">Speed Score</th>
                <th className="py-3 px-3">Storage & Tech</th>
                <th className="py-3 px-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#2A303A]">
              {filtered.map((host) => (
                <tr key={host.id} className="hover:bg-slate-50 dark:hover:bg-[#1D222B] transition-colors">
                  
                  {/* Provider Name */}
                  <td className="py-4 px-3">
                    <div className="font-medium text-sm text-slate-900 dark:text-[#F4F7FB]">{host.name}</div>
                    <div className="text-xs font-normal text-slate-500 dark:text-[#7D8796]">{host.recommendedPlan}</div>
                    <span className="inline-block mt-1 text-[9px] font-medium px-2 py-0.5 rounded bg-blue-50 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] border border-transparent dark:border-[#2A303A]">
                      {host.tier} Tier
                    </span>
                  </td>

                  {/* AI Match */}
                  <td className="py-4 px-3">
                    <div className="font-medium text-sm text-emerald-600 dark:text-[#34D399] font-['Inter',sans-serif]">
                      {host.matchScore}%
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-[#7D8796] font-normal">
                      <span className="font-['Inter',sans-serif] font-medium">{host.uptime}</span> uptime
                    </span>
                  </td>

                  {/* Initial Cost */}
                  <td className="py-4 px-3">
                    <div className="font-medium text-sm text-slate-900 dark:text-[#F4F7FB] font-['Inter',sans-serif]">
                      {formatPrice(host.basePriceUSD)}/yr
                    </div>
                    {host.discountPercentage > 0 && (
                      <span className="text-[10px] text-emerald-600 dark:text-[#34D399] font-medium">
                        <span className="font-['Inter',sans-serif] font-medium">{host.discountPercentage}%</span> Off Intro
                      </span>
                    )}
                  </td>

                  {/* Renewal Price */}
                  <td className="py-4 px-3">
                    <div className="font-medium text-xs text-slate-700 dark:text-[#C7CDD6] font-['Inter',sans-serif]">
                      {formatPrice(host.renewalPriceUSD)}/yr
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">Verified Renewal</span>
                  </td>

                  {/* Speed Score */}
                  <td className="py-4 px-3">
                    <div className="flex items-center gap-1 font-medium text-blue-600 dark:text-[#3979F5] font-['Inter',sans-serif]">
                      <Zap className="w-3.5 h-3.5" />
                      <span>{host.speedScore}%</span>
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-[#7D8796] font-normal">TTFB Benchmark</span>
                  </td>

                  {/* Storage */}
                  <td className="py-4 px-3">
                    <div className="font-medium text-slate-800 dark:text-[#C7CDD6]">
                      {host.storage.split(/(\d+[\w%$./-]*)/g).map((part, pIdx) =>
                        /\d/.test(part) ? (
                          <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                        ) : (
                          <span key={pIdx}>{part}</span>
                        )
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-[#7D8796] font-normal">{host.support}</div>
                  </td>

                  {/* Action */}
                  <td className="py-4 px-3">
                    <button
                      onClick={() => {
                        onSelectProvider(host.name);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-blue-600 dark:bg-[#3979F5] hover:bg-blue-700 text-white font-medium rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>Analyze</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom helper */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#2A303A] flex items-center justify-between text-xs text-slate-500 dark:text-[#7D8796] font-normal">
          <span>Prices verified daily across <span className="font-['Inter',sans-serif] font-medium">48</span>+ hosting hosting providers.</span>
          <button 
            onClick={onClose} 
            className="font-medium text-blue-600 dark:text-[#3979F5] hover:underline cursor-pointer"
          >
            Close Comparison
          </button>
        </div>

      </div>
    </div>
  );
};
