import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { DIFFERENTIATION_ROWS } from '../data/mockData';

interface WhyAiDifferentProps {
  onStartAnalysis?: () => void;
}

export const WhyAiDifferent: React.FC<WhyAiDifferentProps> = ({ onStartAnalysis }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section 
      id="differentiation"
      className="py-8 sm:py-10 md:py-12 bg-slate-50/70 dark:bg-[#0F1115] border-b border-slate-200/80 dark:border-[#2A303A] relative overflow-hidden"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 dark:bg-[#3979F5]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-indigo-500/10 dark:bg-[#3979F5]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP INTRO BANNER */}
        <div className="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-[#181C23] dark:to-[#1D222B] border border-blue-200/90 dark:border-[#2A303A] text-blue-700 dark:text-[#3979F5] text-xs sm:text-sm font-medium uppercase tracking-wider mb-1.5 shadow-xs"
          >
            <span>Unbiased Intelligence vs Traditional Affiliate Blogs</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-5xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight leading-tight"
          >
            Why Our AI is Fundamentally Different
          </motion.h2>
        </div>

        {/* COMPARISON ARCHITECTURE CONTAINER */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="differentiation-table-wrapper"
          className="bg-white dark:bg-[#181C23] rounded-3xl border border-slate-200/90 dark:border-[#2A303A] shadow-2xl shadow-slate-200/60 dark:shadow-none overflow-hidden"
        >
          {/* COMPARISON TABLE TOP HEADER */}
          <div className="bg-slate-100/90 dark:bg-[#12151B] border-b border-slate-200/80 dark:border-[#2A303A] px-4 sm:px-6 py-3 sm:py-3.5">
            <div className="grid grid-cols-12 gap-3 sm:gap-6 items-center">
              
              {/* Feature label on desktop */}
              <div className="col-span-12 md:col-span-4 hidden md:block">
                <span className="text-xs font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-slate-400 dark:text-[#7D8796]" />
                  Evaluation Factor
                </span>
              </div>

              {/* Traditional Column Header */}
              <div className="col-span-6 md:col-span-3">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-200/60 dark:bg-[#1D222B] text-slate-600 dark:text-[#7D8796] border border-transparent dark:border-[#2A303A]">
                  <XCircle className="w-4 h-4 text-rose-500 dark:text-[#F87171] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-wider truncate">
                    Traditional Reviews
                  </span>
                </div>
              </div>

              {/* AI Hosting Advisor Column Header (PROMINENT, BIGGER SIZE AS REQUESTED) */}
              <div className="col-span-6 md:col-span-5">
                <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 dark:from-[#3979F5] dark:via-[#3979F5] dark:to-[#3979F5] text-white shadow-md shadow-blue-500/20">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 animate-pulse" />
                    </div>
                    <span className="text-xs sm:text-base md:text-lg font-medium uppercase tracking-wide truncate">
                      AI Hosting Advisor
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30 shrink-0 hidden sm:inline-block">
                    Next-Gen
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* COMPARISON ROWS */}
          <div className="divide-y divide-slate-100 dark:divide-[#2A303A]">
            {DIFFERENTIATION_ROWS.map((row, idx) => {
              const isHovered = hoveredIndex === idx;

              return (
                <motion.div 
                  key={idx}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`p-3.5 sm:p-4.5 transition-colors duration-200 ${
                    isHovered 
                      ? 'bg-blue-50/40 dark:bg-[#1D222B]' 
                      : 'hover:bg-slate-50/60 dark:hover:bg-[#1D222B]'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 items-center">
                    
                    {/* Feature Title */}
                    <div className="md:col-span-4 flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-[#1D222B] text-slate-500 dark:text-[#7D8796] border border-transparent dark:border-[#2A303A] text-xs font-medium font-['Inter',sans-serif] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="text-sm sm:text-base font-medium text-slate-900 dark:text-[#F4F7FB]">
                          {row.feature}
                        </h4>
                        <span className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796] hidden sm:block">
                          Benchmark & Criteria Comparison
                        </span>
                      </div>
                    </div>

                    {/* Traditional Flaw */}
                    <div className="md:col-span-3">
                      <div className="p-2.5 sm:p-3 rounded-xl bg-rose-50/50 dark:bg-[#1D222B] border border-rose-100 dark:border-[#F87171]/30 flex items-start gap-2.5">
                        <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 dark:text-[#F87171] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="text-[10px] font-medium text-rose-600 dark:text-[#F87171] uppercase tracking-wider block md:hidden mb-0.5">
                            Traditional Flaw
                          </span>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#C7CDD6] font-normal leading-snug">
                            {row.traditional}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* AI Hosting Advisor Advantage (ENLARGED & ACCENTUATED) */}
                    <div className="md:col-span-5">
                      <div className="p-2.5 sm:p-3.5 rounded-xl bg-gradient-to-r from-emerald-50/90 to-blue-50/60 dark:from-[#1D222B] dark:to-[#1D222B] border border-emerald-200/80 dark:border-[#34D399]/40 shadow-xs flex items-start gap-3">
                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-emerald-500 dark:bg-[#34D399] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                          <CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-medium text-emerald-700 dark:text-[#34D399] uppercase tracking-wider block md:hidden mb-0.5">
                            AI Superpower
                          </span>
                          <p className="text-sm sm:text-base font-normal text-slate-900 dark:text-[#F4F7FB] leading-snug">
                            {row.aiAdvisor.split(/(\d+)/g).map((part, pIdx) => 
                              /\d/.test(part) ? (
                                <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                              ) : (
                                <span key={pIdx}>{part}</span>
                              )
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* TABLE FOOTER CALLOUT */}
          <div className="bg-slate-50 dark:bg-[#12151B] border-t border-slate-200/80 dark:border-[#2A303A] p-3.5 sm:p-4.5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-100 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] border border-transparent dark:border-[#2A303A] flex items-center justify-center shrink-0 hidden sm:flex">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                  <span className="font-['Inter',sans-serif] font-medium">100%</span> Free & Transparent Architecture
                </h5>
              </div>
            </div>

            {onStartAnalysis && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartAnalysis}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 dark:bg-[#3979F5] hover:bg-blue-700 text-white text-xs sm:text-sm font-medium shadow-md shadow-blue-500/20 transition-colors cursor-pointer"
              >
                <span>Run Your Free AI Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}
          </div>

        </motion.div>

      </div>
    </section>
  );
};
