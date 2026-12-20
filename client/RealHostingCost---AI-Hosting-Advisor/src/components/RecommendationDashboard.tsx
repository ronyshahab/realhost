import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Star, 
  FileText, 
  Download, 
  DollarSign, 
  Sliders, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink,
  Layers,
  ArrowRight,
  Server,
  Activity,
  Globe,
  HardDrive,
  Cpu,
  Clock,
  RefreshCw,
  Award,
  AlertCircle,
  BarChart3,
  Check,
  ChevronRight,
  Database,
  Radio,
  SlidersHorizontal,
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCurrency } from '../context/CurrencyContext';

interface RecommendationDashboardProps {
  onOpenReport: () => void;
  onOpenCompare: () => void;
}

export const RecommendationDashboard: React.FC<RecommendationDashboardProps> = ({ 
  onOpenReport,
  onOpenCompare 
}) => {
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState<'overview' | 'cost' | 'comparison' | 'performance' | 'growth' | 'download'>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('Just now');

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated('Updated a moment ago');
    }, 800);
  };

  const primaryTabs = [
    { id: 'overview', label: 'Executive Overview', icon: Layers, badge: 'Active' },
    { id: 'cost', label: 'Cost & Savings Ledger', icon: DollarSign, badge: '75% OFF' },
    { id: 'performance', label: 'Speed & Latency Telemetry', icon: Zap, badge: '182ms' },
    { id: 'growth', label: '3-Year Growth Roadmap', icon: TrendingUp, badge: 'Scalable' },
  ];

  const secondaryTabs = [
    { id: 'comparison', label: 'Compare 5 Stacks', icon: Sliders, badge: 'Side-by-side' },
    { id: 'download', label: 'Export PDF Audit', icon: Download, badge: 'Report' },
  ];

  return (
    <section 
      id="recommendation-dashboard-section"
      className="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] border-b border-slate-100 dark:border-[#2A303A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/80 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium uppercase tracking-wider mb-1.5">
            <span>AI Verified Match Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight">
            Your Personalized Hosting Recommendation
          </h2>
        </div>

        {/* Big SaaS Dashboard Frame */}
        <div 
          id="recommendation-dashboard-card"
          className="bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200/90 dark:border-[#2A303A] overflow-hidden"
        >
          {/* TOP APP WINDOW BAR */}
          <div className="bg-slate-100/90 dark:bg-[#12151B] border-b border-slate-200/80 dark:border-[#2A303A] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* macOS Window Controls */}
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/30" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/30" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/30" />
              </div>
              <div className="h-4 w-px bg-slate-300 dark:bg-[#2A303A] mx-1 hidden sm:block" />
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#C7CDD6]">
                <Radio className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] animate-pulse" />
                <span className="font-medium text-slate-900 dark:text-[#F4F7FB]">Live AI Decision Matrix</span>
                <span className="text-slate-400 dark:text-[#7D8796] hidden md:inline">|</span>
                <span className="text-slate-500 dark:text-[#7D8796] hidden md:inline">Evaluated <span className="font-['Inter',sans-serif] font-medium">320</span>+ Cloud Datasets</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#1D222B] border border-emerald-200 dark:border-[#34D399]/40 text-emerald-700 dark:text-[#34D399] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" /> <span className="font-['Inter',sans-serif] font-medium">97%</span> Match Score
              </span>
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-[#1D222B] hover:bg-slate-300/70 dark:hover:bg-[#2A303A] text-slate-700 dark:text-[#C7CDD6] transition-colors cursor-pointer"
                title="Recalculate AI Score"
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-blue-500 dark:text-[#3979F5]' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            
            {/* LEFT SIDEBAR (CSS Selector 1 Target) */}
            <div className="lg:col-span-3 bg-slate-50/90 dark:bg-[#12151B] border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-[#2A303A] p-4 sm:p-5 flex flex-col justify-between space-y-4 sm:space-y-6">
              
              <div className="space-y-5">
                {/* Workspace Header */}
                <div className="flex items-center gap-2.5 px-2 py-1">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-[#3979F5] dark:to-blue-700 text-white flex items-center justify-center shadow-sm">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-900 dark:text-[#F4F7FB] uppercase tracking-wider">
                      Advisor Console
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-[#7D8796] font-mono">
                      v2.8.4 • Auto-Tuned
                    </div>
                  </div>
                </div>

                {/* Primary Navigation */}
                <div className="space-y-1">
                  <div className="px-3 py-1 text-[10px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider">
                    Core Analysis
                  </div>

                  {primaryTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`rec-tab-${tab.id}`}
                        type="button"
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all text-left group relative cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 dark:bg-[#3979F5] text-white shadow-md shadow-blue-500/20'
                            : 'text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-200/60 dark:hover:bg-[#1D222B]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-500 dark:text-[#7D8796]'}`} />
                          <span className="truncate">{tab.label}</span>
                        </div>
                        {isActive ? (
                          <motion.span 
                            layoutId="active-indicator"
                            className="w-1.5 h-1.5 rounded-full bg-white shrink-0 animate-pulse shadow-xs" 
                          />
                        ) : (
                          <span className="text-[10px] font-mono text-slate-400 dark:text-[#7D8796] opacity-0 group-hover:opacity-100 transition-opacity">
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Secondary Actions */}
                <div className="space-y-1 pt-2 border-t border-slate-200/70 dark:border-[#2A303A]">
                  <div className="px-3 py-1 text-[10px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider">
                    Exploration & Tools
                  </div>

                  {secondaryTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        id={`rec-tab-${tab.id}`}
                        type="button"
                        onClick={() => {
                          if (tab.id === 'comparison') onOpenCompare();
                          if (tab.id === 'download') onOpenReport();
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-200/60 dark:hover:bg-[#1D222B] transition-colors text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 text-slate-500 dark:text-[#7D8796] group-hover:text-blue-500 dark:group-hover:text-[#3979F5] transition-colors shrink-0" />
                          <span className="truncate">{tab.label}</span>
                        </div>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-[#1D222B] text-slate-600 dark:text-[#7D8796] group-hover:bg-blue-100 dark:group-hover:bg-[#181C23] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] transition-colors">
                          {tab.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* RIGHT MAIN PANEL (CSS Selector 2 Target) */}
            <div className="lg:col-span-9 p-5 sm:p-7 md:p-8 flex flex-col justify-between space-y-6 bg-white dark:bg-[#181C23]">
              
              {/* Dashboard Subheader / Context Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-[#2A303A] gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB] flex items-center gap-2">
                    {activeTab === 'overview' && 'Executive Recommendation Summary'}
                    {activeTab === 'cost' && 'Full 3-Year Transparent Cost Ledger'}
                    {activeTab === 'performance' && 'Real-World Performance & Regional TTFB'}
                    {activeTab === 'growth' && 'Scalability & Zero-Downtime Migration Pathway'}
                  </h3>
                  <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                    Calculated for WordPress & Web Application Stacks • {lastUpdated}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#1D222B] text-slate-600 dark:text-[#C7CDD6] border border-slate-200/80 dark:border-[#2A303A]">
                    Engine: <strong className="text-blue-600 dark:text-[#3979F5]">Hostinger #1</strong>
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                
                {/* 1. OVERVIEW VIEW */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* TOP ROW: 4 Primary Metrics with dynamic cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                      
                      {/* 1. Recommended Provider */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs relative overflow-hidden group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796] uppercase tracking-wide">Top Match</span>
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-purple-100 dark:bg-[#181C23] text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40">
                            #1 Choice
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-purple-600 text-white font-medium text-base flex items-center justify-center shadow-sm">
                            H
                          </div>
                          <div>
                            <span className="text-lg sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB] block">Hostinger</span>
                            <span className="text-[10px] text-slate-400 dark:text-[#7D8796] block font-normal">Premium Shared</span>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-500">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <span className="text-[11px] font-medium text-slate-700 dark:text-[#C7CDD6] font-['Inter',sans-serif]">4.8/5</span>
                          <span className="text-[10px] text-slate-400 dark:text-[#7D8796] font-medium font-['Inter',sans-serif]">(12,356)</span>
                        </div>
                      </motion.div>

                      {/* 2. Perfect Plan */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796] uppercase tracking-wide">Perfect Plan</span>
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-[#181C23] text-blue-700 dark:text-[#3979F5] border border-blue-200 dark:border-[#2A303A]">
                            Optimized
                          </span>
                        </div>
                        <div className="mt-2 text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                          Shared Starter
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          <span className="text-[10px] font-medium text-blue-600 dark:text-[#3979F5] bg-blue-50 dark:bg-[#181C23] px-2 py-0.5 rounded border border-blue-200/60 dark:border-[#2A303A]">
                            <span className="font-['Inter',sans-serif] font-medium">100</span> Sites
                          </span>
                          <span className="text-[10px] font-medium text-emerald-600 dark:text-[#34D399] bg-emerald-50 dark:bg-[#181C23] px-2 py-0.5 rounded border border-emerald-200/60 dark:border-[#2A303A]">
                            <span className="font-['Inter',sans-serif] font-medium">50</span>GB NVMe
                          </span>
                        </div>
                      </motion.div>

                      {/* 3. AI Match Score */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs flex items-center justify-between"
                      >
                        <div>
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796] uppercase tracking-wide">AI Match Score</span>
                          <div className="mt-1 text-2xl sm:text-3xl font-medium text-emerald-600 dark:text-[#34D399] font-['Inter',sans-serif] tracking-tight">
                            97%
                          </div>
                          <span className="text-[10px] font-medium text-emerald-700 dark:text-[#34D399] bg-emerald-100 dark:bg-[#181C23] px-2 py-0.5 rounded-full border border-emerald-200 dark:border-[#2A303A]">
                            Near Perfect
                          </span>
                        </div>
                        <div className="w-13 h-13 relative flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <path
                              className="text-slate-200 dark:text-[#2A303A]"
                              strokeWidth="3.5"
                              stroke="currentColor"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <motion.path
                              className="text-emerald-500 dark:text-[#34D399]"
                              strokeDasharray="97, 100"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              stroke="currentColor"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                            />
                          </svg>
                          <Sparkles className="w-4 h-4 text-emerald-500 dark:text-[#34D399] absolute" />
                        </div>
                      </motion.div>

                      {/* 4. Estimated Yearly Cost */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796] uppercase tracking-wide">Year 1 Total</span>
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-[#181C23] text-emerald-700 dark:text-[#34D399] border border-emerald-200 dark:border-[#2A303A] font-['Inter',sans-serif]">
                            75% OFF
                          </span>
                        </div>
                        <div className="mt-1 text-2xl sm:text-3xl font-medium text-emerald-600 dark:text-[#34D399] tracking-tight font-['Inter',sans-serif]">
                          {formatPrice(35)}
                        </div>
                        <span className="mt-1 inline-block text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">
                          Includes free domain & SSL
                        </span>
                      </motion.div>

                    </div>

                    {/* SECONDARY ROW: 5 Supporting Metrics */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
                      
                      <div className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-xl p-3.5 transition-all hover:border-emerald-500/50">
                        <span className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">Potential Savings</span>
                        <div className="text-base sm:text-lg font-medium text-emerald-600 dark:text-[#34D399] mt-0.5 font-['Inter',sans-serif]">
                          {formatPrice(95)}
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-[#7D8796]">vs other competitors</span>
                      </div>

                      <div className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-xl p-3.5 transition-all hover:border-blue-500/50">
                        <span className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">Uptime Score</span>
                        <div className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB] mt-0.5 font-['Inter',sans-serif]">
                          99.98%
                        </div>
                        <span className="text-[10px] text-emerald-500 dark:text-[#34D399] font-medium font-['Inter',sans-serif]">Reliable 365D avg</span>
                      </div>

                      <div className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-xl p-3.5 transition-all hover:border-blue-500/50">
                        <span className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">Speed Score</span>
                        <div className="text-base sm:text-lg font-medium text-blue-600 dark:text-[#3979F5] mt-0.5 font-['Inter',sans-serif]">
                          98/100
                        </div>
                        <span className="text-[10px] text-blue-500 dark:text-[#3979F5] font-normal">LiteSpeed Powered</span>
                      </div>

                      <div className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-xl p-3.5 transition-all hover:border-amber-500/50">
                        <span className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">Money Back</span>
                        <div className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                          <span className="font-['Inter',sans-serif]">30</span> Days
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-[#7D8796]">Full Refund</span>
                      </div>

                      <div className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-xl p-3.5 col-span-2 sm:col-span-1 transition-all hover:border-purple-500/50">
                        <span className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">Support Quality</span>
                        <div className="text-base sm:text-lg font-medium text-purple-600 dark:text-purple-300 mt-0.5 font-['Inter',sans-serif]">
                          24/7/365
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-[#7D8796]">Live Chat + AI</span>
                      </div>

                    </div>

                    {/* AI Feature Validation Checklist */}
                    <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-[#12151B] border border-slate-200/80 dark:border-[#2A303A]">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] uppercase tracking-wider">
                          Key Advantages Verified by Algorithm
                        </span>
                        <span className="text-[11px] text-blue-600 dark:text-[#3979F5] font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-blue-600 dark:text-[#3979F5]" /> All <span className="font-['Inter',sans-serif] font-medium">5</span> Criteria Satisfied
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="flex items-center gap-2 text-slate-700 dark:text-[#C7CDD6]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                          <span>NVMe Gen<span className="font-['Inter',sans-serif] font-medium">4</span> Solid State Drive</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-700 dark:text-[#C7CDD6]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                          <span>Global Cloudflare Edge CDN</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-700 dark:text-[#C7CDD6]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                          <span><span className="font-['Inter',sans-serif] font-medium">1</span>-Click WordPress Auto Installer</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. COST BREAKDOWN VIEW */}
                {activeTab === 'cost' && (
                  <motion.div
                    key="tab-cost"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Cost Summary Header Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <motion.div 
                        whileHover={{ y: -2 }}
                        className="bg-emerald-50/70 dark:bg-[#1D222B] border border-emerald-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-emerald-800 dark:text-[#34D399] uppercase tracking-wide">Year 1 Initial Cost</span>
                          <span className="text-[10px] font-medium px-2 py-0.5 bg-emerald-200/70 dark:bg-[#181C23] text-emerald-800 dark:text-[#34D399] border border-emerald-200 dark:border-[#2A303A] rounded-full font-['Inter',sans-serif]">75% OFF</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-medium text-emerald-700 dark:text-[#34D399] mt-2 font-['Inter',sans-serif]">
                          {formatPrice(35)}
                        </div>
                        <span className="text-[11px] text-emerald-600 dark:text-[#34D399] mt-1 block">Full <span className="font-['Inter',sans-serif] font-medium">12</span>-Month Access</span>
                      </motion.div>

                      <motion.div 
                        whileHover={{ y: -2 }}
                        className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-600 dark:text-[#C7CDD6] uppercase tracking-wide">Renewal Rate (Yr 2+)</span>
                          <span className="text-[10px] font-medium px-2 py-0.5 bg-slate-200 dark:bg-[#181C23] text-slate-600 dark:text-[#7D8796] border border-slate-300 dark:border-[#2A303A] rounded-full">Capped</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2 font-['Inter',sans-serif]">
                          {formatPrice(89)}<span className="text-xs font-normal text-slate-500 dark:text-[#7D8796] font-['Manrope',sans-serif]">/yr</span>
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block">Transparent price guarantee</span>
                      </motion.div>

                      <motion.div 
                        whileHover={{ y: -2 }}
                        className="bg-blue-50/70 dark:bg-[#1D222B] border border-blue-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-blue-800 dark:text-[#3979F5] uppercase tracking-wide"><span className="font-['Inter',sans-serif] font-medium">3</span>-Year Projected Total</span>
                          <span className="text-[10px] font-medium px-2 py-0.5 bg-blue-200/70 dark:bg-[#181C23] text-blue-800 dark:text-[#3979F5] border border-blue-200 dark:border-[#2A303A] rounded-full">Saved <span className="font-['Inter',sans-serif]">{formatPrice(95)}</span></span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-medium text-blue-700 dark:text-[#3979F5] mt-2 font-['Inter',sans-serif]">
                          {formatPrice(213)}
                        </div>
                        <span className="text-[11px] text-blue-600 dark:text-[#3979F5] mt-1 block">vs <span className="font-['Inter',sans-serif] font-medium">{formatPrice(308)}</span> industry avg</span>
                      </motion.div>
                    </div>

                    {/* Transparent Itemized Ledger */}
                    <div className="bg-slate-50/60 dark:bg-[#12151B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-200/70 dark:border-[#2A303A]">
                        <span className="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] uppercase tracking-wider">
                          Itemized Transparency Audit
                        </span>
                        <span className="text-[11px] text-emerald-600 dark:text-[#34D399] font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" /> <span className="font-['Inter',sans-serif] font-medium">100%</span> Free of Hidden Surcharges
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {[
                          { item: 'High-Performance Web Hosting Core (12 Mo)', cost: formatPrice(35), note: 'Includes NVMe SSD & Unmetered Bandwidth', badge: 'Included' },
                          { item: 'Let’s Encrypt Wildcard SSL Certificates', cost: 'FREE', note: 'Normally $49/yr on competitors', badge: 'Lifetime Free' },
                          { item: 'Custom Domain Registration (.com, .org, .net)', cost: 'FREE (Yr 1)', note: 'Includes WHOIS Privacy Guard', badge: 'Free Year 1' },
                          { item: 'Daily Automated Cloud Backups + 1-Click Restore', cost: 'FREE', note: 'Retains 30 rollback snapshots', badge: 'Included' },
                          { item: 'Custom Professional Email Accounts (@yourdomain)', cost: 'FREE (100 Accounts)', note: '50GB Storage allocation', badge: 'Included' },
                        ].map((row, i) => (
                          <motion.div 
                            key={i} 
                            whileHover={{ x: 3 }}
                            className="flex flex-col xs:flex-row xs:items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#1D222B] border border-slate-200/60 dark:border-[#2A303A] text-xs transition-colors gap-2"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="font-medium text-slate-900 dark:text-[#F4F7FB] block truncate">{row.item}</span>
                              <span className="text-[10px] text-slate-500 dark:text-[#7D8796] block">{row.note}</span>
                            </div>
                            <div className="flex items-center justify-between xs:justify-end gap-2 shrink-0">
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 dark:bg-[#181C23] text-emerald-700 dark:text-[#34D399] border border-emerald-200/60 dark:border-[#2A303A]">
                                {row.badge}
                              </span>
                              <span className="font-['Inter',sans-serif] font-medium text-slate-900 dark:text-[#F4F7FB] min-w-[70px] text-right">
                                {row.cost}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. PERFORMANCE INSIGHTS VIEW */}
                {activeTab === 'performance' && (
                  <motion.div
                    key="tab-performance"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Performance Metrics Hero Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      
                      <div className="bg-blue-50/70 dark:bg-[#1D222B] border border-blue-200/70 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-blue-600 dark:text-[#3979F5]">
                          <Activity className="w-4 h-4 text-blue-600 dark:text-[#3979F5]" />
                          <span className="text-xs font-medium uppercase tracking-wider">Global TTFB</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2 font-['Inter',sans-serif]">
                          182ms
                        </div>
                        <span className="text-[11px] text-emerald-600 dark:text-[#34D399] mt-1 block font-medium"><span className="font-['Inter',sans-serif] font-medium">3.2</span>x faster than Apache avg</span>
                      </div>

                      <div className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-slate-600 dark:text-[#C7CDD6]">
                          <Cpu className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                          <span className="text-xs font-medium uppercase tracking-wider">Web Server</span>
                        </div>
                        <div className="text-xl sm:text-2xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2">
                          LiteSpeed
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block font-normal">LSCache + Object Cache Pro</span>
                      </div>

                      <div className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-slate-600 dark:text-[#C7CDD6]">
                          <Clock className="w-4 h-4 text-emerald-500 dark:text-[#34D399]" />
                          <span className="text-xs font-medium uppercase tracking-wider">Historical Uptime</span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-medium text-emerald-600 dark:text-[#34D399] mt-2 font-['Inter',sans-serif]">
                          99.98%
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block">Past <span className="font-['Inter',sans-serif] font-medium">365</span> Days Verified</span>
                      </div>

                      <div className="bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-slate-600 dark:text-[#C7CDD6]">
                          <Globe className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                          <span className="text-xs font-medium uppercase tracking-wider">Edge CDN</span>
                        </div>
                        <div className="text-xl sm:text-2xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2">
                          Cloudflare
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block"><span className="font-['Inter',sans-serif] font-medium">300</span>+ PoPs Worldwide</span>
                      </div>

                    </div>

                    {/* Regional Latency Benchmark Grid */}
                    <div className="bg-slate-50/60 dark:bg-[#12151B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-200/70 dark:border-[#2A303A]">
                        <span className="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] uppercase tracking-wider">
                          Real-World Regional Response Time
                        </span>
                        <span className="text-[11px] text-blue-600 dark:text-[#3979F5] font-medium">
                          Tested Across <span className="font-['Inter',sans-serif] font-medium">6</span> Continents
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                          { location: 'North America (US-East / Ashburn)', latency: '24ms', rating: 'Ultra Fast' },
                          { location: 'Europe (Frankfurt / London)', latency: '18ms', rating: 'Ultra Fast' },
                          { location: 'Asia-Pacific (Singapore / Tokyo)', latency: '38ms', rating: 'Fast' },
                          { location: 'South America (São Paulo)', latency: '72ms', rating: 'Optimal' },
                          { location: 'Australia (Sydney)', latency: '49ms', rating: 'Fast' },
                          { location: 'India (Mumbai)', latency: '28ms', rating: 'Ultra Fast' },
                        ].map((loc, i) => (
                          <motion.div 
                            key={i} 
                            whileHover={{ scale: 1.02 }}
                            className="p-3 rounded-xl bg-white dark:bg-[#1D222B] border border-slate-200/60 dark:border-[#2A303A] flex items-center justify-between shadow-2xs"
                          >
                            <div className="min-w-0 pr-2">
                              <span className="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] block truncate">{loc.location}</span>
                              <span className="text-[10px] text-emerald-600 dark:text-[#34D399] font-medium">{loc.rating}</span>
                            </div>
                            <span className="font-['Inter',sans-serif] text-xs font-medium text-blue-600 dark:text-[#3979F5] bg-blue-50 dark:bg-[#181C23] px-2 py-0.5 rounded border border-blue-100 dark:border-[#2A303A]">
                              {loc.latency}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. GROWTH ROADMAP VIEW */}
                {activeTab === 'growth' && (
                  <motion.div
                    key="tab-growth"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Header Banner */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-[#1D222B] dark:to-[#181C23] border border-blue-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-medium text-blue-800 dark:text-[#3979F5] uppercase tracking-wide flex items-center gap-1.5">
                          <TrendingUp className="w-4 h-4 text-blue-800 dark:text-[#3979F5]" /> <span className="font-['Inter',sans-serif] font-medium">3</span>-Stage Scaling Architecture
                        </span>
                        <p className="text-xs text-slate-600 dark:text-[#C7CDD6] mt-1 font-normal">
                          Seamless zero-downtime tier upgrades as your monthly traffic and database complexity expand.
                        </p>
                      </div>
                      <span className="text-[11px] font-medium px-3 py-1 bg-blue-600 dark:bg-[#3979F5] text-white rounded-full shrink-0 shadow-xs">
                        <span className="font-['Inter',sans-serif] font-medium">1</span>-Click Upgrades
                      </span>
                    </div>

                    {/* 3 Staged Pathways */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Stage 1 */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        className="bg-slate-50/80 dark:bg-[#1D222B] border-2 border-blue-500 dark:border-[#3979F5] rounded-2xl p-4 sm:p-5 relative shadow-md"
                      >
                        <span className="absolute -top-3 left-4 text-[10px] font-medium uppercase tracking-wider bg-blue-600 dark:bg-[#3979F5] text-white px-2.5 py-0.5 rounded-full shadow-xs">
                          Current Recommended Match
                        </span>
                        <div className="mt-1">
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796]">Stage <span className="font-['Inter',sans-serif]">1</span>: Launch & Validate</span>
                          <h4 className="text-base font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">Shared Starter</h4>
                          <div className="text-lg font-medium text-blue-600 dark:text-[#3979F5] font-['Inter',sans-serif] mt-1">
                            0 – 25k <span className="text-xs font-normal text-slate-500 dark:text-[#7D8796] font-['Manrope',sans-serif]">visits/mo</span>
                          </div>
                        </div>
                        <ul className="mt-3.5 space-y-2 text-xs text-slate-600 dark:text-[#C7CDD6]">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] shrink-0" />
                            <span><span className="font-['Inter',sans-serif] font-medium">100</span> Websites & <span className="font-['Inter',sans-serif] font-medium">50</span>GB NVMe</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] shrink-0" />
                            <span>Free SSL & Unlimited Bandwidth</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] shrink-0" />
                            <span>Cost: <span className="font-['Inter',sans-serif] font-medium">{formatPrice(35)}</span>/year</span>
                          </li>
                        </ul>
                      </motion.div>

                      {/* Stage 2 */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5"
                      >
                        <div>
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796]">Stage <span className="font-['Inter',sans-serif]">2</span>: Growth & Scale</span>
                          <h4 className="text-base font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">Cloud Professional</h4>
                          <div className="text-lg font-medium text-slate-900 dark:text-[#F4F7FB] font-['Inter',sans-serif] mt-1">
                            25k – 200k <span className="text-xs font-normal text-slate-500 dark:text-[#7D8796] font-['Manrope',sans-serif]">visits/mo</span>
                          </div>
                        </div>
                        <ul className="mt-3.5 space-y-2 text-xs text-slate-600 dark:text-[#C7CDD6]">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 dark:text-[#3979F5] shrink-0" />
                            <span>Dedicated IP & <span className="font-['Inter',sans-serif] font-medium">6</span>GB RAM</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 dark:text-[#3979F5] shrink-0" />
                            <span>Redis Object Cache for Stores</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 dark:text-[#3979F5] shrink-0" />
                            <span>Instant zero-downtime migration</span>
                          </li>
                        </ul>
                      </motion.div>

                      {/* Stage 3 */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        className="bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5"
                      >
                        <div>
                          <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796]">Stage <span className="font-['Inter',sans-serif]">3</span>: Enterprise Volume</span>
                          <h4 className="text-base font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">Cloud Enterprise / VPS</h4>
                          <div className="text-lg font-medium text-slate-900 dark:text-[#F4F7FB] font-['Inter',sans-serif] mt-1">
                            200k – 1M+ <span className="text-xs font-normal text-slate-500 dark:text-[#7D8796] font-['Manrope',sans-serif]">visits/mo</span>
                          </div>
                        </div>
                        <ul className="mt-3.5 space-y-2 text-xs text-slate-600 dark:text-[#C7CDD6]">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400 shrink-0" />
                            <span>Isolated <span className="font-['Inter',sans-serif] font-medium">6</span>-Core vCPU & <span className="font-['Inter',sans-serif] font-medium">16</span>GB RAM</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400 shrink-0" />
                            <span>Multi-Datacenter Failover Cluster</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400 shrink-0" />
                            <span>SLA <span className="font-['Inter',sans-serif] font-medium">99.99%</span> Uptime Guarantee</span>
                          </li>
                        </ul>
                      </motion.div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ACTION BUTTONS (Matches Screenshot) */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-[#2A303A]">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#7D8796]">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 dark:text-[#34D399]" />
                  <span><span className="font-['Inter',sans-serif] font-medium">30</span>-Day Money-Back Guarantee • <span className="font-['Inter',sans-serif] font-medium">75%</span> AI Discount Applied</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    id="view-full-report-btn"
                    type="button"
                    onClick={onOpenReport}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 dark:bg-[#3979F5] dark:hover:bg-blue-600 rounded-xl shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/35 transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Full Audit Report</span>
                  </button>

                  <button
                    id="download-pdf-report-btn"
                    type="button"
                    onClick={onOpenReport}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium text-slate-700 dark:text-[#C7CDD6] hover:text-blue-600 dark:hover:text-[#3979F5] bg-slate-100 dark:bg-[#1D222B] hover:bg-slate-200/80 dark:hover:bg-[#2A303A] border border-slate-200 dark:border-[#2A303A] rounded-xl transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-blue-600 dark:text-[#3979F5]" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

