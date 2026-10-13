import { For } from 'solid-js';
import { Star, ChevronLeft, ChevronRight } from 'lucide-solid';
import { TESTIMONIALS } from '../data/mockData';

export const TestimonialsSection = () => {
  let carouselRef: HTMLDivElement | undefined;

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef) return;

    const { scrollLeft, clientWidth } = carouselRef;
    const scrollAmount = clientWidth * 0.75;

    carouselRef.scrollTo({
      left:
        direction === 'left'
          ? scrollLeft - scrollAmount
          : scrollLeft + scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="testimonials"
      class="py-16 sm:py-20 md:py-24 bg-slate-50/60 dark:bg-[#0F1115] border-b border-slate-200/80 dark:border-[#2A303A] relative"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Nav buttons */}
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 sm:mb-14">
          <div class="text-center sm:text-left">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight">
              Trusted by Thousands of Website Owners
            </h2>

            <p class="mt-2 text-base font-normal text-slate-600 dark:text-[#AAB4C2]">
              Real website owners and developers sharing their experience with
              AI Hosting Advisor.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              class="p-2.5 rounded-xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-50 dark:hover:bg-[#1D222B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#3979F5]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>

            <button
              onClick={() => scroll('right')}
              class="p-2.5 rounded-xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-50 dark:hover:bg-[#1D222B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#3979F5]"
              aria-label="Next testimonial"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Row */}
        <div
          ref={carouselRef}
          class="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none]"
        >
          <For each={TESTIMONIALS}>
            {(t) => (
              <div
                id={`testimonial-card-${t.id}`}
                class="shrink-0 w-[310px] sm:w-[330px] snap-start bg-white dark:bg-[#181C23] rounded-2xl p-6 border border-slate-200/90 dark:border-[#2A303A] shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-500/40 dark:hover:border-[#3979F5]/50 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Stars */}
                  <div class="flex items-center gap-1 text-amber-400 mb-3.5">
                    <For each={Array.from({ length: t.stars })}>
                      {() => (
                        <Star class="w-4 h-4 fill-amber-400 text-amber-400" />
                      )}
                    </For>

                    <span class="text-xs font-['Inter',sans-serif] font-medium text-slate-700 dark:text-[#C7CDD6] ml-1.5">
                      5.0
                    </span>
                  </div>

                  {/* Quote */}
                  <p class="text-xs sm:text-sm text-slate-700 dark:text-[#C7CDD6] leading-relaxed font-normal">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div class="mt-5 pt-4 border-t border-slate-100 dark:border-[#2A303A] flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      class="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-[#2A303A]"
                      referrerpolicy="no-referrer"
                      loading="lazy"
                    />

                    <div>
                      <div class="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                        {t.name}
                      </div>

                      <div class="text-[11px] font-medium text-slate-500 dark:text-[#7D8796]">
                        {t.role}
                      </div>
                    </div>
                  </div>

                  <div class="text-[10px] font-medium text-emerald-600 dark:text-[#34D399] bg-emerald-50 dark:bg-[#1D222B] border border-emerald-200 dark:border-[#2A303A] rounded-full px-2 py-0.5">
                    Verified
                  </div>
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
};
