import { useCurrency } from '@/src/context/CurrencyContext';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import React from 'react'

const Report = ({recommendedHost}) => {

    const { formatPrice, currency, setCurrency } = useCurrency();

    console.log(recommendedHost)
  return (
    <div className="space-y-6">
            
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-[#1D222B] dark:to-[#1D222B] text-white border border-transparent dark:border-[#2A303A] shadow-lg flex items-center justify-between">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-wider text-blue-200 dark:text-[#3979F5]">Personalized Match Found</span>
                <div className="text-lg sm:text-xl font-medium text-white dark:text-[#F4F7FB]">{recommendedHost[0].provider} — {recommendedHost[0].plan_name}</div>
                {/* <div className="text-xs font-normal text-blue-100 dark:text-[#AAB4C2] mt-0.5">Matched based on your {websiteType} profile</div> */}
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-medium font-['Inter',sans-serif] text-white dark:text-[#F4F7FB]">{Math.round( recommendedHost[0].confidence*100)}%</div>
                <div className="text-[10px] font-medium text-emerald-300 dark:text-[#34D399] bg-emerald-950/60 dark:bg-[#181C23] border border-transparent dark:border-[#2A303A] px-2 py-0.5 rounded-full">
                  AI Match
                </div>
              </div>
            </div>

            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <div className="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">Yearly Cost</div>
                <div className="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-emerald-600 dark:text-[#34D399] mt-0.5">
                  {recommendedHost[0].price.price}
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <div className="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">Potential Savings</div>
                <div className="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-blue-600 dark:text-[#3979F5] mt-0.5">
                  {formatPrice(95)}
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <div className="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">Speed Rating</div>
                <div className="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                  {/* {recommendedHost.speedScore}% */}
                  80%
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-[#181C23] rounded-xl border border-slate-200/80 dark:border-[#2A303A]">
                <div className="text-[11px] text-slate-500 dark:text-[#7D8796] font-medium">Uptime Guarantee</div>
                <div className="text-base sm:text-lg font-medium font-['Inter',sans-serif] text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                  {/* {recommendedHost.uptime} */}
                  99%
                </div>
              </div>
            </div>

            
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] space-y-2">
              <div className="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#3979F5]" />
                <span>Why AI Picked This Plan</span>
              </div>
              {/* <ul className="text-xs text-slate-600 dark:text-[#C7CDD6] space-y-1.5">
                {recommendedHost.pros.map((pro, i) => (
                  <li key={i} className="flex items-center gap-2 font-normal">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] shrink-0" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul> */}
            </div>
          </div>
  )
}

export default Report