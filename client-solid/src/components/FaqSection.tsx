import { createSignal, createMemo, For, Show } from "solid-js";
import type { Component, JSX } from "solid-js";
import {
  HelpCircle,
  Search,
  ChevronDown,
  X,
  CheckCircle2,
} from "lucide-solid";

interface FaqItem {
  id: number;
  question: string;
  answer: JSX.Element;
  category?: string;
}

export const FaqSection: Component = () => {
  const [searchQuery, setSearchQuery] = createSignal("");
  const [openIds, setOpenIds] = createSignal<number[]>([]);

  const faqData: FaqItem[] = [
    {
      id: 1,
      question: "What is an AI Hosting Advisor?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          An AI Hosting Advisor is a tool that analyzes your website requirements
          and recommends hosting options that best fit your needs. RealHostingCost
          considers factors such as website type, traffic, budget, storage,
          performance, technical experience, and future growth to help you make a
          more informed hosting decision.
        </p>
      ),
    },
    {
      id: 2,
      question: "How does the RealHostingCost AI Hosting Advisor work?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          The AI Hosting Advisor asks you a few simple questions about your
          website and hosting requirements. It then analyzes your answers against
          hosting plans and providers to evaluate factors such as price,
          performance, features, scalability, support, and long-term value before
          generating a personalized recommendation.
        </p>
      ),
    },
    {
      id: 3,
      question: "Can AI really help me choose the best web hosting?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. AI can make hosting selection easier by analyzing multiple factors
          at once instead of relying only on advertised prices or generic reviews.
          RealHostingCost is designed to match hosting options to your specific
          website requirements, helping you understand why a particular plan may
          or may not be suitable.
        </p>
      ),
    },
    {
      id: 4,
      question: "What information does the AI Hosting Advisor analyze?",
      answer: (
        <div class="space-y-3 text-slate-600 dark:text-[#C7CDD6] text-sm sm:text-base">
          <p class="leading-relaxed">
            Depending on your situation, the advisor can consider:
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <For
              each={[
                "Website type",
                "Monthly visitors",
                "WordPress or other CMS",
                "Number of websites",
                "Storage requirements",
                "Performance needs",
                "Budget constraints",
                "Email requirements",
                "Security requirements",
                "Technical experience",
                "Expected future growth",
                "Hosting features and limitations",
              ]}
            >
              {(item) => (
                <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-[#C7CDD6]">
                  <CheckCircle2 class="w-3.5 h-3.5 text-blue-500 dark:text-[#3979F5] shrink-0" />
                  <span>{item}</span>
                </div>
              )}
            </For>
          </div>

          <p class="leading-relaxed pt-1">
            This information helps create a more personalized hosting
            recommendation.
          </p>
        </div>
      ),
    },
    {
      id: 5,
      question:
        "Can the AI Hosting Advisor recommend hosting for WordPress websites?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. The AI Hosting Advisor can evaluate hosting options for WordPress
          websites, including factors such as expected traffic, performance
          requirements, storage, website size, budget, and future growth. This can
          help you determine whether shared, WordPress, cloud, VPS, or another
          hosting solution is appropriate.
        </p>
      ),
    },
    {
      id: 6,
      question: "Can RealHostingCost recommend hosting for beginners?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. The AI Hosting Advisor is designed for beginners as well as
          experienced website owners. You don't need to understand technical
          hosting terminology to use it. Simply answer the questions about your
          website, and the AI translates your requirements into a practical
          hosting recommendation.
        </p>
      ),
    },
    {
      id: 7,
      question: "Does the AI Hosting Advisor compare different hosting providers?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. RealHostingCost can compare hosting providers and plans based on
          factors such as pricing, renewal costs, features, performance,
          scalability, support, and overall value. The goal is to help you
          understand which options fit your requirements instead of simply
          showing the cheapest plan.
        </p>
      ),
    },
    {
      id: 8,
      question: "Does the AI Hosting Advisor consider hosting renewal prices?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. Renewal pricing is an important part of evaluating the real cost
          of hosting. An introductory price can look attractive initially but
          become significantly more expensive at renewal. RealHostingCost is
          designed to consider long-term costs so you can make a decision based
          on more than the first-year promotional price.
        </p>
      ),
    },
    {
      id: 9,
      question:
        "Can the AI Hosting Advisor tell me if a hosting plan is too expensive?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          It can help identify situations where a hosting plan may be more
          expensive or more powerful than your current requirements justify. The
          analysis can compare your expected usage, included resources, pricing,
          and available alternatives to highlight potential opportunities to
          reduce hosting costs without unnecessarily sacrificing performance.
        </p>
      ),
    },
    {
      id: 10,
      question:
        "Can I use the AI Hosting Advisor if I already have a website and hosting?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. You don't have to be purchasing hosting for the first time.
          Existing website owners can use RealHostingCost to evaluate their
          current hosting, compare alternatives, understand renewal costs, and
          determine whether their current plan still matches their website's
          needs.
        </p>
      ),
    },
    {
      id: 11,
      question:
        "Can the AI Hosting Advisor recommend hosting based on my website traffic?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          Yes. Website traffic is one of the important factors in choosing
          hosting. A small blog with a few thousand monthly visitors may have
          very different requirements from an eCommerce store or high-traffic
          website. RealHostingCost uses your traffic requirements along with
          other factors to help identify an appropriate hosting solution.
        </p>
      ),
    },
    {
      id: 12,
      question: "Will the AI always recommend the cheapest hosting plan?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          No. The cheapest hosting plan isn't necessarily the best hosting plan.
          RealHostingCost focuses on matching hosting to your requirements,
          considering factors such as performance, resources, features,
          scalability, support, and long-term cost. The goal is to find the right
          value—not simply the lowest advertised price.
        </p>
      ),
    },
    {
      id: 13,
      question: "How accurate are AI hosting recommendations?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          The quality of a recommendation depends on the accuracy and completeness
          of the information provided, as well as the quality and freshness of
          the hosting data being analyzed. RealHostingCost uses your requirements
          and available hosting data to generate a personalized recommendation,
          but you should always verify current pricing, terms, resource limits,
          and provider policies before purchasing.
        </p>
      ),
    },
    {
      id: 14,
      question: "How long does the AI Hosting Advisor take?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          The assessment is designed to be quick and beginner-friendly. By
          answering a short series of questions about your website and
          requirements, you can receive a personalized hosting analysis without
          manually comparing dozens of hosting plans.
        </p>
      ),
    },
    {
      id: 15,
      question: "Is the RealHostingCost AI Hosting Advisor free?",
      answer: (
        <p class="text-slate-600 dark:text-[#C7CDD6] leading-relaxed text-sm sm:text-base">
          The AI Hosting Advisor assessment is designed to be free to use,
          allowing you to evaluate your hosting requirements and explore
          personalized recommendations without requiring a hosting purchase. Any
          specific limitations or premium features should be clearly displayed
          before you use or purchase them.
        </p>
      ),
    },
  ];

  const filteredFaqs = createMemo(() => {
    const query = searchQuery().toLowerCase().trim();

    if (!query) return faqData;

    return faqData.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        (typeof faq.answer === "string" &&
          faq.answer.toLowerCase().includes(query)),
    );
  });

  const toggleFaq = (id: number) => {
    setOpenIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const handleExpandAll = () => {
    setOpenIds(faqData.map((faq) => faq.id));
  };

  const handleCollapseAll = () => {
    setOpenIds([]);
  };

  return (
    <section
      id="faq-section"
      class="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] relative overflow-hidden border-t border-slate-200/80 dark:border-[#2A303A]"
    >
      {/* Background glow */}
      <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial from-blue-500/5 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div class="text-center max-w-3xl mx-auto mb-3.5 sm:mb-4.5">
          <div class="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#181C23] border border-blue-200/80 dark:border-[#2A303A] text-blue-600 dark:text-[#3979F5] text-xs font-medium uppercase tracking-wider mb-1.5 shadow-2xs">
            <span>HOSTING COST INTELLIGENCE</span>
          </div>

          <h2 class="text-2xl sm:text-3xl md:text-5xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Search and accordion controls */}
        <div class="max-w-4xl mx-auto mb-4 sm:mb-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div class="relative flex-1">
            <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-[#7D8796]">
              <Search class="w-4 h-4" />
            </div>

            <input
              type="text"
              value={searchQuery()}
              onInput={(event) => setSearchQuery(event.currentTarget.value)}
              placeholder="Search questions (e.g. renewal, savings, wordpress, traffic)..."
              class="w-full pl-10 pr-9 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-[#181C23] border border-slate-200/90 dark:border-[#2A303A] text-slate-900 dark:text-[#F4F7FB] text-xs sm:text-sm placeholder-slate-400 dark:placeholder-[#7D8796] focus:outline-none focus:ring-2 focus:ring-[#3979F5]/30 focus:border-[#3979F5] transition-all shadow-2xs"
            />

            <Show when={searchQuery()}>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] transition-colors"
                aria-label="Clear search"
              >
                <X class="w-4 h-4" />
              </button>
            </Show>
          </div>

          <div class="flex items-center justify-center sm:justify-end gap-3 text-xs sm:text-sm font-medium shrink-0 select-none">
            <button
              type="button"
              onClick={handleExpandAll}
              class="text-blue-600 dark:text-[#3979F5] hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Expand All
            </button>

            <span class="text-slate-300 dark:text-[#2A303A]">•</span>

            <button
              type="button"
              onClick={handleCollapseAll}
              class="text-slate-500 dark:text-[#7D8796] hover:text-slate-700 dark:hover:text-[#F4F7FB] transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* FAQ grid */}
        <Show
          when={filteredFaqs().length > 0}
          fallback={
            <div class="text-center py-12 px-4 rounded-2xl border border-dashed border-slate-300 dark:border-[#2A303A] max-w-xl mx-auto">
              <HelpCircle class="w-8 h-8 text-slate-400 dark:text-[#7D8796] mx-auto mb-2 opacity-60" />

              <p class="text-slate-700 dark:text-[#F4F7FB] font-medium mb-1">
                No matching questions found
              </p>

              <p class="text-xs text-slate-500 dark:text-[#7D8796] mb-4">
                Try searching for a different keyword like "pricing", "traffic",
                or "WordPress".
              </p>

              <button
                type="button"
                onClick={() => setSearchQuery("")}
                class="px-4 py-1.5 rounded-lg bg-blue-600 dark:bg-[#3979F5] text-white text-xs font-medium hover:bg-blue-700 transition-colors"
              >
                Reset Search
              </button>
            </div>
          }
        >
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start max-w-6xl mx-auto">
            <For each={filteredFaqs()}>
              {(faq) => {
                const isOpen = () => openIds().includes(faq.id);

                return (
                  <div
                    class={`rounded-2xl transition-all duration-200 border ${
                      isOpen()
                        ? "bg-white dark:bg-[#181C23] border-blue-500/80 dark:border-[#3979F5] shadow-md shadow-blue-500/5"
                        : "bg-white dark:bg-[#181C23] hover:bg-slate-50/50 dark:hover:bg-[#1D222B] border-slate-200/90 dark:border-[#2A303A]"
                    }`}
                    onMouseEnter={() =>
                      setOpenIds((previous) =>
                        previous.includes(faq.id)
                          ? previous
                          : [...previous, faq.id],
                      )
                    }
                    onMouseLeave={() =>
                      setOpenIds((previous) =>
                        previous.filter((id) => id !== faq.id),
                      )
                    }
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      class="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 cursor-pointer group"
                      aria-expanded={isOpen()}
                    >
                      <span class="text-sm sm:text-base font-medium text-slate-900 dark:text-[#F4F7FB] leading-snug group-hover:text-blue-600 dark:group-hover:text-[#3979F5] transition-colors">
                        {faq.question}
                      </span>

                      <div
                        class={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen()
                            ? "bg-blue-100 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] rotate-180"
                            : "bg-slate-100 dark:bg-[#1D222B] text-slate-500 dark:text-[#7D8796] group-hover:bg-slate-200 dark:group-hover:bg-[#2A303A]"
                        }`}
                      >
                        <ChevronDown class="w-4 h-4" />
                      </div>
                    </button>

                    <Show when={isOpen()}>
                      <div class="overflow-hidden">
                        <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-slate-200/50 dark:border-[#2A303A]">
                          {faq.answer}
                        </div>
                      </div>
                    </Show>
                  </div>
                );
              }}
            </For>
          </div>
        </Show>
      </div>
    </section>
  );
};