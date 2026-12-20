import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  DollarSign, 
  Layers, 
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCurrency } from '../context/CurrencyContext';

interface HeroDashboardProps {
  onStartAnalysis: () => void;
  onOpenReport: () => void;
}

export const HeroDashboard: React.FC<HeroDashboardProps> = ({ onStartAnalysis, onOpenReport }) => {
  const { formatPrice } = useCurrency();
  
  // Mode: 'video' (The Dilemma & AI Match Video Simulation) vs 'dashboard' (Deep Technical Spec)
  const [viewMode, setViewMode] = useState<'video' | 'dashboard'>('video');
  
  // Video simulation state: 0 = 'dilemma' (The Confused Buyer), 1 = 'analyzing' (AI Crunching Data), 2 = 'matched' (The Clear Solution)
  const [videoPhase, setVideoPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  // Auto-play the 3-phase video simulation loop
  useEffect(() => {
    if (!isPlaying || viewMode !== 'video') return;

    const timer = setInterval(() => {
      setVideoPhase((prev) => (prev + 1) % 3);
    }, 4200);

    return () => clearInterval(timer);
  }, [isPlaying, viewMode]);

  const hostingBrands = [
    { 
      name: 'Hostinger', 
      accent: 'border-purple-500/50 bg-purple-500/10 text-purple-600 dark:text-purple-300',
      logoBg: 'bg-purple-600',
      initial: 'H',
      trap: '400% Renewal Price Surge',
      speed: 'Average TTFB: 820ms'
    },
    { 
      name: 'Bluehost', 
      accent: 'border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-300',
      logoBg: 'bg-blue-600',
      initial: 'B',
      trap: 'Heavy Upgrades & Slow Admin',
      speed: 'Average TTFB: 950ms'
    },
    { 
      name: 'GoDaddy', 
      accent: 'border-teal-500/50 bg-teal-500/10 text-teal-600 dark:text-teal-300',
      logoBg: 'bg-teal-600',
      initial: 'G',
      trap: 'Aggressive Paid Add-ons ($120+)',
      speed: 'Average TTFB: 890ms'
    },
    { 
      name: 'SiteGround', 
      accent: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
      logoBg: 'bg-emerald-600',
      initial: 'S',
      trap: 'Expensive $29.99/mo Renewals',
      speed: 'Average TTFB: 410ms'
    },
    { 
      name: 'HostGator', 
      accent: 'border-green-500/50 bg-green-500/10 text-green-600 dark:text-green-300',
      logoBg: 'bg-green-600',
      initial: 'HG',
      trap: 'Shared Server CPU Bottlenecks',
      speed: 'Average TTFB: 1100ms'
    },
    { 
      name: 'A2 Hosting', 
      accent: 'border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-300',
      logoBg: 'bg-amber-600',
      initial: 'A2',
      trap: 'Confusing Tier Features',
      speed: 'Average TTFB: 580ms'
    },
  ];

  return (
    <div 
      id="hero-dashboard-container"
      className="relative w-full max-w-2xl mx-auto lg:max-w-none group"
    >
      {/* Subtle Ambient Background Glow */}
      <div 
        className="absolute -inset-1.5 bg-blue-600 blur-xl opacity-75 dark:opacity-50 group-hover:opacity-100 transition duration-700 pointer-events-none"
        aria-hidden="true"
      />

      {/* Laptop / Video Player Frame Container */}
      <div 
        id="hero-laptop-frame"
        className="relative bg-slate-900 dark:bg-[#12151B] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 shadow-2xl border border-slate-700/60 dark:border-[#2A303A] flex flex-col"
      >
        {/* Top Control Bezel */}
        <div className="flex items-center justify-between px-2 sm:px-3 py-1.5 border-b border-slate-800 dark:border-[#2A303A] text-[11px] text-slate-400 dark:text-[#7D8796]">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-medium text-slate-300 dark:text-[#F4F7FB] hidden sm:inline">
              {viewMode === 'video' ? 'Interactive Video • The Hosting Dilemma' : 'AI Live Dashboard'}
            </span>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1 bg-slate-800/80 dark:bg-[#181C23] p-0.5 rounded-lg border border-slate-700/60 dark:border-[#2A303A]">
            <button
              type="button"
              onClick={() => {
                setViewMode('video');
                setIsPlaying(true);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1 ${
                viewMode === 'video'
                  ? 'bg-blue-600 dark:bg-[#3979F5] text-white shadow-xs'
                  : 'text-slate-400 dark:text-[#7D8796] hover:text-slate-200 dark:hover:text-[#F4F7FB]'
              }`}
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Video Simulation</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('dashboard')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1 ${
                viewMode === 'dashboard'
                  ? 'bg-blue-600 dark:bg-[#3979F5] text-white shadow-xs'
                  : 'text-slate-400 dark:text-[#7D8796] hover:text-slate-200 dark:hover:text-[#F4F7FB]'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>Specs View</span>
            </button>
          </div>
        </div>

        {/* Video Surface Container */}
        <div className="bg-slate-950 dark:bg-[#0F1115] text-white rounded-xl overflow-hidden mt-2 border border-slate-800 dark:border-[#2A303A] relative min-h-[380px] sm:min-h-[430px] flex flex-col justify-between">
          
          {viewMode === 'video' ? (
            <>
              {/* VIDEO SIMULATION VIEWPORT */}
              <div className="relative flex-1 p-3.5 sm:p-5 flex flex-col justify-between overflow-hidden">
                
                {/* Top Video Phase Status Banner */}
                <div className="flex items-center justify-between gap-2 z-20">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                    </span>
                    <span className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-slate-300 dark:text-[#AAB4C2]">
                      {videoPhase === 0 && (
                        <span>
                          Scene <span className="font-['Inter',sans-serif] font-medium">1</span>: The Confusing Market (<span className="font-['Inter',sans-serif] font-medium">300</span>+ Hosts)
                        </span>
                      )}
                      {videoPhase === 1 && (
                        <span>
                          Scene <span className="font-['Inter',sans-serif] font-medium">2</span>: AI Neural Evaluation in Action
                        </span>
                      )}
                      {videoPhase === 2 && (
                        <span>
                          Scene <span className="font-['Inter',sans-serif] font-medium">3</span>: Clear Unbiased Match Generated
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1.5 rounded-lg bg-slate-900 dark:bg-[#181C23] border border-slate-700 dark:border-[#2A303A] text-slate-300 dark:text-[#C7CDD6] hover:text-white dark:hover:text-[#F4F7FB] transition-colors"
                      title={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVideoPhase(0)}
                      className="p-1.5 rounded-lg bg-slate-900 dark:bg-[#181C23] border border-slate-700 dark:border-[#2A303A] text-slate-300 dark:text-[#C7CDD6] hover:text-white dark:hover:text-[#F4F7FB] transition-colors"
                      title="Restart Video"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* SCENE 0: THE CONFUSED BUYER & FLOATING HOSTING LOGOS (MATCHING USER VIDEO) */}
                <AnimatePresence mode="wait">
                  {videoPhase === 0 && (
                    <motion.div 
                      key="dilemma-scene"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4 }}
                      className="relative my-auto flex flex-col items-center justify-center text-center py-2"
                    >
                      {/* Floating Blue Question Mark with Animated Glow */}
                      <motion.div 
                        animate={{ y: [-4, 4, -4] }}
                        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                        className="relative z-10 mb-2"
                      >
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-600 to-indigo-500 text-white font-medium text-lg sm:text-xl flex items-center justify-center shadow-lg shadow-blue-500/40 border border-blue-400/50">
                          ?
                        </div>
                      </motion.div>

                      {/* 6 Floating Brand Badges Around Character (Responsive 2-col or 3-col Grid) */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full max-w-lg mb-3 z-10">
                        {hostingBrands.map((brand, idx) => (
                          <motion.button
                            key={brand.name}
                            type="button"
                            onClick={() => setSelectedBrand(selectedBrand === brand.name ? null : brand.name)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            animate={{
                              y: [0, (idx % 2 === 0 ? -3 : 3), 0]
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 2.5 + (idx * 0.3),
                              ease: "easeInOut"
                            }}
                            className={`p-2 rounded-xl border dark:border-[#2A303A] text-left transition-all duration-200 shadow-sm backdrop-blur-xs flex items-center gap-2 ${brand.accent} ${
                              selectedBrand === brand.name ? 'ring-2 ring-blue-400 dark:ring-[#3979F5] bg-slate-900/90 dark:bg-[#1D222B]' : 'bg-slate-900/60 dark:bg-[#181C23]'
                            }`}
                          >
                            <div className={`w-6 h-6 rounded-lg ${brand.logoBg} text-white font-medium text-[10px] flex items-center justify-center shrink-0 shadow-2xs`}>
                              {brand.initial}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-medium truncate leading-tight dark:text-[#F4F7FB]">{brand.name}</div>
                              <div className="text-[9px] opacity-75 truncate dark:text-[#AAB4C2]">
                                {brand.speed.split(/(\d+ms)/g).map((part, pIdx) =>
                                  /\d/.test(part) ? (
                                    <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                                  ) : (
                                    <span key={pIdx}>{part}</span>
                                  )
                                )}
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      {/* Central Avatar: Confused Person with Glasses Graphic */}
                      <div className="relative flex flex-col items-center">
                        {/* <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-slate-800 via-slate-700 to-slate-800 dark:from-[#1D222B] dark:via-[#181C23] dark:to-[#1D222B] border-2 border-slate-600 dark:border-[#2A303A] flex items-center justify-center shadow-xl overflow-hidden">
                          
                          <div className="text-3xl sm:text-4xl select-none animate-bounce-subtle">
                            🤔
                          </div>
                        </div> */}

                        {/* Speech Bubble Tag */}
                        <div className="mt-2.5 bg-rose-500/20 dark:bg-[#181C23] border border-rose-500/40 dark:border-[#F87171]/40 text-rose-300 dark:text-[#F87171] text-xs font-medium px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 dark:text-[#F87171]" />
                          <span>Which host won't double my renewal price?</span>
                        </div>
                      </div>

                      {/* Selected Brand Quick Warning Card (if clicked) */}
                      {selectedBrand && (
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2.5 p-2 bg-slate-900/95 dark:bg-[#181C23] border border-amber-500/40 dark:border-[#F5B14C]/40 rounded-lg text-[11px] text-amber-300 dark:text-[#F5B14C] flex items-center gap-2 max-w-sm"
                        >
                          <Flame className="w-4 h-4 text-amber-400 dark:text-[#F5B14C] shrink-0" />
                          <span>
                            <strong className="font-medium">{selectedBrand}:</strong>{' '}
                            {hostingBrands.find(b => b.name === selectedBrand)?.trap.split(/(\d+%?|\$\d+[\w+]*)/g).map((part, pIdx) =>
                              /\d/.test(part) ? (
                                <span key={pIdx} className="font-['Inter',sans-serif] font-medium">{part}</span>
                              ) : (
                                <span key={pIdx}>{part}</span>
                              )
                            )}
                          </span>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {/* SCENE 1: AI NEURAL PROCESSING */}
                  {videoPhase === 1 && (
                    <motion.div 
                      key="analyzing-scene"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4 }}
                      className="relative my-auto flex flex-col items-center justify-center text-center py-4 space-y-4"
                    >
                      <div className="relative">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-purple-500/30">
                          <Cpu className="w-8 h-8 sm:w-10 sm:h-10 animate-pulse" />
                        </div>
                        <span className="absolute -top-1 -right-1 flex h-4 w-4">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
                        </span>
                      </div>

                      <div className="space-y-1 max-w-md">
                        <h4 className="text-base sm:text-lg font-medium text-white dark:text-[#F4F7FB]">
                          AI Filtering <span className="font-['Inter',sans-serif] font-medium">320</span>+ Plans in Real-Time
                        </h4>
                        <p className="text-xs text-slate-400 dark:text-[#AAB4C2] leading-relaxed">
                          Checking NVMe server speeds, TTFB benchmarks, hidden renewal clauses, and real user uptime.
                        </p>
                      </div>

                      <div className="w-full max-w-xs space-y-2">
                        <div className="flex justify-between text-[11px] font-medium text-slate-300 dark:text-[#C7CDD6]">
                          <span className="flex items-center gap-1 text-blue-400 dark:text-[#3979F5]">
                            <Sparkles className="w-3 h-3" /> Simulating <span className="font-['Inter',sans-serif] font-medium">50</span>K visitor concurrency...
                          </span>
                          <span className="text-emerald-400 dark:text-[#34D399] font-medium font-['Inter',sans-serif]">94%</span>
                        </div>
                        <div className="w-full bg-slate-800 dark:bg-[#181C23] rounded-full h-2 overflow-hidden">
                          <div className="bg-blue-500 to-emerald-400 h-full w-[94%] rounded-full animate-pulse" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* SCENE 2: WINNING MATCH GENERATED */}
                  {videoPhase === 2 && (
                    <motion.div 
                      key="matched-scene"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4 }}
                      className="relative my-auto flex flex-col justify-center py-1 space-y-3"
                    >
                      {/* Top Match Card Banner */}
                      <div className="bg-blue-950 border border-blue-500/40 dark:border-[#3979F5]/40 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-600 dark:bg-[#3979F5] text-white flex items-center justify-center shadow-md shadow-blue-500/40 shrink-0">
                            <ShieldCheck className="w-6 h-6" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-medium text-white dark:text-[#F4F7FB]">Top Recommended Plan</span>
                              <span className="text-[10px] font-medium font-['Inter',sans-serif] px-2 py-0.5 rounded-full bg-emerald-500/20 dark:bg-[#181C23] text-emerald-400 dark:text-[#34D399] border border-emerald-500/30 dark:border-[#34D399]/30 whitespace-nowrap">
                                9.8 / 10 Match
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-300 dark:text-[#AAB4C2] mt-0.5">
                              Shared Cloud NVMe • Locked-in Renewal Rate
                            </div>
                          </div>
                        </div>

                        <div className="text-left sm:text-right shrink-0">
                          <div className="text-sm sm:text-base font-medium font-['Inter',sans-serif] text-emerald-400 dark:text-[#34D399]">
                            {formatPrice(35)}/yr
                          </div>
                          <div className="text-[10px] text-slate-400 dark:text-[#7D8796]">
                            Saves <span className="font-['Inter',sans-serif] font-medium">{formatPrice(95)}</span> vs rivals
                          </div>
                        </div>
                      </div>

                      {/* 3 Metric Pills */}
                      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                        <div className="p-2 rounded-lg bg-slate-900/90 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                          <div className="text-slate-400 dark:text-[#7D8796] text-[10px]">Speed Score</div>
                          <div className="font-medium font-['Inter',sans-serif] text-blue-400 dark:text-[#3979F5] mt-0.5">99.4% (310ms)</div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-900/90 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                          <div className="text-slate-400 dark:text-[#7D8796] text-[10px]">Uptime SLA</div>
                          <div className="font-medium font-['Inter',sans-serif] text-emerald-400 dark:text-[#34D399] mt-0.5">99.98% Real</div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-900/90 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                          <div className="text-slate-400 dark:text-[#7D8796] text-[10px]">Hidden Fees</div>
                          <div className="font-medium font-['Inter',sans-serif] text-slate-200 dark:text-[#F4F7FB] mt-0.5">Zero ($0.00)</div>
                        </div>
                      </div>

                      {/* Action Prompt */}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-slate-300 dark:text-[#AAB4C2] font-medium flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-[#34D399]" />
                          Full <span className="font-['Inter',sans-serif] font-medium">48</span>-Host Benchmark Ready
                        </span>
                        <button
                          type="button"
                          onClick={onOpenReport}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 shadow-sm transition-all hover:scale-105"
                        >
                          <span>View Full Report</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* BOTTOM VIDEO SCRUB / TIMELINE BAR */}
                <div className="pt-2 border-t border-slate-800/80 dark:border-[#2A303A]">
                  <div className="grid grid-cols-3 gap-2 mb-1.5">
                    {[
                      { step: 0, label: '1. The Dilemma' },
                      { step: 1, label: '2. AI Engine' },
                      { step: 2, label: '3. Perfect Match' },
                    ].map((phase) => (
                      <button
                        key={phase.step}
                        type="button"
                        onClick={() => {
                          setVideoPhase(phase.step);
                          setIsPlaying(false);
                        }}
                        className={`text-left text-[10px] font-medium transition-colors flex items-center gap-1.5 ${
                          videoPhase === phase.step
                            ? 'text-blue-400 dark:text-[#3979F5]'
                            : 'text-slate-500 dark:text-[#7D8796] hover:text-slate-300 dark:hover:text-[#C7CDD6]'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          videoPhase === phase.step ? 'bg-blue-400 dark:bg-[#3979F5] animate-ping' : 'bg-slate-700 dark:bg-[#2A303A]'
                        }`} />
                        <span className="truncate">
                          <span className="font-['Inter',sans-serif] font-medium">{phase.step + 1}</span>. {phase.label.substring(3)}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Scrub Line */}
                  <div className="w-full bg-slate-800 dark:bg-[#181C23] rounded-full h-1 overflow-hidden">
                    <motion.div 
                      className="bg-blue-500 dark:bg-[#3979F5] h-full rounded-full"
                      animate={{
                        width: videoPhase === 0 ? '33%' : videoPhase === 1 ? '66%' : '100%'
                      }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

              </div>
            </>
          ) : (
            /* STATIC DASHBOARD SPEC VIEW */
            <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 dark:border-[#2A303A]">
                  <div>
                    <h4 className="text-sm font-medium text-white dark:text-[#F4F7FB]">Full Provider Performance Specs</h4>
                    <p className="text-[11px] text-slate-400 dark:text-[#7D8796]">Continuous 24/7 synthetic load testing</p>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-950 dark:bg-[#181C23] text-emerald-400 dark:text-[#34D399] border border-emerald-800 dark:border-[#34D399]/40">
                    Live Telemetry
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                    <div className="text-slate-400 dark:text-[#7D8796] text-[10px]">Confidence Index</div>
                    <div className="text-base font-medium font-['Inter',sans-serif] text-white dark:text-[#F4F7FB] mt-0.5">9.8 / 10</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A]">
                    <div className="text-slate-400 dark:text-[#7D8796] text-[10px]">Est. Yearly Cost</div>
                    <div className="text-base font-medium font-['Inter',sans-serif] text-emerald-400 dark:text-[#34D399] mt-0.5">{formatPrice(35)}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 dark:bg-[#181C23] border border-slate-800 dark:border-[#2A303A] col-span-2 sm:col-span-1">
                    <div className="text-slate-400 dark:text-[#7D8796] text-[10px]">3-Year Savings</div>
                    <div className="text-base font-medium font-['Inter',sans-serif] text-blue-400 dark:text-[#3979F5] mt-0.5">{formatPrice(95)}</div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-blue-950/40 dark:bg-[#181C23] border border-blue-800/60 dark:border-[#2A303A] rounded-xl flex items-center justify-between">
                <span className="text-xs text-blue-200 dark:text-[#C7CDD6]">Want custom parameters for your project?</span>
                <button
                  type="button"
                  onClick={onStartAnalysis}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 shadow-xs"
                >
                  <span>Start Analysis</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Laptop Stand Detail */}
        <div className="w-24 sm:w-32 h-1 bg-slate-700/80 dark:bg-[#2A303A] rounded-b-md mx-auto -mt-0.5" />
      </div>
    </div>
  );
};

