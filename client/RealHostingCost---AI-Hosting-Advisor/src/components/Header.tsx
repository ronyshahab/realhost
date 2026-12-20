import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  ArrowRight,
  ShieldCheck,
  Server,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCurrency } from '../context/CurrencyContext';
import { Currency } from '../types';

interface HeaderProps {
  onStartAnalysis: () => void;
  onOpenSearch: () => void;
  onOpenCompare: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onStartAnalysis, 
  onOpenSearch, 
  onOpenCompare 
}) => {
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency } = useCurrency();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('AI Advisor');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'AI Advisor', href: '#advisor', active: true },
    { name: 'Cost Calculator', href: '#features' },
    { name: 'Compare Hosting', href: '#comparison', action: onOpenCompare },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Blog', href: '#workflow' },
    { name: 'Pricing', href: '#differentiation' },
  ];

  return (
    <header 
      id="main-header"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-[#12151B]/95 backdrop-blur-md shadow-sm dark:shadow-black/40 border-b border-slate-200/80 dark:border-[#2A303A]' 
          : 'bg-white dark:bg-[#12151B] border-b border-slate-100 dark:border-[#2A303A]'
      }`}
    >
<div className="w-full px-4 h-14 sm:h-16 lg:h-[70px] flex items-center justify-between gap-1.5 sm:gap-2">        
        {/* LEFT: Logo */}
        <a 
          href="#" 
          id="brand-logo"
          className="flex items-center gap-1.5 sm:gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-0.5 sm:p-1 shrink min-w-0"
          aria-label="RealHostingCost Home"
        >
<div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200 shrink-0">
            <Server className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center tracking-tight text-sm xs:text-base sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB] whitespace-nowrap">
              <span>RealHosting</span>
              <span className="text-blue-600 dark:text-[#3979F5]">Cost</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 dark:text-[#7D8796] ml-0.5">.com</span>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-[#7D8796] -mt-0.5 sm:-mt-1 hidden sm:block">
              AI Decision Platform
            </span>
          </div>
        </a>

        {/* CENTER: Desktop Navigation */}
<nav className="hidden min-[1410px]:flex items-center gap-0.5 xl:gap-1.5">          {navItems.map((item) => {
            const isActive = activeTab === item.name;
            return (
              <a
                key={item.name}
                id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={item.href}
                onClick={(e) => {
                  if (item.action) {
                    e.preventDefault();
                    item.action();
                  } else {
                    setActiveTab(item.name);
                  }
                }}
                className={`relative px-3 py-1.5 xl:px-3.5 xl:py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                  isActive 
                    ? 'text-blue-600 dark:text-[#3979F5] bg-blue-50/70 dark:bg-[#1D222B]' 
                    : 'text-slate-600 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-50 dark:hover:bg-[#1D222B]'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-blue-600 dark:bg-[#3979F5] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: Actions (Search, Currency, Theme Toggle, Compare Button, Primary CTA) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          
          {/* Search Trigger */}
          <button
            id="header-search-btn"
            type="button"
            onClick={onOpenSearch}
            className="p-2 sm:p-2.5 rounded-lg text-slate-500 dark:text-[#7D8796] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-100 dark:hover:bg-[#1D222B] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors cursor-pointer"
            aria-label="Search hosting plans and tools"
            title="Search (Press ⌘K)"
          >
            <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          {/* Theme Toggle: Explicitly beside search button */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-xl border border-slate-200/80 dark:border-[#2A303A] bg-slate-100/80 dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:text-slate-900 dark:hover:text-[#F4F7FB] hover:bg-slate-200/70 dark:hover:bg-[#1D222B] active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 relative flex items-center justify-center cursor-pointer shadow-xs"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-slate-700 dark:text-[#C7CDD6]" />
            )}
          </button>

          {/* Currency Selector (compact pill) */}
          <div className="relative hidden md:block">
            <select
              id="currency-selector"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              aria-label="Select currency"
              className="text-xs font-medium bg-slate-100 dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] py-1.5 px-2.5 rounded-lg border border-slate-200/80 dark:border-[#2A303A] focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
              <option value="GBP">£ GBP</option>
              <option value="INR">₹ INR</option>
            </select>
          </div>

          {/* Compare Hosting (Desktop) */}
          <button
            id="header-compare-btn"
            type="button"
            onClick={onOpenCompare}
            className="hidden sm:inline-flex items-center px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-[#C7CDD6] hover:text-blue-600 dark:hover:text-[#3979F5] border border-slate-200 dark:border-[#2A303A] hover:border-blue-400 dark:hover:border-[#3979F5] dark:hover:bg-[#1D222B] rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap"
          >
            Compare Hosting
          </button>

          {/* Start Free AI Analysis Primary CTA */}
          <button
            id="header-primary-cta"
            type="button"
            onClick={onStartAnalysis}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-[#3979F5] dark:hover:bg-blue-600 active:bg-blue-800 shadow-sm shadow-blue-500/25 rounded-xl transition-all duration-150 group shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 sm:hidden" />
            <span className="hidden sm:inline whitespace-nowrap">Start Free AI Analysis</span>
            <span className="inline sm:hidden whitespace-nowrap">AI Advisor</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform hidden sm:inline" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
  id="mobile-menu-toggle"
  type="button"
  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
  className="min-[1410px]:hidden p-2 rounded-lg text-slate-600 dark:text-[#C7CDD6] hover:bg-slate-100 dark:hover:bg-[#1D222B] focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
  aria-label="Toggle mobile menu"
  aria-expanded={isMobileMenuOpen}
>
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Navigation Drawer */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-nav-drawer"
          className="lg:hidden border-b border-slate-200 dark:border-[#2A303A] bg-white/98 dark:bg-[#12151B]/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 shadow-xl"
        >
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (item.action) {
                    e.preventDefault();
                    item.action();
                  }
                }}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-medium rounded-lg text-slate-700 dark:text-[#C7CDD6] hover:bg-blue-50 dark:hover:bg-[#1D222B] hover:text-blue-600 dark:hover:text-[#3979F5]"
              >
                <span>{item.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-[#7D8796]" />
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-[#2A303A] flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-[#7D8796]">Currency</span>
            <div className="flex gap-1">
              {(['USD', 'EUR', 'GBP', 'INR'] as Currency[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 text-xs font-medium font-['Inter',sans-serif] rounded ${
                    currency === c 
                      ? 'bg-blue-600 dark:bg-[#3979F5] text-white' 
                      : 'bg-slate-100 dark:bg-[#181C23] text-slate-600 dark:text-[#C7CDD6]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenCompare();
              }}
              className="w-full py-2.5 text-sm font-medium text-center text-slate-700 dark:text-[#C7CDD6] border border-slate-200 dark:border-[#2A303A] dark:hover:bg-[#1D222B] rounded-xl"
            >
              Compare <span className="font-['Inter',sans-serif] font-medium">48+</span> Hosting Providers
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onStartAnalysis();
              }}
              className="w-full py-3 text-sm font-medium text-center text-white bg-blue-600 dark:bg-[#3979F5] dark:hover:bg-blue-600 rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Free AI Analysis →</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
