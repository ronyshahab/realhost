import React, { useState } from 'react';
import { 
  Layout, 
  Users, 
  Cpu, 
  HardDrive, 
  Zap, 
  Coins, 
  ShieldCheck, 
  Headphones, 
  TrendingUp, 
  Wrench,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AI_CRITERIA_LIST } from '../data/mockData';

interface AiInputSectionProps {
  onStartAnalysis: () => void;
}

const ICONS_MAP: Record<string, React.ElementType> = {
  Layout,
  Users,
  Cpu,
  HardDrive,
  Zap,
  Coins,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Wrench,
};

export const AiInputSection: React.FC<AiInputSectionProps> = ({ onStartAnalysis }) => {
  return (
    <section 
      id="ai-inputs-section"
      className="py-8 sm:py-10 md:py-12 bg-slate-50/60 dark:bg-[#0F1115] border-b border-slate-200/80 dark:border-[#2A303A] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Subtle Ambient Background Light */}
        <div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-teal-500/10 blur-3xl pointer-events-none -z-10" 
          aria-hidden="true" 
        />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/90 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium tracking-wider uppercase mb-1.5 shadow-xs">
            <span>Multi-Factor AI Evaluation Matrix</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight leading-tight">
            Your Recommendation Starts With Understanding Your Website.
          </h2>
        </div>

        {/* 10 Analysis Criteria Cards Grid with Ultra-Clean Responsive Layout */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 md:gap-4.5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.04,
                delayChildren: 0.05,
              }
            }
          }}
        >
          <AnimatePresence mode="popLayout">
            {AI_CRITERIA_LIST.map((item) => {
              const Icon = ICONS_MAP[item.iconName] || Layout;

              return (
                <motion.div
                  key={item.id}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 14, scale: 0.98 },
                    visible: { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                    }
                  }}
                  whileHover={{ 
                    y: -4,
                    transition: { duration: 0.2, ease: "easeOut" }
                  }}
                  whileTap={{ scale: 0.98 }}
                  id={`criteria-card-${item.id}`}
                  onClick={onStartAnalysis}
                  className="group relative bg-white dark:bg-[#181C23] dark:hover:bg-[#1D222B] rounded-2xl p-3.5 sm:p-4.5 border border-slate-200/80 dark:border-[#2A303A] hover:border-blue-500/50 dark:hover:border-[#3979F5] shadow-2xs hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between cursor-pointer select-none overflow-hidden"
                >
                  {/* Top glowing edge indicator */}
                  <div 
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div>
                    {/* Top Row: Icon */}
                    <div className="flex items-center justify-between mb-2 sm:mb-2.5">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-50/90 dark:bg-[#1D222B] border border-blue-100/90 dark:border-[#2A303A] flex items-center justify-center text-blue-600 dark:text-[#3979F5] group-hover:bg-blue-600 dark:group-hover:bg-[#3979F5] group-hover:text-white group-hover:border-blue-600 dark:group-hover:border-[#3979F5] transition-all duration-200 shadow-2xs shrink-0">
                        <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform duration-200 group-hover:scale-105" />
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-[#F4F7FB] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-[#C7CDD6] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Clean Action Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-200/80 dark:border-[#2A303A] flex items-center justify-center"
        >
          <button
            type="button"
            onClick={onStartAnalysis}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 dark:bg-[#3979F5] dark:hover:bg-blue-600 rounded-xl shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
          >
            <span>Start Tailored Analysis</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};

