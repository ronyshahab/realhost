import { createSignal, createEffect, onCleanup, Show, For } from 'solid-js';
import type { JSX } from 'solid-js';
import {
  Search,
  X,
  Sparkles,
  SlidersHorizontal,
  TrendingUp,
  ArrowRight,
} from 'lucide-solid';
import { TOP_PROVIDERS } from '../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionType: string) => void;
}

export const SearchModal = (props: SearchModalProps): JSX.Element => {
  const [query, setQuery] = createSignal('');

  createEffect(() => {
    if (!props.isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        props.onClose();
      }

      if (e.key === 'Escape') {
        props.onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    onCleanup(() => {
      window.removeEventListener('keydown', handleKeyDown);
    });
  });

  const quickActions = [
    {
      title: 'Start Free AI Analysis',
      desc: (
        <>
          Find your best plan in{' '}
          <span class="font-['Inter',sans-serif] font-medium">60</span>s
        </>
      ),
      icon: Sparkles,
      action: 'analysis',
    },
    {
      title: (
        <>
          Compare All{' '}
          <span class="font-['Inter',sans-serif] font-medium">48</span>+
          Hosting Providers
        </>
      ),
      desc: 'Hostinger vs SiteGround vs Bluehost',
      icon: SlidersHorizontal,
      action: 'compare',
    },
    {
      title: 'Renewal Rate & Cost Calculator',
      desc: (
        <>
          Detect{' '}
          <span class="font-['Inter',sans-serif] font-medium">3</span>-year
          hidden price increases
        </>
      ),
      icon: TrendingUp,
      action: 'report',
    },
  ];

  const matchedHosts = () =>
    TOP_PROVIDERS.filter(
      (provider) =>
        provider.name.toLowerCase().includes(query().toLowerCase()) ||
        provider.bestFor.toLowerCase().includes(query().toLowerCase())
    );

  const selectAction = (action: string) => {
    props.onSelectAction(action);
    props.onClose();
  };

  return (
    <Show when={props.isOpen}>
      <div
        id="search-modal-overlay"
        class="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md"
        onClick={props.onClose}
      >
        <div
          id="search-modal-box"
          class="relative w-full max-w-xl bg-white dark:bg-[#181C23] rounded-2xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-4 sm:p-5 text-slate-900 dark:text-[#F4F7FB]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input Bar */}
          <div class="flex items-center gap-3 border-b border-slate-200 dark:border-[#2A303A] pb-3">
            <Search class="w-5 h-5 text-blue-600 dark:text-[#3979F5] shrink-0" />

            <input
              id="search-palette-input"
              type="text"
              value={query()}
              onInput={(e) => setQuery(e.currentTarget.value)}
              placeholder="Search hosting providers, speeds, renewal calculators..."
              class="w-full bg-transparent text-sm sm:text-base font-normal focus:outline-none placeholder-slate-400 dark:placeholder-[#7D8796]"
              autofocus
            />

            <Show when={query()}>
              <button
                onClick={() => setQuery('')}
                class="p-1 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB]"
                aria-label="Clear search"
              >
                <X class="w-4 h-4" />
              </button>
            </Show>

            <kbd class="hidden sm:inline-block text-[10px] font-medium bg-slate-100 dark:bg-[#1D222B] text-slate-500 dark:text-[#7D8796] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#2A303A]">
              ESC
            </kbd>
          </div>

          {/* Results / Quick Actions */}
          <div class="py-3 space-y-4 max-h-[60vh] overflow-y-auto">
            <Show
              when={query() !== ''}
              fallback={
                <div>
                  <div class="text-[11px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider mb-2 px-1">
                    Suggested AI Tools
                  </div>

                  <div class="space-y-1">
                    <For each={quickActions}>
                      {(item) => (
                        <button
                          onClick={() => selectAction(item.action)}
                          class="w-full flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-[#1D222B] text-left transition-colors group cursor-pointer"
                        >
                          <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-lg bg-blue-100 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] flex items-center justify-center">
                              <item.icon class="w-4 h-4" />
                            </div>

                            <div>
                              <div class="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB] group-hover:text-blue-600 dark:group-hover:text-[#3979F5]">
                                {item.title}
                              </div>

                              <div class="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">
                                {item.desc}
                              </div>
                            </div>
                          </div>

                          <ArrowRight class="w-4 h-4 text-slate-400 dark:text-[#7D8796] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] group-hover:translate-x-0.5 transition-all" />
                        </button>
                      )}
                    </For>
                  </div>
                </div>
              }
            >
              <div>
                <div class="text-[11px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider mb-2 px-1">
                  Matching Providers (
                  <span class="font-['Inter',sans-serif] font-medium">
                    {matchedHosts().length}
                  </span>
                  )
                </div>

                <Show
                  when={matchedHosts().length > 0}
                  fallback={
                    <div class="p-6 text-center text-xs text-slate-500 dark:text-[#7D8796] font-normal">
                      No providers found matching "{query()}". Try
                      "Hostinger", "WordPress", "NVMe" or "Cloud".
                    </div>
                  }
                >
                  <div class="space-y-1.5">
                    <For each={matchedHosts()}>
                      {(host) => (
                        <button
                          onClick={() => selectAction('compare')}
                          class="w-full flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-[#1D222B] text-left transition-colors group cursor-pointer"
                        >
                          <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-lg bg-purple-100 dark:bg-[#1D222B] text-purple-600 dark:text-[#AAB4C2] flex items-center justify-center font-medium text-xs">
                              {host.name[0]}
                            </div>

                            <div>
                              <div class="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                                {host.name} — {host.recommendedPlan}
                              </div>

                              <div class="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">
                                {host.bestFor}
                              </div>
                            </div>
                          </div>

                          <span class="text-xs font-medium text-emerald-600 dark:text-[#34D399]">
                            <span class="font-['Inter',sans-serif] font-medium">
                              {host.matchScore}%
                            </span>{' '}
                            Match
                          </span>
                        </button>
                      )}
                    </For>
                  </div>
                </Show>
              </div>
            </Show>
          </div>

          {/* Footer info */}
          <div class="pt-2 border-t border-slate-100 dark:border-[#2A303A] text-center text-[11px] text-slate-400 dark:text-[#7D8796]">
            Powered by RealHostingCost AI Decision Engine
          </div>
        </div>
      </div>
    </Show>
  );
};