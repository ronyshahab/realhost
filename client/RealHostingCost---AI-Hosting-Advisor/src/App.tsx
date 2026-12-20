import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ProblemSection } from './components/ProblemSection';
import { AiInputSection } from './components/AiInputSection';
import { ThreeStepWorkflow } from './components/ThreeStepWorkflow';
import { AiProcessingSection } from './components/AiProcessingSection';
import { RecommendationDashboard } from './components/RecommendationDashboard';
import { WhyAiDifferent } from './components/WhyAiDifferent';
import { FeaturesSection } from './components/FeaturesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { InteractiveAdvisorModal } from './components/InteractiveAdvisorModal';
import { ReportPreviewModal } from './components/ReportPreviewModal';
import { CompareModal } from './components/CompareModal';
import { SearchModal } from './components/SearchModal';

export default function App() {
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleOpenAdvisor = () => setIsAdvisorOpen(true);
  const handleOpenReport = () => setIsReportOpen(true);
  const handleOpenCompare = () => setIsCompareOpen(true);
  const handleOpenSearch = () => setIsSearchOpen(true);

  const handleSearchAction = (actionType: string) => {
    if (actionType === 'analysis') handleOpenAdvisor();
    if (actionType === 'compare') handleOpenCompare();
    if (actionType === 'report') handleOpenReport();
  };

  return (
    <ThemeProvider>
      <CurrencyProvider>
        <div className="min-h-screen bg-white dark:bg-[#0F1115] text-slate-900 dark:text-[#C7CDD6] selection:bg-[#3979F5] selection:text-white transition-colors duration-300 flex flex-col font-sans">
          
          {/* STICKY HEADER */}
          <Header 
            onStartAnalysis={handleOpenAdvisor}
            onOpenSearch={handleOpenSearch}
            onOpenCompare={handleOpenCompare}
          />

          {/* MAIN CONTENT REGION */}
          <main id="main-content" className="flex-1">
            
            {/* HERO SECTION + DASHBOARD ANCHOR */}
            <HeroSection 
              onStartAnalysis={handleOpenAdvisor}
              onOpenCompare={handleOpenCompare}
              onOpenReport={handleOpenReport}
            />

            {/* TRUST BAR */}
            <TrustBar />

            {/* PROBLEM SECTION */}
            <ProblemSection 
              onStartAnalysis={handleOpenAdvisor}
            />

            {/* AI INPUTS SECTION */}
            <AiInputSection 
              onStartAnalysis={handleOpenAdvisor}
            />

            {/* 3-STEP WORKFLOW WITH ANIMATED DATA SIGNAL */}
            <ThreeStepWorkflow 
              onStartAnalysis={handleOpenAdvisor}
            />

            {/* AI PROCESSING HOLOGRAPHIC BANNER */}
            <AiProcessingSection />

            {/* RECOMMENDATION DASHBOARD SHOWCASE */}
            <RecommendationDashboard 
              onOpenReport={handleOpenReport}
              onOpenCompare={handleOpenCompare}
            />

            {/* WHY OUR AI IS DIFFERENT */}
            <WhyAiDifferent 
              onStartAnalysis={handleOpenAdvisor}
            />

            {/* WHAT YOU GET WITH AI HOSTING ADVISOR */}
            <FeaturesSection 
              onStartAnalysis={handleOpenAdvisor}
            />

            {/* FREQUENTLY ASKED QUESTIONS */}
            <FaqSection />

            {/* FINAL CTA BANNER */}
            <FinalCta 
              onStartAnalysis={handleOpenAdvisor}
              onOpenCompare={handleOpenCompare}
            />

          </main>

          {/* FOOTER */}
          <Footer 
            onStartAnalysis={handleOpenAdvisor}
            onOpenCompare={handleOpenCompare}
          />

          {/* INTERACTIVE MODALS & TOOLS */}
          <InteractiveAdvisorModal 
            isOpen={isAdvisorOpen}
            onClose={() => setIsAdvisorOpen(false)}
            onViewFullReport={() => {
              setIsAdvisorOpen(false);
              setIsReportOpen(true);
            }}
          />

          <ReportPreviewModal 
            isOpen={isReportOpen}
            onClose={() => setIsReportOpen(false)}
          />

          <CompareModal 
            isOpen={isCompareOpen}
            onClose={() => setIsCompareOpen(false)}
            onSelectProvider={(name) => {
              setIsCompareOpen(false);
              setIsAdvisorOpen(true);
            }}
          />

          <SearchModal 
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onSelectAction={handleSearchAction}
          />

        </div>
      </CurrencyProvider>
    </ThemeProvider>
  );
}
