import React from 'react';
import { 
  Bot, 
  ArrowRight, 
  Check, 
  Sparkles, 
  SlidersHorizontal,
  ShieldCheck,
  Zap,
  Lock
} from 'lucide-react';
import { motion } from 'motion/react';

interface FinalCtaProps {
  onStartAnalysis: () => void;
  onOpenCompare: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onStartAnalysis, onOpenCompare }) => {
  return (
    <section 
      id="final-cta-section"
      className="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] relative overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Gradient CTA Card */}
        <motion.div 
          id="final-cta-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl p-5 sm:p-7 lg:p-9 text-white overflow-hidden border border-blue-500/30 dark:border-[#2A303A] shadow-2xl shadow-blue-950/30 dark:shadow-none bg-[#0A1227] dark:bg-[#181C23]"
        >
          {/* Dynamic Background Animated Glow Meshes */}
          <motion.div 
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.55, 0.35],
              rotate: [0, 15, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-blue-600/40 via-indigo-600/30 to-purple-600/40 dark:from-[#3979F5]/20 dark:via-[#3979F5]/10 dark:to-purple-600/10 rounded-full blur-3xl pointer-events-none"
          />

          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.25, 0.45, 0.25],
              rotate: [0, -20, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-tr from-cyan-500/30 via-blue-600/30 to-emerald-500/20 dark:from-cyan-500/10 dark:via-[#3979F5]/10 dark:to-emerald-500/10 rounded-full blur-3xl pointer-events-none"
          />

          {/* Subtle Animated Grid Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

          {/* Floating Live Indicator Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-4 relative z-10">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 dark:bg-[#1D222B] border border-blue-400/30 dark:border-[#2A303A] text-blue-300 dark:text-[#3979F5] text-xs font-medium backdrop-blur-md shadow-inner"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 dark:bg-[#3979F5] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400 dark:bg-[#3979F5]"></span>
              </span>
              <span><span className="font-['Inter',sans-serif] font-medium">100%</span> Unbiased AI Engine</span>
            </motion.div>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-[#1D222B] border border-emerald-400/20 dark:border-[#34D399]/30 text-emerald-300 dark:text-[#34D399] text-xs font-medium"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400 dark:text-[#34D399]" />
              <span>Real Benchmark Audits</span>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* LEFT: Robot Mascot & Headline */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
              
              {/* Bot Mascot with Floating Pulse Ring */}
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative shrink-0"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 p-0.5 shadow-xl shadow-blue-500/25">
                  <div className="w-full h-full bg-[#050C1F] dark:bg-[#12151B] rounded-[14px] flex items-center justify-center text-blue-400 relative overflow-hidden">
                    <motion.div 
                      animate={{ y: [-2, 2, -2] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Bot className="w-10 h-10 text-cyan-400 dark:text-[#3979F5] drop-shadow-[0_0_8px_rgba(57,121,245,0.5)]" />
                    </motion.div>
                    
                    {/* Sparkle overlay */}
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 absolute top-2 right-2 animate-pulse" />
                  </div>
                </div>

                {/* Floating Micro Ping */}
                <motion.div 
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 -right-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-medium text-[10px] px-2 py-0.5 rounded-full shadow-lg border border-emerald-300/40"
                >
                  LIVE
                </motion.div>
              </motion.div>

              {/* Headline & Body Copy */}
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-white dark:text-[#F4F7FB] tracking-tight leading-tight">
                  Stop Guessing. <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-300 dark:from-[#F4F7FB] dark:via-blue-200 dark:to-cyan-200 bg-clip-text text-transparent">
                    Let AI Find the Right Hosting for You.
                  </span>
                </h2>
                
                <p className="text-sm sm:text-base font-normal text-slate-300 dark:text-[#C7CDD6] max-w-xl leading-relaxed">
                  Receive an unbiased, data-backed recommendation calibrated to your actual traffic, CMS stack, and true renewal costs — in under <span className="font-['Inter',sans-serif] font-medium">30</span> seconds.
                </p>

                {/* Micro trust pills */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 dark:text-[#AAB4C2] bg-slate-800/60 dark:bg-[#1D222B] px-2.5 py-1 rounded-lg border border-slate-700/50 dark:border-[#2A303A]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 dark:text-[#34D399]" />
                    <span><span className="font-['Inter',sans-serif] font-medium">0%</span> Affiliate Bias</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 dark:text-[#AAB4C2] bg-slate-800/60 dark:bg-[#1D222B] px-2.5 py-1 rounded-lg border border-slate-700/50 dark:border-[#2A303A]">
                    <Lock className="w-3.5 h-3.5 text-cyan-400 dark:text-[#3979F5]" />
                    <span>No Credit Card Required</span>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT: High-Impact Action Buttons & Trust Indicators */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center space-y-4">
              
              <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
                <motion.button
                  id="final-primary-cta"
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onStartAnalysis}
                  className="relative group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-medium text-slate-950 bg-gradient-to-r from-cyan-300 via-white to-blue-200 hover:from-white hover:to-cyan-200 rounded-xl shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all duration-200 cursor-pointer overflow-hidden"
                >
                  <span className="relative z-10">Start Free AI Analysis</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform relative z-10" />
                  
                  {/* Subtle sweep highlight on hover */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 pointer-events-none" />
                </motion.button>

                <motion.button
                  id="final-secondary-cta"
                  type="button"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenCompare}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-medium text-white hover:text-cyan-200 dark:hover:text-white bg-slate-900/90 hover:bg-slate-800 dark:bg-[#1D222B] dark:hover:bg-[#181C23] border border-blue-400/40 hover:border-cyan-400/60 dark:border-[#2A303A] dark:hover:border-[#3979F5] rounded-xl shadow-md transition-all duration-200 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-blue-400 dark:text-[#3979F5]" />
                  <span>Compare <span className="font-['Inter',sans-serif] font-medium">48</span>+ Providers</span>
                </motion.button>
              </div>

              {/* Trust Checkmarks */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300 dark:text-[#AAB4C2] pt-2">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-[#34D399]" />
                  <span>No Registration</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-[#34D399]" />
                  <span><span className="font-['Inter',sans-serif] font-medium">100%</span> Free Forever</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-[#34D399]" />
                  <span>Instant Results</span>
                </div>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

