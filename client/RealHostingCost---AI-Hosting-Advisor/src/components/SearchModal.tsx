import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  Server, 
  FileText, 
  Sparkles, 
  SlidersHorizontal, 
  TrendingUp, 
  ArrowRight 
} from 'lucide-react';
import { TOP_PROVIDERS, FEATURES_LIST } from '../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionType: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectAction }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    { 
      title: 'Start Free AI Analysis', 
      desc: (
        <span>
          Find your best plan in <span className="font-['Inter',sans-serif] font-medium">60</span>s
        </span>
      ), 
      icon: Sparkles, 
      action: 'analysis' 
    },
    { 
      title: (
        <span>
          Compare All <span className="font-['Inter',sans-serif] font-medium">48</span>+ Hosting Providers
        </span>
      ), 
      desc: 'Hostinger vs SiteGround vs Bluehost', 
      icon: SlidersHorizontal, 
      action: 'compare' 
    },
    { 
      title: 'Renewal Rate & Cost Calculator', 
      desc: (
        <span>
          Detect <span className="font-['Inter',sans-serif] font-medium">3</span>-year hidden price increases
        </span>
      ), 
      icon: TrendingUp, 
      action: 'report' 
    },
  ];

  const matchedHosts = TOP_PROVIDERS.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.bestFor.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div 
      id="search-modal-overlay"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        id="search-modal-box"
        className="relative w-full max-w-xl bg-white dark:bg-[#181C23] rounded-2xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-4 sm:p-5 text-slate-900 dark:text-[#F4F7FB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-[#2A303A] pb-3">
          <Search className="w-5 h-5 text-blue-600 dark:text-[#3979F5] shrink-0" />
          <input
            id="search-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hosting providers, speeds, renewal calculators..."
            className="w-full bg-transparent text-sm sm:text-base font-normal focus:outline-none placeholder-slate-400 dark:placeholder-[#7D8796]"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB]">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block text-[10px] font-medium bg-slate-100 dark:bg-[#1D222B] text-slate-500 dark:text-[#7D8796] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#2A303A]">
            ESC
          </kbd>
        </div>

        {/* Results / Quick Actions */}
        <div className="py-3 space-y-4 max-h-[60vh] overflow-y-auto">
          {query === '' ? (
            <div>
              <div className="text-[11px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider mb-2 px-1">
                Suggested AI Tools
              </div>
              <div className="space-y-1">
                {quickActions.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelectAction(item.action);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-[#1D222B] text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB] group-hover:text-blue-600 dark:group-hover:text-[#3979F5]">
                            {item.title}
                          </div>
                          <div className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 dark:text-[#7D8796] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div>
              <div className="text-[11px] font-medium text-slate-400 dark:text-[#7D8796] uppercase tracking-wider mb-2 px-1">
                Matching Providers (<span className="font-['Inter',sans-serif] font-medium">{matchedHosts.length}</span>)
              </div>
              {matchedHosts.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 dark:text-[#7D8796] font-normal">
                  No providers found matching "{query}". Try "Hostinger", "WordPress", "NVMe" or "Cloud".
                </div>
              ) : (
                <div className="space-y-1.5">
                  {matchedHosts.map((host) => (
                    <button
                      key={host.id}
                      onClick={() => {
                        onSelectAction('compare');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-[#1D222B] text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-[#1D222B] text-purple-600 dark:text-[#AAB4C2] flex items-center justify-center font-medium text-xs">
                          {host.name[0]}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                            {host.name} — {host.recommendedPlan}
                          </div>
                          <div className="text-[11px] font-normal text-slate-500 dark:text-[#7D8796]">
                            {host.bestFor}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-emerald-600 dark:text-[#34D399]">
                        <span className="font-['Inter',sans-serif] font-medium">{host.matchScore}%</span> Match
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="pt-2 border-t border-slate-100 dark:border-[#2A303A] text-center text-[11px] text-slate-400 dark:text-[#7D8796]">
          Powered by RealHostingCost AI Decision Engine
        </div>
      </div>
    </div>
  );
};
