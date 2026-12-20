import React from 'react'

import { CheckCircle2 } from 'lucide-react'

import { ArrowLeft, ArrowRight } from 'lucide-react'
const TrafficModal = ({traffic, setTraffic, setStep}) => {
  return (
<>
<div className="space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">What is your expected monthly traffic?</h3>
              <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">Prevents unexpected 503 errors and over-paying for unused resources.</p>
            </div>

            <div className="space-y-2.5">
              {[
                { label: 'Brand New Site (< 10k visitors/mo)', desc: 'Ideal for Shared / Starter plans under $35/yr' , value: 10000 },
                { label: 'Growing Traffic (10k – 20k visitors/mo)', desc: 'Needs NVMe storage and LiteSpeed caching', value: 20000 },
                { label: 'Established Traffic (20k – 50k visitors/mo)', desc: 'Needs higher CPU cores and Redis object cache', value: 50000 },
                { label: 'High Volume / Spiky (100k+ visitors/mo)', desc: 'Requires Managed Cloud / VPS dedicated RAM' , value: 100000},
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setTraffic(opt.value)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    traffic === opt.label
                      ? 'border-blue-600 dark:border-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B] text-blue-900 dark:text-[#F4F7FB] ring-2 ring-blue-600/30 dark:ring-[#3979F5]/30'
                      : 'border-slate-200 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/50 bg-white dark:bg-[#181C23]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                      {opt.label.split(/(\d+k?)/g).map((part, pIdx) =>
                        /\d/.test(part) ? (
                          <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                        ) : (
                          <span key={pIdx}>{part}</span>
                        )
                      )}
                    </div>
                    <div className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-0.5">
                      {opt.desc.split(/(\$\d+[\w/]*)/g).map((part, pIdx) =>
                        /\d/.test(part) ? (
                          <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                        ) : (
                          <span key={pIdx}>{part}</span>
                        )
                      )}
                    </div>
                  </div>
                  {traffic === opt.label && <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-[#3979F5] shrink-0 ml-2" />}
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-slate-600 dark:text-[#C7CDD6] text-sm font-medium hover:text-slate-900 dark:hover:text-[#F4F7FB] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white font-medium rounded-xl hover:bg-blue-700 transition-all text-sm cursor-pointer"
              >
                <span>Continue to Budget</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            </div>
          </>
  )
}

export default TrafficModal