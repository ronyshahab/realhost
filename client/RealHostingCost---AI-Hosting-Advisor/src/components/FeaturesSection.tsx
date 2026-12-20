import React, { useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { motion } from 'motion/react';
import { FEATURES_LIST } from '../data/mockData';

export const FeaturesSection: React.FC<{ onStartAnalysis: () => void }> = ({ onStartAnalysis }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="features"
      className="py-8 sm:py-10 md:py-12 bg-white dark:bg-[#0F1115] border-b border-slate-100 dark:border-[#2A303A] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-3.5 sm:mb-4.5"
        >
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-900 dark:text-[#F4F7FB] tracking-tight">
              What You Get with AI Hosting Advisor
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-50 dark:hover:bg-[#1D222B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#3979F5] cursor-pointer"
              aria-label="Previous feature"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-50 dark:hover:bg-[#1D222B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#3979F5] cursor-pointer"
              aria-label="Next feature"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal Scrollable Feature Grid Container */}
        <motion.div
          ref={scrollRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {FEATURES_LIST.map((feat) => {
            return (
              <div
                key={feat.id}
                id={`feature-card-${feat.id}`}
                className="group relative shrink-0 w-[270px] sm:w-[290px] snap-start bg-slate-50/80 dark:bg-[#181C23] rounded-2xl p-4.5 sm:p-5.5 border border-slate-200/90 dark:border-[#2A303A] hover:border-blue-500/50 dark:hover:border-[#3979F5]/50 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-none hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Title & Description */}
                  <h3 className="text-base font-medium text-slate-900 dark:text-[#F4F7FB] group-hover:text-blue-600 dark:group-hover:text-[#3979F5] transition-colors">
                    {feat.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-normal text-slate-600 dark:text-[#C7CDD6] leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-[#2A303A] text-[11px] font-medium text-slate-500 dark:text-[#7D8796] flex items-center justify-between">
                  <span>{feat.badge}</span>
                  <span className="text-blue-600 dark:text-[#3979F5] font-medium group-hover:underline">Included Free</span>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
