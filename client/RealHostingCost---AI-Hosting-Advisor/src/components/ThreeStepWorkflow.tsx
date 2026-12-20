import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, 
  Cpu, 
  FileCheck2, 
  Sparkles, 
  ArrowRight, 
  Zap,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Activity,
  Play,
  Pause,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ThreeStepWorkflow: React.FC<{ onStartAnalysis: () => void }> = ({ onStartAnalysis }) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Auto-advance every 4 seconds with smooth flow
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev % 3) + 1);
    }, 4200);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const stepsData = [
    {
      step: 1,
      title: 'Specify Website',
      highlight: 'Parameters',
      subtitle: 'Step 1 • ~45s Input',
      description: 'Input your expected traffic volume, CMS stack (WordPress, Node, Next.js), and renewal price limit.',
      accent: 'emerald',
      accentColor: 'from-emerald-500 to-teal-600',
      glowColor: 'shadow-emerald-500/15 ring-emerald-500/30 border-emerald-500/70',
      icon: ClipboardList,
      badges: ['Traffic: 25K/mo', 'WordPress 6.5', 'Under $15/mo'],
      badgeColor: 'bg-emerald-500/10 dark:bg-[#1D222B] text-emerald-700 dark:text-[#34D399] border-emerald-500/25 dark:border-[#2A303A]',
      previewTitle: 'Input Parameters',
      previewStatus: 'Validated'
    },
    {
      step: 2,
      title: 'AI Multi-Factor',
      highlight: 'Benchmarking',
      subtitle: 'Step 2 • 320+ Plans Evaluated',
      description: 'Neural algorithm calculates TTFB speed benchmarks, simulates traffic spikes, and filters renewal traps.',
      accent: 'purple',
      accentColor: 'from-purple-500 to-indigo-600',
      glowColor: 'shadow-purple-500/15 ring-purple-500/30 border-purple-500/70',
      icon: Cpu,
      badges: ['TTFB < 120ms', '3-Yr TCO Audit', '99.99% Uptime'],
      badgeColor: 'bg-purple-500/10 dark:bg-[#1D222B] text-purple-700 dark:text-[#3979F5] border-purple-500/25 dark:border-[#2A303A]',
      previewTitle: 'Neural Compute Engine',
      previewStatus: 'Real-Time'
    },
    {
      step: 3,
      title: 'Personalized',
      highlight: 'Hosting Match',
      subtitle: 'Step 3 • Tailored Roadmap',
      description: 'Receive an unbiased top match with verifiable 3-year pricing, speed benchmark proof, and migration steps.',
      accent: 'blue',
      accentColor: 'from-blue-500 to-cyan-600',
      glowColor: 'shadow-blue-500/15 ring-blue-500/30 border-blue-500/70',
      icon: FileCheck2,
      badges: ['Score: 98/100', 'Save $240/3yr', 'Zero Lock-in'],
      badgeColor: 'bg-blue-500/10 dark:bg-[#1D222B] text-blue-700 dark:text-[#3979F5] border-blue-500/25 dark:border-[#2A303A]',
      previewTitle: 'Verified Scorecard',
      previewStatus: 'Ready'
    }
  ];

  return (
    <section 
      id="workflow"
      className="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] border-b border-slate-100 dark:border-[#2A303A] relative overflow-hidden"
    >
      {/* Ambient dynamic background lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-96 bg-gradient-to-r from-emerald-500/5 via-purple-500/5 to-blue-500/5 blur-3xl pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/90 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium uppercase tracking-wider mb-1.5 shadow-xs">
            <span>Fast & Independent Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight leading-tight">
            Your AI Hosting Roadmap in <span className="font-['Inter',sans-serif] font-medium">3</span> Simple Steps
          </h2>

          {/* Interactive Step Switcher Pill Controls with Progress Bar */}
          <div className="mt-2.5 sm:mt-3 inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1.5 rounded-2xl bg-slate-100 dark:bg-[#181C23] border border-slate-200/80 dark:border-[#2A303A] gap-1 sm:gap-1.5 shadow-inner max-w-full">
            {[1, 2, 3].map((stepNum) => {
              const isActive = activeStep === stepNum;
              const isPassed = activeStep > stepNum;
              return (
                <button
                  key={stepNum}
                  type="button"
                  onClick={() => {
                    setActiveStep(stepNum);
                    setIsAutoPlaying(false);
                  }}
                  className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-all duration-300 flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-[#1D222B] text-slate-900 dark:text-[#F4F7FB] shadow-md shadow-slate-900/5 dark:shadow-none border border-slate-200 dark:border-[#2A303A]'
                      : 'text-slate-500 dark:text-[#7D8796] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-white/50 dark:hover:bg-[#1D222B]/60'
                  }`}
                >
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? stepNum === 1 ? 'bg-emerald-500 ring-4 ring-emerald-500/20' : stepNum === 2 ? 'bg-purple-500 ring-4 ring-purple-500/20' : 'bg-blue-500 ring-4 ring-blue-500/20'
                      : isPassed
                      ? 'bg-emerald-500'
                      : 'bg-slate-300 dark:bg-[#2A303A]'
                  }`} />
                  <span className="whitespace-nowrap">
                    <span className="font-['Inter',sans-serif] font-medium">{stepNum}.</span> {stepNum === 1 ? 'Specify' : stepNum === 2 ? 'Benchmark' : 'Match'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Step Cards with Subtle Professional Connection */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {/* Render 3 Cards with Cohesive Step-by-Step Flow */}
          {stepsData.map((data, idx) => {
            const isActive = activeStep === data.step;
            const isPassed = activeStep > data.step;

            return (
              <div key={data.step} className="relative flex flex-col">
                <motion.div
                  id={`step-card-${data.step}`}
                  onClick={() => {
                    setActiveStep(data.step);
                    setIsAutoPlaying(false);
                  }}
                  animate={{
                    y: isActive ? -3 : 0,
                    opacity: 1,
                  }}
                  transition={{ 
                    duration: 0.35, 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                  className={`group relative h-full cursor-pointer bg-white/95 dark:bg-[#181C23] backdrop-blur-md rounded-2xl p-4.5 sm:p-5.5 border transition-all duration-300 flex flex-col justify-between select-none ${
                    isActive 
                      ? `shadow-lg ${data.glowColor} ring-1 dark:border-[#3979F5]` 
                      : 'border-slate-200/80 dark:border-[#2A303A] hover:border-slate-300 dark:hover:border-[#3979F5]/40 shadow-xs hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Step Header with Clean Number Badge & Status */}
                    <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr ${data.accentColor} text-white font-medium text-sm flex items-center justify-center shadow-xs transition-transform duration-300 font-['Inter',sans-serif] ${
                          isActive ? 'scale-105 shadow-md' : 'opacity-90'
                        }`}>
                          {isPassed ? <CheckCircle2 className="w-5 h-5 text-white" /> : data.step}
                        </div>

                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB] leading-tight">
                            {data.title} <span className={
                              data.step === 1 ? 'text-emerald-600 dark:text-[#34D399]' :
                              data.step === 2 ? 'text-purple-600 dark:text-purple-400' :
                              'text-blue-600 dark:text-[#3979F5]'
                            }>{data.highlight}</span>
                          </h3>
                          <span className="text-[11px] font-medium text-slate-400 dark:text-[#7D8796]">
                            {data.subtitle}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Dynamic Preview Box */}
                    <div className={`my-3 sm:my-3.5 p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'bg-slate-50/90 dark:bg-[#1D222B] border-slate-200 dark:border-[#2A303A] shadow-xs'
                        : 'bg-slate-50/50 dark:bg-[#12151B] border-slate-100 dark:border-[#2A303A]'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-medium text-slate-700 dark:text-[#F4F7FB] uppercase tracking-wider flex items-center gap-1.5">
                          <Activity className="w-3 h-3 text-blue-500 dark:text-[#3979F5]" />
                          {data.previewTitle}
                        </span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${data.badgeColor}`}>
                          {data.previewStatus}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1.5">
                        {data.badges.map((badge, bIdx) => (
                          <span 
                            key={bIdx} 
                            className="text-xs font-normal px-2.5 py-1 rounded-lg bg-white dark:bg-[#12151B] text-slate-700 dark:text-[#C7CDD6] border border-slate-200/80 dark:border-[#2A303A] shadow-2xs flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 dark:text-[#3979F5] shrink-0" />
                            <span>
                              {badge.split(/(\d+[\w%$./-]*)/g).map((part, pIdx) => 
                                /\d/.test(part) ? (
                                  <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                                ) : (
                                  <span key={pIdx}>{part}</span>
                                )
                              )}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm font-normal text-slate-600 dark:text-[#C7CDD6] leading-relaxed">
                      {data.description}
                    </p>
                  </div>

                  {/* Bottom Step Transition Cue */}
                  <div className="mt-4 sm:mt-4.5 pt-3 border-t border-slate-100 dark:border-[#2A303A] text-xs font-medium flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-[#7D8796]">
                      <span className={`w-2 h-2 rounded-full ${
                        isActive ? 'bg-blue-500 dark:bg-[#3979F5]' : 'bg-slate-300 dark:bg-[#2A303A]'
                      }`} />
                      <span>{isActive ? 'Active Phase' : <span>Phase <span className="font-['Inter',sans-serif] font-medium">{data.step}</span> of <span className="font-['Inter',sans-serif] font-medium">3</span></span>}</span>
                    </div>

                    {data.step < 3 ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStep(data.step + 1);
                          setIsAutoPlaying(false);
                        }}
                        className="text-slate-500 dark:text-[#7D8796] hover:text-blue-600 dark:hover:text-[#3979F5] transition-colors flex items-center gap-1 font-medium text-[11px]"
                      >
                        <span>Next Step</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartAnalysis();
                        }}
                        className="text-blue-600 dark:text-[#3979F5] hover:underline flex items-center gap-1 font-medium text-[11px]"
                      >
                        <span>Start Now</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </motion.div>

                {/* Subtle Step Interconnect Arrow on Desktop */}
                {idx < 2 && (
                  <div 
                    className="hidden lg:flex absolute -right-4.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white dark:bg-[#181C23] border border-slate-200 dark:border-[#2A303A] items-center justify-center shadow-xs transition-colors duration-300"
                    aria-hidden="true"
                  >
                    <ChevronRight className={`w-4 h-4 transition-colors duration-300 ${
                      activeStep > idx + 1 || (activeStep === idx + 1 && isAutoPlaying)
                        ? 'text-blue-600 dark:text-[#3979F5]' 
                        : 'text-slate-300 dark:text-[#7D8796]'
                    }`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};


