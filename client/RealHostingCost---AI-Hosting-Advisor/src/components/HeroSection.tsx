import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Check,
  SlidersHorizontal,
  Lock
} from 'lucide-react';
import { HeroDashboard } from './HeroDashboard';

interface HeroSectionProps {
  onStartAnalysis: () => void;
  onOpenCompare: () => void;
  onOpenReport: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  onStartAnalysis, 
  onOpenCompare,
  onOpenReport 
}) => {
  return (
    <section 
      id="hero-section"
      className="relative overflow-hidden pt-5 sm:pt-7 md:pt-9 pb-8 sm:pb-10 lg:pb-12 bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#0F1015] dark:via-blue-900 dark:to-[#0F1015]"
    >
      {/* Background Decorative Radial Gradient */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[420px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/8 to-purple-600/10 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-auto mx-[3rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Hero Copy & Value Proposition */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
            
            {/* Eyebrow Pill */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/90 dark:border-[#2A303A] text-blue-100 dark:text-[#3979F5] text-xs font-medium tracking-wider uppercase shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Gen AI Hosting Engine</span>
              </div>
            </div>

            {/* Main H1 Headline */}
            <div className="space-y-2 mb-[3rem]">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[30px] font-['Manrope',sans-serif] font-medium tracking-tight text-slate-900 dark:text-[#F4F7FB] leading-[1.12] sm:leading-[1.12]">
                Meet Your Personal{' '}
                <span className="font-medium bg-clip-text text-transparent bg-blue-500 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400">
                  AI Hosting
                </span>{' '}
                Expert.
              </h1>
              
              <p className="lg:text-[15px] text-slate-800 dark:text-[#AAB4C2]">
                Find the Perfect Hosting Plan in Just <span className="font-['Inter',sans-serif] font-small">60</span> Seconds.
              </p>
            </div>


            {/* Trust Badges Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 pt-0.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-[#C7CDD6]">
              <div className="flex items-center gap-1.5 text-slate-800 dark:text-[#C7CDD6]">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-[#3979F5] shrink-0" />
                <span>Zero Jargon</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 dark:text-[#C7CDD6]">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-[#3979F5] shrink-0" />
                <span><span className="font-['Inter',sans-serif] font-medium">100%</span> Unbiased</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 dark:text-[#C7CDD6]">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-[#3979F5] shrink-0" />
                <span>True Cost Forecaster</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1">
              <button
                id="hero-primary-cta"
                type="button"
                onClick={onStartAnalysis}
                className="w-container sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 lg:text-[15px] text-white bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 active:bg-blue-800 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
              >
                <span>Start Free AI Analysis</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-secondary-cta"
                type="button"
                onClick={onOpenCompare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-medium text-slate-700 dark:text-[#F4F7FB] hover:text-blue-600 dark:hover:text-[#3979F5] bg-slate-100/90 dark:bg-[#181C23] hover:bg-slate-200/80 dark:hover:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Compare <span className="font-['Inter',sans-serif] font-medium">48+</span> Hosts</span>
              </button>
            </div>

            {/* Bottom Proof Checklist */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5 pt-0.5 text-xs font-medium text-slate-500 dark:text-[#7D8796]">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                <span>No Credit Card or Signup</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                <span>Instant <span className="font-['Inter',sans-serif] font-medium">60s</span> Report</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                <span><span className="font-['Inter',sans-serif] font-medium">100%</span> Free Forever</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: The Large AI Hosting Advisor SaaS Dashboard Anchor */}
          <div className="lg:col-span-6 w-full">
            <HeroDashboard 
              onStartAnalysis={onStartAnalysis} 
              onOpenReport={onOpenReport} 
            />
          </div>

        </div>
      </div>
    </section>
  );
};
