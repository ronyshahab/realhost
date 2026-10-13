import { createSignal, onMount, onCleanup, For, Show } from "solid-js";
import type { Component } from "solid-js";
import {
  Sparkles,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  Server,
  ChevronRight,
} from "lucide-solid";
import { useTheme } from "../context/ThemeContext";
import { useCurrency } from "../context/CurrencyContext";
import type { Currency } from "../types";
// import "./header.css"

interface HeaderProps {
  onStartAnalysis: () => void;
  onOpenSearch: () => void;
  onOpenCompare: () => void;
}

const NAV_ITEMS = [
  { name: "AI Advisor", href: "#advisor" },
  { name: "Cost Calculator", href: "#features" },
  { name: "Compare Hosting", href: "#comparison", action: "compare" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Blog", href: "#workflow" },
  { name: "Pricing", href: "#differentiation" },
] as const;

const CURRENCIES: Currency[] = ["USD", "EUR", "GBP", "INR"];

export const Header: Component<HeaderProps> = (props) => {
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency } = useCurrency();

  const [isScrolled, setIsScrolled] = createSignal(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = createSignal(false);
  const [activeTab, setActiveTab] = createSignal("AI Advisor");

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 20);
  };

  onMount(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  });

  onCleanup(() => {
    window.removeEventListener("scroll", handleScroll);
  });

  const handleNavClick = (
    event: MouseEvent,
    item: (typeof NAV_ITEMS)[number],
    mobile = false,
  ) => {
    if (mobile) {
      setIsMobileMenuOpen(false);
    }

    if ("action" in item && item.action === "compare") {
      event.preventDefault();
      props.onOpenCompare();
      return;
    }

    setActiveTab(item.name);
  };

  const handleStartAnalysis = () => {
    setIsMobileMenuOpen(false);
    props.onStartAnalysis();
  };

  const handleOpenCompare = () => {
    setIsMobileMenuOpen(false);
    props.onOpenCompare();
  };

  return (
    <header
      id="main-header"
      class={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled()
          ? "border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-[#2A303A] dark:bg-[#12151B]/95 dark:shadow-black/40"
          : "border-slate-100 bg-white dark:border-[#2A303A] dark:bg-[#12151B]"
      }`}
    >
      <div class="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-3 sm:h-16 sm:gap-2 sm:px-6 lg:h-[70px] lg:px-8">
        {/* Logo */}
        <a
          href="#"
          id="brand-logo"
          class="group flex min-w-0 shrink items-center gap-1.5 rounded-lg p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:gap-2 sm:p-1"
          aria-label="RealHostingCost Home"
        >
          <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
            <Server class="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </div>

          <div class="flex min-w-0 flex-col">
            <div class="flex items-center whitespace-nowrap text-sm font-medium tracking-tight text-slate-900 dark:text-[#F4F7FB] sm:text-xl">
              <span>RealHosting</span>
              <span class="text-blue-600 dark:text-[#3979F5]">Cost</span>
              <span class="ml-0.5 text-[10px] font-medium text-slate-400 dark:text-[#7D8796] sm:text-xs">
                .com
              </span>
            </div>

            <span class="mt-[-2px] hidden text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-[#7D8796] sm:block sm:mt-[-4px]">
              AI Decision Platform
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav class="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
          <For each={NAV_ITEMS}>
            {(item) => {
              const isActive = () => activeTab() === item.name;

              return (
                <a
                  id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item)}
                  aria-current={isActive() ? "page" : undefined}
                  class={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150 xl:px-3.5 xl:py-2 ${
                    isActive()
                      ? "bg-blue-50/70 text-blue-600 dark:bg-[#1D222B] dark:text-[#3979F5]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-[#C7CDD6] dark:hover:bg-[#1D222B] dark:hover:text-[#F4F7FB]"
                  }`}
                >
                  {item.name}

                  <Show when={isActive()}>
                    <span class="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-blue-600 dark:bg-[#3979F5]" />
                  </Show>
                </a>
              );
            }}
          </For>
        </nav>

        {/* Header Actions */}
        <div class="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Search */}
          <button
            id="header-search-btn"
            type="button"
            onClick={props.onOpenSearch}
            class="cursor-pointer rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-[#7D8796] dark:hover:bg-[#1D222B] dark:hover:text-[#F4F7FB] sm:p-2.5"
            aria-label="Search hosting plans and tools"
            title="Search (Press ⌘K)"
          >
            <Search class="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </button>

          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={toggleTheme}
            class="relative flex cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-2 text-slate-700 shadow-xs transition-all duration-200 hover:bg-slate-200/70 hover:text-slate-900 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-[#2A303A] dark:bg-[#181C23] dark:text-[#C7CDD6] dark:hover:bg-[#1D222B] dark:hover:text-[#F4F7FB] sm:p-2.5"
            aria-label={
              theme() === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme() === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            <Show
              when={theme() === "dark"}
              fallback={<Moon class="h-4 w-4 text-slate-700 dark:text-[#C7CDD6] sm:h-[18px] sm:w-[18px]" />}
            >
              <Sun class="h-4 w-4 text-amber-400 sm:h-[18px] sm:w-[18px]" />
            </Show>
          </button>

          {/* Desktop Currency Selector */}
          <div class="relative hidden md:block">
            <select
              id="currency-selector"
              value={currency()}
              onChange={(event) =>
                setCurrency(event.currentTarget.value as Currency)
              }
              aria-label="Select currency"
              class="cursor-pointer rounded-lg border border-slate-200/80 bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-[#2A303A] dark:bg-[#181C23] dark:text-[#C7CDD6]"
            >
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
              <option value="GBP">£ GBP</option>
              <option value="INR">₹ INR</option>
            </select>
          </div>

          {/* Desktop Compare */}
          <button
            id="header-compare-btn"
            type="button"
            onClick={props.onOpenCompare}
            class="hidden cursor-pointer whitespace-nowrap rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-blue-400 hover:text-blue-600 dark:border-[#2A303A] dark:text-[#C7CDD6] dark:hover:border-[#3979F5] dark:hover:bg-[#1D222B] dark:hover:text-[#3979F5] sm:inline-flex sm:px-3.5 sm:py-2 sm:text-sm"
          >
            Compare Hosting
          </button>

          {/* Primary CTA */}
          <button
            id="header-primary-cta"
            type="button"
            onClick={props.onStartAnalysis}
            class="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-2.5 py-1.5 text-xs font-medium text-white shadow-sm shadow-blue-500/25 transition-all duration-150 hover:bg-blue-700 active:bg-blue-800 dark:bg-[#3979F5] dark:hover:bg-blue-600 sm:px-4 sm:py-2 sm:text-sm"
          >
            <Sparkles class="h-3.5 w-3.5 sm:hidden" />

            <span class="whitespace-nowrap sm:hidden">AI Advisor</span>
            <span class="hidden whitespace-nowrap sm:inline">
              Start Free AI Analysis
            </span>

            <ArrowRight class="hidden h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 sm:inline" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            class="cursor-pointer rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-[#C7CDD6] dark:hover:bg-[#1D222B] lg:hidden"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen()}
            aria-controls="mobile-nav-drawer"
          >
            <Show
              when={isMobileMenuOpen()}
              fallback={<Menu class="h-5 w-5" />}
            >
              <X class="h-5 w-5" />
            </Show>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Show when={isMobileMenuOpen()}>
        <div
          id="mobile-nav-drawer"
          class="space-y-3 border-b border-slate-200 bg-white/98 px-4 pb-6 pt-3 shadow-xl backdrop-blur-xl dark:border-[#2A303A] dark:bg-[#12151B]/98 lg:hidden"
        >
          <div class="grid grid-cols-1 gap-1">
            <For each={NAV_ITEMS}>
              {(item) => (
                <a
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item, true)}
                  class="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 dark:text-[#C7CDD6] dark:hover:bg-[#1D222B] dark:hover:text-[#3979F5]"
                >
                  <span>{item.name}</span>
                  <ChevronRight class="h-4 w-4 text-slate-400 dark:text-[#7D8796]" />
                </a>
              )}
            </For>
          </div>

          {/* Mobile Currency Selector */}
          <div class="flex items-center justify-between border-t border-slate-100 pt-2 dark:border-[#2A303A]">
            <span class="text-xs font-medium text-slate-500 dark:text-[#7D8796]">
              Currency
            </span>

            <div class="flex gap-1">
              <For each={CURRENCIES}>
                {(item) => (
                  <button
                    type="button"
                    onClick={() => setCurrency(item)}
                    aria-pressed={currency() === item}
                    class={`rounded px-2 py-1 font-['Inter',sans-serif] text-xs font-medium ${
                      currency() === item
                        ? "bg-blue-600 text-white dark:bg-[#3979F5]"
                        : "bg-slate-100 text-slate-600 dark:bg-[#181C23] dark:text-[#C7CDD6]"
                    }`}
                  >
                    {item}
                  </button>
                )}
              </For>
            </div>
          </div>

          {/* Mobile Action Buttons */}
          <div class="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={handleOpenCompare}
              class="w-full rounded-xl border border-slate-200 py-2.5 text-center text-sm font-medium text-slate-700 dark:border-[#2A303A] dark:text-[#C7CDD6] dark:hover:bg-[#1D222B]"
            >
              Compare{" "}
              <span class="font-['Inter',sans-serif] font-medium">48+</span>{" "}
              Hosting Providers
            </button>

            <button
              type="button"
              onClick={handleStartAnalysis}
              class="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-center text-sm font-medium text-white shadow-md dark:bg-[#3979F5] dark:hover:bg-blue-600"
            >
              <Sparkles class="h-4 w-4" />
              <span>Start Free AI Analysis →</span>
            </button>
          </div>
        </div>
      </Show>
    </header>
  );
};