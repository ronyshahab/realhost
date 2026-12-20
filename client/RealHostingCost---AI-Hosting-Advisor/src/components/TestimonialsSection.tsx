import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';
import { useCurrency } from '../context/CurrencyContext';

export const TestimonialsSection: React.FC = () => {
  const { formatPrice } = useCurrency();
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = clientWidth * 0.75;
      carouselRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="testimonials"
      className="py-16 sm:py-20 md:py-24 bg-slate-50/60 dark:bg-[#0F1115] border-b border-slate-200/80 dark:border-[#2A303A] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Nav buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 sm:mb-14">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight">
              Trusted by Thousands of Website Owners
            </h2>
            <p className="mt-2 text-base font-normal text-slate-600 dark:text-[#AAB4C2]">
              Real website owners and developers sharing their experience with AI Hosting Advisor.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-50 dark:hover:bg-[#1D222B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#3979F5]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-50 dark:hover:bg-[#1D222B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#3979F5]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Row */}
        <div 
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              id={`testimonial-card-${t.id}`}
              className="shrink-0 w-[310px] sm:w-[330px] snap-start bg-white dark:bg-[#181C23] rounded-2xl p-6 border border-slate-200/90 dark:border-[#2A303A] shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-500/40 dark:hover:border-[#3979F5]/50 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3.5">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-['Inter',sans-serif] font-medium text-slate-700 dark:text-[#C7CDD6] ml-1.5">5.0</span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-[#C7CDD6] leading-relaxed font-normal">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#2A303A] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-[#2A303A]"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div>
                    <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
                      {t.name}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-[#7D8796]">
                      {t.role}
                    </div>
                  </div>
                </div>

                <div className="text-[10px] font-medium text-emerald-600 dark:text-[#34D399] bg-emerald-50 dark:bg-[#1D222B] border border-emerald-200 dark:border-[#2A303A] rounded-full px-2 py-0.5">
                  Verified
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
