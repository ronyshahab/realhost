import React from 'react'
import { ArrowRight } from 'lucide-react'

const TypeModal = ({websiteType, setWebsiteType , setStep }) => {
  return (
    <>  
        <div className="space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">What kind of website are you building or hosting?</h3>
              <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">This helps us match PHP limits, web server caching, and database sizing.</p>
            </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { title: 'WordPress Blog / Content', desc: 'Blogs, affiliate sites, news portals', tag: 'LiteSpeed / Nginx' },
                { title: 'eCommerce Online Store', desc: 'WooCommerce, Shopify alternatives', tag: 'High PHP Memory' },
                { title: 'Business & Agency Sites', desc: 'Client portfolios, lead generation', tag: 'Multi-site Support' },
                { title: 'Custom Web App / Developer', desc: 'Node.js, Python, Laravel, REST APIs', tag: 'Root / SSH Access' },
              ].map((item) => (
                <button
                  key={item.title}
                  onClick={() => setWebsiteType(item.title)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    websiteType === item.title
                      ? 'border-blue-600 dark:border-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B] text-blue-900 dark:text-[#F4F7FB] ring-2 ring-blue-600/30 dark:ring-[#3979F5]/30'
                      : 'border-slate-200 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/50 bg-white dark:bg-[#181C23]'
                  }`}
                >
                  <div className="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">{item.title}</div>
                  <div className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">{item.desc}</div>
                  <span className="inline-block mt-2 text-[10px] font-medium bg-slate-100 dark:bg-[#1D222B] text-slate-600 dark:text-[#C7CDD6] px-2 py-0.5 rounded border border-transparent dark:border-[#2A303A]">
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white font-medium rounded-xl hover:bg-blue-700 transition-all text-sm cursor-pointer"
              >
                <span>Continue to Traffic</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            </div>

    </>
  )
}

export default TypeModal