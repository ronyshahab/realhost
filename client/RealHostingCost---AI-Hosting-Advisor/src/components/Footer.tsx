import React, { useState } from 'react';
import { 
  Server, 
  Youtube, 
  Twitter, 
  Linkedin, 
  Facebook, 
  Instagram, 
  CheckCircle2, 
  ArrowRight,
  Send
} from 'lucide-react';

interface FooterProps {
  onStartAnalysis: () => void;
  onOpenCompare: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onStartAnalysis, onOpenCompare }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer 
      id="main-footer"
      className="bg-[#12151B] text-[#C7CDD6] border-t border-[#2A303A] pt-8 sm:pt-10 pb-6 sm:pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-6 sm:pb-8 border-b border-[#2A303A]">
          
          {/* Brand & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <Server className="w-4 h-4" />
              </div>
              <div className="flex items-center text-lg font-medium text-[#F4F7FB] tracking-tight">
                <span>RealHosting</span>
                <span className="text-[#3979F5]">Cost</span>
                <span className="text-xs text-[#7D8796] font-normal ml-0.5">.com</span>
              </div>
            </a>

            <p className="text-sm text-[#AAB4C2] font-normal">
              Choose Smarter. Save More. <br />
              Build With Confidence.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181C23] hover:bg-[#1D222B] hover:text-red-400 border border-[#2A303A] flex items-center justify-center text-[#7D8796] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://x.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181C23] hover:bg-[#1D222B] hover:text-[#3979F5] border border-[#2A303A] flex items-center justify-center text-[#7D8796] transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181C23] hover:bg-[#1D222B] hover:text-[#3979F5] border border-[#2A303A] flex items-center justify-center text-[#7D8796] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181C23] hover:bg-[#1D222B] hover:text-[#3979F5] border border-[#2A303A] flex items-center justify-center text-[#7D8796] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181C23] hover:bg-[#1D222B] hover:text-pink-400 border border-[#2A303A] flex items-center justify-center text-[#7D8796] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* AI Tools Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              AI Tools
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#C7CDD6]">
              <li>
                <button onClick={onStartAnalysis} className="hover:text-[#3979F5] transition-colors text-left cursor-pointer">
                  AI Hosting Advisor
                </button>
              </li>
              <li>
                <a href="#features" className="hover:text-[#3979F5] transition-colors">Cost Calculator</a>
              </li>
              <li>
                <a href="#differentiation" className="hover:text-[#3979F5] transition-colors">Savings Calculator</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#3979F5] transition-colors">Website Cost Calculator</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#3979F5] transition-colors">Hosting Decision Score</a>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              Resources
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#C7CDD6]">
              <li>
                <button onClick={onOpenCompare} className="hover:text-[#3979F5] transition-colors text-left cursor-pointer">
                  Compare Hosting
                </button>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#3979F5] transition-colors">Reviews</a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-[#3979F5] transition-colors">Blog & Guides</a>
              </li>
              <li>
                <a href="#ai-inputs-section" className="hover:text-[#3979F5] transition-colors">Hosting Glossary</a>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-[#3979F5] transition-colors">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              Company
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#C7CDD6]">
              <li>
                <a href="#differentiation" className="hover:text-[#3979F5] transition-colors">About Us</a>
              </li>
              <li>
                <a href="#main-footer" className="hover:text-[#3979F5] transition-colors">Contact Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#3979F5] transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#3979F5] transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              Newsletter
            </h3>
            <p className="text-xs font-normal text-[#7D8796] leading-relaxed">
              Get the latest hosting tips, price updates & AI insights.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#181C23] border border-emerald-500/40 text-[#34D399] text-xs font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  id="newsletter-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#181C23] border border-[#2A303A] text-[#F4F7FB] placeholder-[#7D8796] focus:outline-none focus:ring-2 focus:ring-[#3979F5]"
                />
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="w-full py-2 px-3 bg-[#3979F5] hover:bg-blue-600 active:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 sm:pt-7 text-center text-xs text-[#7D8796] font-normal">
          <p>© <span className="font-['Inter',sans-serif] font-medium">2026</span> RealHostingCost.com — All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};
