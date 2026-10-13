import { createSignal, For, Show, onCleanup } from 'solid-js';
import { Dynamic } from 'solid-js/web';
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
  Layers,
  Activity,
  Globe,
  Cpu,
  Clock,
  RefreshCw,
  Check,
  Radio,
} from 'lucide-solid';
import { useCurrency } from '../context/CurrencyContext';

interface RecommendationDashboardProps {
  onOpenReport: () => void;
  onOpenCompare: () => void;
}

type TabId = 'overview' | 'cost' | 'performance' | 'growth';

const primaryTabs = [
  { id: 'overview' as const, label: 'Executive Overview', icon: Layers, badge: 'Active' },
  { id: 'cost' as const, label: 'Cost & Savings Ledger', icon: DollarSign, badge: '75% OFF' },
  { id: 'performance' as const, label: 'Speed & Latency Telemetry', icon: Zap, badge: '182ms' },
  { id: 'growth' as const, label: '3-Year Growth Roadmap', icon: TrendingUp, badge: 'Scalable' },
];

const secondaryTabs = [
  { id: 'comparison', label: 'Compare 5 Stacks', icon: Sliders, badge: 'Side-by-side' },
  { id: 'download', label: 'Export PDF Audit', icon: Download, badge: 'Report' },
];

const regionalLatencies = [
  { location: 'North America (US-East / Ashburn)', latency: '24ms', rating: 'Ultra Fast' },
  { location: 'Europe (Frankfurt / London)', latency: '18ms', rating: 'Ultra Fast' },
  { location: 'Asia-Pacific (Singapore / Tokyo)', latency: '38ms', rating: 'Fast' },
  { location: 'South America (São Paulo)', latency: '72ms', rating: 'Optimal' },
  { location: 'Australia (Sydney)', latency: '49ms', rating: 'Fast' },
  { location: 'India (Mumbai)', latency: '28ms', rating: 'Ultra Fast' },
];

const ledgerItems = [
  {
    item: 'High-Performance Web Hosting Core (12 Mo)',
    note: 'Includes NVMe SSD & Unmetered Bandwidth',
    badge: 'Included',
    costType: 'price',
  },
  {
    item: 'Let’s Encrypt Wildcard SSL Certificates',
    note: 'Normally $49/yr on competitors',
    badge: 'Lifetime Free',
    costType: 'free',
  },
  {
    item: 'Custom Domain Registration (.com, .org, .net)',
    note: 'Includes WHOIS Privacy Guard',
    badge: 'Free Year 1',
    costType: 'year',
  },
  {
    item: 'Daily Automated Cloud Backups + 1-Click Restore',
    note: 'Retains 30 rollback snapshots',
    badge: 'Included',
    costType: 'free',
  },
  {
    item: 'Custom Professional Email Accounts (@yourdomain)',
    note: '50GB Storage allocation',
    badge: 'Included',
    costType: 'accounts',
  },
];

const cardClass =
  'bg-slate-50/80 dark:bg-[#1D222B] border border-slate-200/90 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 transition-all hover:-translate-y-0.5';

const smallCardClass =
  'bg-white dark:bg-[#1D222B] border border-slate-200/80 dark:border-[#2A303A] rounded-xl p-3.5 transition-all';

const sectionCardClass =
  'bg-slate-50/60 dark:bg-[#12151B] border border-slate-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5';

const labelClass =
  'text-xs font-medium text-slate-500 dark:text-[#7D8796] uppercase tracking-wide';

const valueClass =
  'text-2xl sm:text-3xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2 tracking-tight';

export const RecommendationDashboard = (
  props: RecommendationDashboardProps,
) => {
  const { formatPrice } = useCurrency();

  const [activeTab, setActiveTab] = createSignal<TabId>('overview');
  const [isRefreshing, setIsRefreshing] = createSignal(false);
  const [lastUpdated, setLastUpdated] = createSignal('Just now');

  let refreshTimer: ReturnType<typeof setTimeout> | undefined;

  const handleRefresh = () => {
    if (refreshTimer) clearTimeout(refreshTimer);

    setIsRefreshing(true);

    refreshTimer = setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated('Updated a moment ago');
    }, 800);
  };

  onCleanup(() => {
    if (refreshTimer) clearTimeout(refreshTimer);
  });

  const handleSecondaryAction = (id: string) => {
    if (id === 'comparison') props.onOpenCompare();
    if (id === 'download') props.onOpenReport();
  };

  return (
    <section
      id="recommendation-dashboard-section"
      class="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] border-b border-slate-100 dark:border-[#2A303A]"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div class="text-center max-w-3xl mx-auto mb-4">
          <div class="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/80 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium uppercase tracking-wider mb-1.5">
            Algorithm-Verified Match Engine
          </div>

          <h2 class="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight">
            Your Personalized Hosting Recommendation
          </h2>
        </div>

        {/* Dashboard frame */}
        <div
          id="recommendation-dashboard-card"
          class="bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200/90 dark:border-[#2A303A] overflow-hidden"
        >
          {/* Top window bar */}
          <div class="bg-slate-100/90 dark:bg-[#12151B] border-b border-slate-200/80 dark:border-[#2A303A] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/30" />
                <span class="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/30" />
                <span class="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/30" />
              </div>

              <div class="h-4 w-px bg-slate-300 dark:bg-[#2A303A] mx-1 hidden sm:block" />

              <div class="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#C7CDD6]">
                <Radio class="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399] animate-pulse" />

                <span class="text-slate-900 dark:text-[#F4F7FB]">
                  Live Decision Matrix
                </span>

                <span class="text-slate-400 dark:text-[#7D8796] hidden md:inline">
                  |
                </span>

                <span class="text-slate-500 dark:text-[#7D8796] hidden md:inline">
                  Evaluated <strong>320+</strong> Hosting Datasets
                </span>
              </div>
            </div>

            <div class="flex items-center gap-3 text-xs">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#1D222B] border border-emerald-200 dark:border-[#34D399]/40 text-emerald-700 dark:text-[#34D399] font-medium">
                <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 dark:text-[#34D399]" />
                97% Match Score
              </span>

              <button
                type="button"
                onClick={handleRefresh}
                title="Recalculate recommendation score"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-[#1D222B] hover:bg-slate-300/70 dark:hover:bg-[#2A303A] text-slate-700 dark:text-[#C7CDD6] transition-colors cursor-pointer"
              >
                <RefreshCw
                  class={`w-3 h-3 ${
                    isRefreshing()
                      ? 'animate-spin text-blue-500 dark:text-[#3979F5]'
                      : ''
                  }`}
                />
                <span class="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            {/* Sidebar */}
            <aside class="lg:col-span-3 bg-slate-50/90 dark:bg-[#12151B] border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-[#2A303A] p-4 sm:p-5">
              <div class="space-y-5">
                {/* Workspace header */}
                <div class="flex items-center gap-2.5 px-2 py-1">
                  <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-[#3979F5] dark:to-blue-700 text-white flex items-center justify-center shadow-sm">
                    <Activity class="w-4 h-4" />
                  </div>

                  <div>
                    <div class="text-xs font-medium text-slate-900 dark:text-[#F4F7FB] uppercase tracking-wider">
                      Advisor Console
                    </div>
                    <div class="text-[10px] text-slate-500 dark:text-[#7D8796] font-mono">
                      v2.8.4 • Auto-Tuned
                    </div>
                  </div>
                </div>

                {/* Primary navigation */}
                <div class="space-y-1">
                  <div class="px-3 py-1 text-[10px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider">
                    Core Analysis
                  </div>

                  <For each={primaryTabs}>
                    {(tab) => {
                      const isActive = () => activeTab() === tab.id;

                      return (
                        <button
                          id={`rec-tab-${tab.id}`}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          class={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all text-left group cursor-pointer ${
                            isActive()
                              ? 'bg-blue-600 dark:bg-[#3979F5] text-white shadow-md shadow-blue-500/20'
                              : 'text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-200/60 dark:hover:bg-[#1D222B]'
                          }`}
                        >
                          <span class="flex items-center gap-2.5 min-w-0">
                            <Dynamic
                              component={tab.icon}
                              class={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                                isActive()
                                  ? 'text-white'
                                  : 'text-slate-500 dark:text-[#7D8796]'
                              }`}
                            />
                            <span class="truncate">{tab.label}</span>
                          </span>

                          <Show
                            when={isActive()}
                            fallback={
                              <span class="text-[10px] font-mono text-slate-400 dark:text-[#7D8796] opacity-0 group-hover:opacity-100 transition-opacity">
                                {tab.badge}
                              </span>
                            }
                          >
                            <span class="w-1.5 h-1.5 rounded-full bg-white shrink-0 animate-pulse" />
                          </Show>
                        </button>
                      );
                    }}
                  </For>
                </div>

                {/* Secondary actions */}
                <div class="space-y-1 pt-3 border-t border-slate-200/70 dark:border-[#2A303A]">
                  <div class="px-3 py-1 text-[10px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider">
                    Exploration & Tools
                  </div>

                  <For each={secondaryTabs}>
                    {(tab) => (
                      <button
                        id={`rec-tab-${tab.id}`}
                        type="button"
                        onClick={() => handleSecondaryAction(tab.id)}
                        class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-200/60 dark:hover:bg-[#1D222B] transition-colors text-left group cursor-pointer"
                      >
                        <span class="flex items-center gap-2.5 min-w-0">
                          <Dynamic
                            component={tab.icon}
                            class="w-4 h-4 text-slate-500 dark:text-[#7D8796] group-hover:text-blue-500 dark:group-hover:text-[#3979F5] transition-colors shrink-0"
                          />
                          <span class="truncate">{tab.label}</span>
                        </span>

                        <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-[#1D222B] text-slate-600 dark:text-[#7D8796] group-hover:bg-blue-100 dark:group-hover:bg-[#181C23] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] transition-colors">
                          {tab.badge}
                        </span>
                      </button>
                    )}
                  </For>
                </div>
              </div>
            </aside>

            {/* Main panel */}
            <main class="lg:col-span-9 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-6 bg-white dark:bg-[#181C23]">
              {/* Subheader */}
              <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-[#2A303A] gap-2">
                <div>
                  <h3 class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                    {activeTab() === 'overview' &&
                      'Executive Recommendation Summary'}
                    {activeTab() === 'cost' &&
                      'Full 3-Year Transparent Cost Ledger'}
                    {activeTab() === 'performance' &&
                      'Real-World Performance & Regional TTFB'}
                    {activeTab() === 'growth' &&
                      'Scalability & Migration Roadmap'}
                  </h3>

                  <p class="text-xs text-slate-500 dark:text-[#7D8796]">
                    Calculated for WordPress & Web Application Stacks •{' '}
                    {lastUpdated()}
                  </p>
                </div>

                <span class="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#1D222B] text-slate-600 dark:text-[#C7CDD6] border border-slate-200/80 dark:border-[#2A303A] shrink-0">
                  Engine:{' '}
                  <strong class="text-blue-600 dark:text-[#3979F5]">
                    Hostinger #1
                  </strong>
                </span>
              </div>

              {/* Overview */}
              <Show when={activeTab() === 'overview'}>
                <div class="space-y-6">
                  <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {/* Recommended provider */}
                    <div class={`${cardClass} group`}>
                      <div class="flex items-center justify-between gap-2">
                        <span class={labelClass}>Top Match</span>
                        <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-purple-100 dark:bg-[#181C23] text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40">
                          #1 Choice
                        </span>
                      </div>

                      <div class="mt-2.5 flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-purple-600 text-white font-medium text-base flex items-center justify-center shadow-sm">
                          H
                        </div>
                        <div>
                          <span class="text-lg sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB] block">
                            Hostinger
                          </span>
                          <span class="text-[10px] text-slate-400 dark:text-[#7D8796]">
                            Premium Shared
                          </span>
                        </div>
                      </div>

                      <div class="mt-3 flex items-center gap-1.5">
                        <div class="flex">
                          <For each={Array.from({ length: 5 })}>
                            {() => (
                              <Star class="w-3 h-3 fill-amber-400 text-amber-400" />
                            )}
                          </For>
                        </div>
                        <span class="text-[11px] font-medium text-slate-700 dark:text-[#C7CDD6]">
                          4.8/5
                        </span>
                        <span class="text-[10px] text-slate-400 dark:text-[#7D8796]">
                          (12,356)
                        </span>
                      </div>
                    </div>

                    {/* Recommended plan */}
                    <div class={cardClass}>
                      <div class="flex items-center justify-between gap-2">
                        <span class={labelClass}>Perfect Plan</span>
                        <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-[#181C23] text-blue-700 dark:text-[#3979F5] border border-blue-200 dark:border-[#2A303A]">
                          Optimized
                        </span>
                      </div>

                      <div class="mt-2 text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
                        Shared Starter
                      </div>

                      <div class="mt-2 flex flex-wrap gap-1">
                        <span class="text-[10px] font-medium text-blue-600 dark:text-[#3979F5] bg-blue-50 dark:bg-[#181C23] px-2 py-0.5 rounded border border-blue-200/60 dark:border-[#2A303A]">
                          100 Sites
                        </span>
                        <span class="text-[10px] font-medium text-emerald-600 dark:text-[#34D399] bg-emerald-50 dark:bg-[#181C23] px-2 py-0.5 rounded border border-emerald-200/60 dark:border-[#2A303A]">
                          50GB NVMe
                        </span>
                      </div>
                    </div>

                    {/* Match score */}
                    <div class={`${cardClass} flex items-center justify-between`}>
                      <div>
                        <span class={labelClass}>Match Score</span>
                        <div class="mt-1 text-2xl sm:text-3xl font-medium text-emerald-600 dark:text-[#34D399]">
                          97%
                        </div>
                        <span class="text-[10px] font-medium text-emerald-700 dark:text-[#34D399] bg-emerald-100 dark:bg-[#181C23] px-2 py-0.5 rounded-full border border-emerald-200 dark:border-[#2A303A]">
                          Near Perfect
                        </span>
                      </div>

                      <div class="relative w-14 h-14 flex items-center justify-center">
                        <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path
                            class="text-slate-200 dark:text-[#2A303A]"
                            stroke-width="3.5"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            class="text-emerald-500 dark:text-[#34D399]"
                            stroke-dasharray="97, 100"
                            stroke-width="3.5"
                            stroke-linecap="round"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <Sparkles class="w-4 h-4 text-emerald-500 dark:text-[#34D399] absolute" />
                      </div>
                    </div>

                    {/* Yearly cost */}
                    <div class={cardClass}>
                      <div class="flex items-center justify-between gap-2">
                        <span class={labelClass}>Year 1 Total</span>
                        <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-[#181C23] text-emerald-700 dark:text-[#34D399] border border-emerald-200 dark:border-[#2A303A]">
                          75% OFF
                        </span>
                      </div>

                      <div class="mt-1 text-2xl sm:text-3xl font-medium text-emerald-600 dark:text-[#34D399]">
                        {formatPrice(35)}
                      </div>

                      <span class="mt-1 inline-block text-[11px] text-slate-500 dark:text-[#7D8796]">
                        Includes free domain & SSL
                      </span>
                    </div>
                  </div>

                  {/* Supporting metrics */}
                  <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
                    <div class={`${smallCardClass} hover:border-emerald-500/50`}>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796]">
                        Potential Savings
                      </span>
                      <div class="text-base sm:text-lg font-medium text-emerald-600 dark:text-[#34D399] mt-0.5">
                        {formatPrice(95)}
                      </div>
                      <span class="text-[10px] text-slate-400 dark:text-[#7D8796]">
                        vs other competitors
                      </span>
                    </div>

                    <div class={`${smallCardClass} hover:border-blue-500/50`}>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796]">
                        Uptime Score
                      </span>
                      <div class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                        99.98%
                      </div>
                      <span class="text-[10px] text-emerald-500 dark:text-[#34D399]">
                        Reliable 365D avg
                      </span>
                    </div>

                    <div class={`${smallCardClass} hover:border-blue-500/50`}>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796]">
                        Speed Score
                      </span>
                      <div class="text-base sm:text-lg font-medium text-blue-600 dark:text-[#3979F5] mt-0.5">
                        98/100
                      </div>
                      <span class="text-[10px] text-blue-500 dark:text-[#3979F5]">
                        LiteSpeed Powered
                      </span>
                    </div>

                    <div class={`${smallCardClass} hover:border-amber-500/50`}>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796]">
                        Money Back
                      </span>
                      <div class="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB] mt-0.5">
                        30 Days
                      </div>
                      <span class="text-[10px] text-slate-400 dark:text-[#7D8796]">
                        Full Refund
                      </span>
                    </div>

                    <div class={`${smallCardClass} col-span-2 sm:col-span-1 hover:border-purple-500/50`}>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796]">
                        Support Quality
                      </span>
                      <div class="text-base sm:text-lg font-medium text-purple-600 dark:text-purple-300 mt-0.5">
                        24/7/365
                      </div>
                      <span class="text-[10px] text-slate-400 dark:text-[#7D8796]">
                        Live Chat + AI
                      </span>
                    </div>
                  </div>

                  {/* Verified advantages */}
                  <div class={`${sectionCardClass} p-4`}>
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <span class="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] uppercase tracking-wider">
                        Key Advantages Verified by Algorithm
                      </span>
                      <span class="text-[11px] text-blue-600 dark:text-[#3979F5] font-medium flex items-center gap-1">
                        <Check class="w-3.5 h-3.5" />
                        All 5 Criteria Satisfied
                      </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div class="flex items-center gap-2 text-slate-700 dark:text-[#C7CDD6]">
                        <CheckCircle2 class="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                        NVMe Gen 4 Solid State Drive
                      </div>

                      <div class="flex items-center gap-2 text-slate-700 dark:text-[#C7CDD6]">
                        <CheckCircle2 class="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                        Global Cloudflare Edge CDN
                      </div>

                      <div class="flex items-center gap-2 text-slate-700 dark:text-[#C7CDD6]">
                        <CheckCircle2 class="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                        1-Click WordPress Auto Installer
                      </div>
                    </div>
                  </div>
                </div>
              </Show>

              {/* Cost breakdown */}
              <Show when={activeTab() === 'cost'}>
                <div class="space-y-6">
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="bg-emerald-50/70 dark:bg-[#1D222B] border border-emerald-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 transition-transform hover:-translate-y-0.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-medium text-emerald-800 dark:text-[#34D399] uppercase tracking-wide">
                          Year 1 Initial Cost
                        </span>
                        <span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-200/70 dark:bg-[#181C23] text-emerald-800 dark:text-[#34D399]">
                          75% OFF
                        </span>
                      </div>
                      <div class="text-2xl sm:text-3xl font-medium text-emerald-700 dark:text-[#34D399] mt-2">
                        {formatPrice(35)}
                      </div>
                      <span class="text-[11px] text-emerald-600 dark:text-[#34D399] mt-1 block">
                        Full 12-Month Access
                      </span>
                    </div>

                    <div class={cardClass}>
                      <div class="flex items-center justify-between gap-2">
                        <span class={labelClass}>Renewal Rate (Yr 2+)</span>
                        <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-[#181C23] text-slate-600 dark:text-[#7D8796]">
                          Capped
                        </span>
                      </div>
                      <div class={valueClass}>
                        {formatPrice(89)}
                        <span class="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                          /yr
                        </span>
                      </div>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block">
                        Transparent price guarantee
                      </span>
                    </div>

                    <div class="bg-blue-50/70 dark:bg-[#1D222B] border border-blue-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 transition-transform hover:-translate-y-0.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-medium text-blue-800 dark:text-[#3979F5] uppercase tracking-wide">
                          3-Year Projected Total
                        </span>
                        <span class="text-[10px] px-2 py-0.5 rounded-full bg-blue-200/70 dark:bg-[#181C23] text-blue-800 dark:text-[#3979F5]">
                          Saved {formatPrice(95)}
                        </span>
                      </div>
                      <div class="text-2xl sm:text-3xl font-medium text-blue-700 dark:text-[#3979F5] mt-2">
                        {formatPrice(213)}
                      </div>
                      <span class="text-[11px] text-blue-600 dark:text-[#3979F5] mt-1 block">
                        vs {formatPrice(308)} industry avg
                      </span>
                    </div>
                  </div>

                  {/* Itemized ledger */}
                  <div class={sectionCardClass}>
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-slate-200/70 dark:border-[#2A303A]">
                      <span class="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] uppercase tracking-wider">
                        Itemized Transparency Audit
                      </span>
                      <span class="text-[11px] text-emerald-600 dark:text-[#34D399] font-medium flex items-center gap-1">
                        <CheckCircle2 class="w-3.5 h-3.5" />
                        100% Free of Hidden Surcharges
                      </span>
                    </div>

                    <div class="space-y-2.5">
                      <For each={ledgerItems}>
                        {(item) => (
                          <div class="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#1D222B] border border-slate-200/60 dark:border-[#2A303A] text-xs transition-colors gap-2 hover:border-blue-300 dark:hover:border-[#3979F5]">
                            <div class="min-w-0 flex-1">
                              <span class="font-medium text-slate-900 dark:text-[#F4F7FB] block">
                                {item.item}
                              </span>
                              <span class="text-[10px] text-slate-500 dark:text-[#7D8796] block">
                                {item.note}
                              </span>
                            </div>

                            <div class="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                              <span class="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 dark:bg-[#181C23] text-emerald-700 dark:text-[#34D399] border border-emerald-200/60 dark:border-[#2A303A]">
                                {item.badge}
                              </span>

                              <span class="font-medium text-slate-900 dark:text-[#F4F7FB] min-w-[90px] text-right">
                                {item.costType === 'price' && formatPrice(35)}
                                {item.costType === 'free' && 'FREE'}
                                {item.costType === 'year' && 'FREE (Yr 1)'}
                                {item.costType === 'accounts' && 'FREE (100 Accounts)'}
                              </span>
                            </div>
                          </div>
                        )}
                      </For>
                    </div>
                  </div>
                </div>
              </Show>

              {/* Performance */}
              <Show when={activeTab() === 'performance'}>
                <div class="space-y-6">
                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="bg-blue-50/70 dark:bg-[#1D222B] border border-blue-200/70 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5">
                      <div class="flex items-center gap-2 text-blue-600 dark:text-[#3979F5]">
                        <Activity class="w-4 h-4" />
                        <span class="text-xs font-medium uppercase tracking-wider">
                          Global TTFB
                        </span>
                      </div>
                      <div class={valueClass}>182ms</div>
                      <span class="text-[11px] text-emerald-600 dark:text-[#34D399] mt-1 block font-medium">
                        3.2x faster than Apache avg
                      </span>
                    </div>

                    <div class={cardClass}>
                      <div class="flex items-center gap-2 text-slate-600 dark:text-[#C7CDD6]">
                        <Cpu class="w-4 h-4 text-purple-500 dark:text-purple-400" />
                        <span class="text-xs font-medium uppercase tracking-wider">
                          Web Server
                        </span>
                      </div>
                      <div class="text-xl sm:text-2xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2">
                        LiteSpeed
                      </div>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block">
                        LSCache + Object Cache Pro
                      </span>
                    </div>

                    <div class={cardClass}>
                      <div class="flex items-center gap-2 text-slate-600 dark:text-[#C7CDD6]">
                        <Clock class="w-4 h-4 text-emerald-500 dark:text-[#34D399]" />
                        <span class="text-xs font-medium uppercase tracking-wider">
                          Historical Uptime
                        </span>
                      </div>
                      <div class="text-2xl sm:text-3xl font-medium text-emerald-600 dark:text-[#34D399] mt-2">
                        99.98%
                      </div>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block">
                        Past 365 Days Verified
                      </span>
                    </div>

                    <div class={cardClass}>
                      <div class="flex items-center gap-2 text-slate-600 dark:text-[#C7CDD6]">
                        <Globe class="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                        <span class="text-xs font-medium uppercase tracking-wider">
                          Edge CDN
                        </span>
                      </div>
                      <div class="text-xl sm:text-2xl font-medium text-slate-900 dark:text-[#F4F7FB] mt-2">
                        Cloudflare
                      </div>
                      <span class="text-[11px] text-slate-500 dark:text-[#7D8796] mt-1 block">
                        300+ PoPs Worldwide
                      </span>
                    </div>
                  </div>

                  {/* Regional latency */}
                  <div class={sectionCardClass}>
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-slate-200/70 dark:border-[#2A303A]">
                      <span class="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] uppercase tracking-wider">
                        Regional Response Time
                      </span>
                      <span class="text-[11px] text-blue-600 dark:text-[#3979F5] font-medium">
                        Tested Across 6 Continents
                      </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      <For each={regionalLatencies}>
                        {(location) => (
                          <div class="p-3 rounded-xl bg-white dark:bg-[#1D222B] border border-slate-200/60 dark:border-[#2A303A] flex items-center justify-between gap-2 transition-transform hover:scale-[1.02]">
                            <div class="min-w-0 pr-2">
                              <span class="text-xs font-medium text-slate-800 dark:text-[#F4F7FB] block">
                                {location.location}
                              </span>
                              <span class="text-[10px] text-emerald-600 dark:text-[#34D399] font-medium">
                                {location.rating}
                              </span>
                            </div>
                            <span class="text-xs font-medium text-blue-600 dark:text-[#3979F5] bg-blue-50 dark:bg-[#181C23] px-2 py-0.5 rounded border border-blue-100 dark:border-[#2A303A] shrink-0">
                              {location.latency}
                            </span>
                          </div>
                        )}
                      </For>
                    </div>
                  </div>
                </div>
              </Show>

              {/* Growth roadmap */}
              <Show when={activeTab() === 'growth'}>
                <div class="space-y-6">
                  <div class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-[#1D222B] dark:to-[#181C23] border border-blue-200/80 dark:border-[#2A303A] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <span class="text-xs font-medium text-blue-800 dark:text-[#3979F5] uppercase tracking-wide flex items-center gap-1.5">
                        <TrendingUp class="w-4 h-4" />
                        3-Stage Scaling Architecture
                      </span>
                      <p class="text-xs text-slate-600 dark:text-[#C7CDD6] mt-1">
                        Plan upgrades as monthly traffic and database complexity grow.
                      </p>
                    </div>
                    <span class="text-[11px] font-medium px-3 py-1 bg-blue-600 dark:bg-[#3979F5] text-white rounded-full shrink-0">
                      1-Click Upgrades
                    </span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Stage 1 */}
                    <div class="bg-slate-50/80 dark:bg-[#1D222B] border-2 border-blue-500 dark:border-[#3979F5] rounded-2xl p-4 sm:p-5 relative transition-transform hover:-translate-y-0.5">
                      <span class="absolute -top-3 left-4 text-[10px] font-medium uppercase tracking-wider bg-blue-600 dark:bg-[#3979F5] text-white px-2.5 py-0.5 rounded-full">
                        Recommended Match
                      </span>

                      <div class="mt-1">
                        <span class={labelClass}>Stage 1: Launch & Validate</span>
                        <h4 class="text-base font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">
                          Shared Starter
                        </h4>
                        <div class="text-lg font-medium text-blue-600 dark:text-[#3979F5] mt-1">
                          0 – 25k
                          <span class="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                            {' '}visits/mo
                          </span>
                        </div>
                      </div>

                      <ul class="mt-3.5 space-y-2 text-xs text-slate-600 dark:text-[#C7CDD6]">
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          100 Websites & 50GB NVMe
                        </li>
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          Free SSL & Unlimited Bandwidth
                        </li>
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          Cost: {formatPrice(35)}/year
                        </li>
                      </ul>
                    </div>

                    {/* Stage 2 */}
                    <div class={`${cardClass} bg-white dark:bg-[#1D222B]`}>
                      <span class={labelClass}>Stage 2: Growth & Scale</span>
                      <h4 class="text-base font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">
                        Cloud Professional
                      </h4>
                      <div class="text-lg font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">
                        25k – 200k
                        <span class="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                          {' '}visits/mo
                        </span>
                      </div>

                      <ul class="mt-3.5 space-y-2 text-xs text-slate-600 dark:text-[#C7CDD6]">
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          Dedicated IP & 6GB RAM
                        </li>
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          Redis Object Cache for Stores
                        </li>
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          Zero-downtime migration
                        </li>
                      </ul>
                    </div>

                    {/* Stage 3 */}
                    <div class={`${cardClass} bg-white dark:bg-[#1D222B]`}>
                      <span class={labelClass}>Stage 3: Enterprise Volume</span>
                      <h4 class="text-base font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">
                        Cloud Enterprise / VPS
                      </h4>
                      <div class="text-lg font-medium text-slate-900 dark:text-[#F4F7FB] mt-1">
                        200k – 1M+
                        <span class="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
                          {' '}visits/mo
                        </span>
                      </div>

                      <ul class="mt-3.5 space-y-2 text-xs text-slate-600 dark:text-[#C7CDD6]">
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-purple-500 shrink-0" />
                          Isolated 6-Core vCPU & 16GB RAM
                        </li>
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-purple-500 shrink-0" />
                          Multi-Datacenter Failover Cluster
                        </li>
                        <li class="flex items-center gap-2">
                          <CheckCircle2 class="w-3.5 h-3.5 text-purple-500 shrink-0" />
                          99.99% Uptime SLA
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Show>

              {/* Footer actions */}
              <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-[#2A303A]">
                <div class="flex items-center gap-2 text-xs text-slate-500 dark:text-[#7D8796]">
                  <ShieldCheck class="w-4 h-4 text-emerald-500 dark:text-[#34D399] shrink-0" />
                  <span>
                    30-Day Money-Back Guarantee • 75% Discount Applied
                  </span>
                </div>

                <div class="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    id="view-full-report-btn"
                    type="button"
                    onClick={props.onOpenReport}
                    class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 dark:bg-[#3979F5] dark:hover:bg-blue-600 rounded-xl shadow-md shadow-blue-500/25 hover:shadow-lg transition-all cursor-pointer"
                  >
                    <FileText class="w-4 h-4" />
                    <span>View Full Audit Report</span>
                  </button>

                  <button
                    id="download-pdf-report-btn"
                    type="button"
                    onClick={props.onOpenReport}
                    class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium text-slate-700 dark:text-[#C7CDD6] hover:text-blue-600 dark:hover:text-[#3979F5] bg-slate-100 dark:bg-[#1D222B] hover:bg-slate-200/80 dark:hover:bg-[#2A303A] border border-slate-200 dark:border-[#2A303A] rounded-xl transition-all cursor-pointer"
                  >
                    <Download class="w-4 h-4 text-blue-600 dark:text-[#3979F5]" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
};
