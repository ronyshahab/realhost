import React from 'react'

import { ArrowLeft, Sparkles } from 'lucide-react'

const PriorityModal = ({priority , setPriority, setStep, handleStartAnalysis}) => {
  return (
    <>
    <div className="space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">What is your primary priority?</h3>
              <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">We tailor our matching algorithm to your economic strategy.</p>
            </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { title: 'Maximum Savings & Lowest TCO', desc: 'Best price-to-performance ratio and predictable renewal rates' , value : "saving"},
                { title: 'Speed & TTFB Optimization', desc: 'Sub-300ms response times with global CDN and NVMe drives', value: "speed" },
                { title: 'White-Glove Support & Security', desc: '24/7 priority live chat, daily automated cloud backups', value: "security" },
                { title: 'Zero Downtime Scalability', desc: '1-click server scaling as website demands surge', value:"scalability" },
              ].map((b) => (
                <button
                  key={b.title}
                  onClick={() => setPriority(b.value)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    priority === b.title
                      ? 'border-blue-600 dark:border-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B] text-blue-900 dark:text-[#F4F7FB] ring-2 ring-blue-600/30 dark:ring-[#3979F5]/30'
                      : 'border-slate-200 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/50 bg-white dark:bg-[#181C23]'
                  }`}
                >
                  <div className="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">{b.title}</div>
                  <div className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">
                    {b.desc.split(/(\d+[\w/]*)/g).map((part, pIdx) =>
                      /\d/.test(part) ? (
                        <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                      ) : (
                        <span key={pIdx}>{part}</span>
                      )
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-slate-600 dark:text-[#C7CDD6] text-sm font-medium hover:text-slate-900 dark:hover:text-[#F4F7FB] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleStartAnalysis}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white font-medium rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all text-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate AI Recommendation</span>
              </button>
            </div>

            </div>
            </>
  )
}

export default PriorityModal