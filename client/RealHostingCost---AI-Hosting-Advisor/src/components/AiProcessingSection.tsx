import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Cpu, 
  BrainCircuit, 
  Layers 
} from 'lucide-react';

export const AiProcessingSection: React.FC = () => {
  const [percent, setPercent] = useState(92);

  const checks = [
    <span>Scanning <span className="font-['Inter',sans-serif] font-medium">320</span>+ Hosting Plans</span>,
    <span>Analyzing Renewal Prices</span>,
    <span>Checking Uptime & Speed</span>,
    <span>Evaluating Support Quality</span>,
    <span>Comparing <span className="font-['Inter',sans-serif] font-medium">300</span>+ Data Points</span>,
    <span>Predicting Future Performance</span>,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 98) return 92;
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="ai-processing-section"
      className="py-6 sm:py-8 md:py-9 bg-[#0F1115] text-[#C7CDD6] relative overflow-hidden"
    >
      {/* Neural Background Grid effect */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(#2A303A_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Glowing Banner Container */}
        <div 
          id="ai-processing-card"
          className="bg-gradient-to-r from-[#181C23] via-[#12151B] to-[#181C23] border border-[#2A303A] rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-2xl relative overflow-hidden"
        >
          
          {/* Subtle Ambient Radial Lights */}
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            
            {/* LEFT: Glowing AI Brain Holographic Visual */}
            <div className="md:col-span-4 lg:col-span-3 flex justify-center">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#181C23] border-2 border-[#3979F5]/40 flex items-center justify-center shadow-xl shadow-blue-500/10 group">
                
                {/* Orbiting Ring */}
                <div className="absolute inset-2 border border-dashed border-[#3979F5]/50 rounded-full animate-radar" />
                
                {/* Center AI Node */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-[#3979F5] to-blue-600 flex flex-col items-center justify-center text-white shadow-lg shadow-blue-500/30">
                  <BrainCircuit className="w-8 h-8 sm:w-10 sm:h-10 text-white animate-pulse" />
                  <span className="text-xs font-medium tracking-widest mt-1">AI</span>
                </div>
              </div>
            </div>

            {/* CENTER: AI Status Checklist */}
            <div className="md:col-span-8 lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-ping" />
                <h3 className="text-2xl sm:text-3xl font-medium text-[#F4F7FB] tracking-tight">
                  AI is Analyzing...
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-normal">
                {checks.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[#34D399] bg-[#181C23] p-2.5 rounded-xl border border-[#2A303A] shadow-xs">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#34D399]" />
                    <span className="text-[#C7CDD6] font-normal">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Circular Progress Gauge */}
            <div className="md:col-span-12 lg:col-span-3 flex flex-col items-center justify-center text-center pt-4 lg:pt-0 lg:border-l lg:border-[#2A303A]">
              
              {/* Circular Gauge */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  {/* Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-[#2A303A]"
                    strokeWidth="8"
                    fill="none"
                  />
                  {/* Progress Line */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-[#3979F5] transition-all duration-500"
                    strokeWidth="8"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * percent) / 100}
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl sm:text-3xl font-medium text-[#F4F7FB] font-['Inter',sans-serif]">{percent}%</span>
                  <span className="text-[10px] uppercase font-medium text-[#34D399] tracking-wider">Complete</span>
                </div>
              </div>

              <p className="mt-3 text-xs font-normal text-[#AAB4C2] max-w-[200px] leading-relaxed">
                Almost there! Generating verified recommendations...
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
