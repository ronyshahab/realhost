import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  DollarSign, 
  Server, 
  Bot, 
  RotateCcw,
  Download,
  Share2,
  ExternalLink
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { TOP_PROVIDERS } from '../data/mockData';
import { HostingProvider } from '../types';
import TypeModal from './interactiveModals/TypeModal';
import TrafficModal from './interactiveModals/TrafficModal';
import PriorityModal from './interactiveModals/PriorityModal';
import BudgetModal from './interactiveModals/BudgetModal';
import { Currency } from '../types';
import { apiCall } from '../utility/axios';
import Report from './interactiveModals/Report';

interface InteractiveAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewFullReport: () => void;
}

export const InteractiveAdvisorModal: React.FC<InteractiveAdvisorModalProps> = ({
  isOpen,
  onClose,
  onViewFullReport,
}) => {

  const { formatPrice, currency, setCurrency } = useCurrency();
  const [step, setStep] = useState<number>(1);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [processingMsg, setProcessingMsg] = useState<string>('Initializing neural matrix...');
  const [tenure, setTenure] = useState<number>(1);

  // User selections
  const [websiteType, setWebsiteType] = useState<string>('WordPress Blog / Content');
  const [traffic, setTraffic] = useState<string>('10k – 50k visitors/mo');
  const [priority, setPriority] = useState<string>('saving');
  const [budget, setBudget] = useState<number>(1);
  const [experience, setExperience] = useState<string>('Beginner / Intermediate (Needs Easy UI)');
  const [response, setResponse] = useState<any>(null);

  if (!isOpen) return null;

  const CURRENCY_OPTIONS: { code: Currency; label: string }[] = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'INR', label: 'INR (₹)' },
];



  const handleStartAnalysis = async () => {
    setIsProcessing(true);
    setProgress(15);
    setProcessingMsg('Scanning 320+ hosting pricing catalogs...');

    const payload = {
      tenure,
      budget,
      priority,
      traffic,
      types:websiteType
    }

    const res =  await apiCall("/get_recommendation", "POST", payload)
    
    setResponse(res);

    const t1 = setTimeout(() => {
      setProgress(45);
      setProcessingMsg('Checking real TTFB speed & uptime benchmarks...');
    }, 600);

    const t2 = setTimeout(() => {
      setProgress(78);
      setProcessingMsg('Calculating 3-year true renewal costs & hidden fees...');
    }, 1200);

    const t3 = setTimeout(() => {
      setProgress(100);
      setProcessingMsg('Matching optimal server configuration...');
    }, 1800);

    const t4 = setTimeout(() => {
      setIsProcessing(false);
      setStep(6); // Result step
    }, 2200);
  };

  const handleReset = () => {
    setStep(1);
    setProgress(0);
    setIsProcessing(false);
  };

  // Determine recommendation based on answers
  // const recommendedHost: HostingProvider = 
  //   traffic.includes('100k+') || priority.includes('High Performance') 
  //     ? TOP_PROVIDERS.find(p => p.id === 'cloudways') || TOP_PROVIDERS[0]
  //     : priority.includes('Agency') 
  //     ? TOP_PROVIDERS.find(p => p.id === 'siteground') || TOP_PROVIDERS[0]
  //     : TOP_PROVIDERS[0]; // Hostinger

  return (
    <div 
      id="advisor-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="advisor-modal-box"
        className="relative w-full max-w-2xl bg-white dark:bg-[#181C23] rounded-3xl shadow-2xl border border-slate-200 dark:border-[#2A303A] p-6 sm:p-8 text-slate-900 dark:text-[#F4F7FB] my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="advisor-modal-close"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 dark:text-[#7D8796] dark:hover:text-[#F4F7FB] rounded-full hover:bg-slate-100 dark:hover:bg-[#1D222B] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-xl bg-blue-600 dark:bg-[#3979F5] flex items-center justify-center text-white shadow-md shadow-blue-500/30">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-medium text-slate-900 dark:text-[#F4F7FB]">AI Hosting Advisor</h2>
            <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796]">
              Step <span className="font-['Inter',sans-serif] font-medium">{step > 4 ? 4 : step}</span> of <span className="font-['Inter',sans-serif] font-medium">4</span> • <span className="font-['Inter',sans-serif] font-medium">60</span>-Second Analysis
            </p>
          </div>
        </div>

        {/* PROCESSING STATE */}
        {isProcessing && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-5">
            <div className="relative w-20 h-20">
              <div className="w-full h-full rounded-full border-4 border-slate-200 dark:border-[#2A303A] border-t-blue-600 dark:border-t-[#3979F5] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-blue-600 dark:text-[#3979F5]">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
            </div>
            
            <div>
              <div className="text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">Analyzing Hosting Plans...</div>
              <p className="text-xs font-normal text-slate-500 dark:text-[#7D8796] mt-1">{processingMsg}</p>
            </div>

            <div className="w-full max-w-xs bg-slate-100 dark:bg-[#1D222B] rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-[#3979F5] dark:to-[#3979F5] h-full transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* STEP 1: Website Type */}
        {!isProcessing && step === 1 && (
            <TypeModal websiteType={websiteType} setWebsiteType={setWebsiteType} setStep={setStep}/>
        )}

        {/* STEP 2: Traffic & Concurrency */}
        {!isProcessing && step === 2 && (
            <TrafficModal traffic={traffic} setTraffic={setTraffic} setStep={setStep}/>
        )}

        {/* STEP 3: Budget & Goals */}

        {!isProcessing && step === 3 && (
          <>
<select
  aria-label="Currency"
  value={currency}
  onChange={(e) => setCurrency(e.target.value as Currency)}
  className="ml-auto text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#1D222B] text-slate-700 dark:text-[#C7CDD6] outline-none focus:border-blue-600 dark:focus:border-[#3979F5] cursor-pointer"
>
  {CURRENCY_OPTIONS.map((c) => (
    <option key={c.code} value={c.code}>{c.label}</option>
  ))}
</select>
            <BudgetModal budget={budget} setBudget={setBudget} setStep={setStep} tenure={tenure} setTenure={setTenure} />
            </>
        )}

        {!isProcessing && step === 4 && (
            <PriorityModal priority={priority} setPriority={setPriority} setStep={setStep} handleStartAnalysis={handleStartAnalysis}/>
        )}

        {/* STEP 5: FINAL GENERATED RECOMMENDATION */}
        {!isProcessing && step === 6 && (

          <>
            <Report recommendedHost={response}/>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onViewFullReport();
                }}
                className="flex-1 py-3 px-4 bg-blue-600 dark:bg-[#3979F5] hover:bg-blue-700 text-white font-medium text-sm rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Full Executive Report</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleReset}
                className="py-3 px-4 bg-slate-100 dark:bg-[#1D222B] hover:bg-slate-200 dark:hover:bg-[#2A303A] text-slate-700 dark:text-[#C7CDD6] font-medium text-sm rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Re-calculate</span>
              </button>
            </div>
            </>
        )}

      </div>
    </div>
  );
};
