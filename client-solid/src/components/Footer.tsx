import { createSignal, Show } from "solid-js";
import type { Component } from "solid-js";
import {
  Server,
//   Youtube,
//   X,
//   Link,
//   Facebook,
//   Instagram,
  CheckCircle2,
  Send,
} from "lucide-solid";

import {
  SiFacebook,
  SiX,
  SiYoutube,
  SiInstagram,
  SiLinkerd
} from 'solid-icons/si';

interface FooterProps {
  onStartAnalysis: () => void;
  onOpenCompare: () => void;
}

export const Footer: Component<FooterProps> = (props) => {
  const [email, setEmail] = createSignal("");
  const [subscribed, setSubscribed] = createSignal(false);

  const handleSubscribe = (event: SubmitEvent) => {
    event.preventDefault();

    if (email().trim() && email().includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      id="main-footer"
      class="border-t border-[#2A303A] bg-[#12151B] pb-6 pt-8 text-[#C7CDD6] sm:pb-8 sm:pt-10"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div class="grid grid-cols-1 gap-6 border-b border-[#2A303A] pb-6 sm:pb-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Social Column */}
          <div class="space-y-4 lg:col-span-4">
            <a href="#" class="flex items-center gap-2">
              <div class="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md">
                <Server class="h-4 w-4" />
              </div>

              <div class="flex items-center text-lg font-medium tracking-tight text-[#F4F7FB]">
                <span>RealHosting</span>
                <span class="text-[#3979F5]">Cost</span>
                <span class="ml-0.5 text-xs font-normal text-[#7D8796]">
                  .com
                </span>
              </div>
            </a>

            <p class="text-sm font-normal text-[#AAB4C2]">
              Choose Smarter. Save More.
              <br />
              Build With Confidence.
            </p>

            {/* Social Icons */}
            <div class="flex items-center gap-3 pt-2">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A303A] bg-[#181C23] text-[#7D8796] transition-colors hover:bg-[#1D222B] hover:text-red-400"
                aria-label="YouTube"
              >
                <SiYoutube class="h-4 w-4" />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A303A] bg-[#181C23] text-[#7D8796] transition-colors hover:bg-[#1D222B] hover:text-[#3979F5]"
                aria-label="Twitter / X"
              >
                <SiX class="h-4 w-4" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A303A] bg-[#181C23] text-[#7D8796] transition-colors hover:bg-[#1D222B] hover:text-[#3979F5]"
                aria-label="LinkedIn"
              >
                <SiLinkerd class="h-4 w-4" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A303A] bg-[#181C23] text-[#7D8796] transition-colors hover:bg-[#1D222B] hover:text-[#3979F5]"
                aria-label="Facebook"
              >
                <SiFacebook class="h-4 w-4" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A303A] bg-[#181C23] text-[#7D8796] transition-colors hover:bg-[#1D222B] hover:text-pink-400"
                aria-label="Instagram"
              >
                <SiInstagram class="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* AI Tools Column */}
          <div class="space-y-3 lg:col-span-2">
            <h3 class="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              AI Tools
            </h3>

            <ul class="space-y-2 text-xs font-medium text-[#C7CDD6]">
              <li>
                <button
                  type="button"
                  onClick={props.onStartAnalysis}
                  class="cursor-pointer text-left transition-colors hover:text-[#3979F5]"
                >
                  AI Hosting Advisor
                </button>
              </li>
              <li>
                <a
                  href="#features"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Cost Calculator
                </a>
              </li>
              <li>
                <a
                  href="#differentiation"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Savings Calculator
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Website Cost Calculator
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Hosting Decision Score
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div class="space-y-3 lg:col-span-2">
            <h3 class="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              Resources
            </h3>

            <ul class="space-y-2 text-xs font-medium text-[#C7CDD6]">
              <li>
                <button
                  type="button"
                  onClick={props.onOpenCompare}
                  class="cursor-pointer text-left transition-colors hover:text-[#3979F5]"
                >
                  Compare Hosting
                </button>
              </li>
              <li>
                <a
                  href="#testimonials"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#workflow"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Blog &amp; Guides
                </a>
              </li>
              <li>
                <a
                  href="#ai-inputs-section"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Hosting Glossary
                </a>
              </li>
              <li>
                <a
                  href="#faq-section"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div class="space-y-3 lg:col-span-2">
            <h3 class="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              Company
            </h3>

            <ul class="space-y-2 text-xs font-medium text-[#C7CDD6]">
              <li>
                <a
                  href="#differentiation"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#main-footer"
                  class="transition-colors hover:text-[#3979F5]"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" class="transition-colors hover:text-[#3979F5]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" class="transition-colors hover:text-[#3979F5]">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div class="space-y-3 lg:col-span-2">
            <h3 class="text-xs font-medium uppercase tracking-wider text-[#F4F7FB]">
              Newsletter
            </h3>

            <p class="text-xs font-normal leading-relaxed text-[#7D8796]">
              Get the latest hosting tips, price updates &amp; AI insights.
            </p>

            <Show
              when={subscribed()}
              fallback={
                <form onSubmit={handleSubscribe} class="flex flex-col gap-2">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    value={email()}
                    onInput={(event) => setEmail(event.currentTarget.value)}
                    placeholder="Enter your email"
                    required
                    class="w-full rounded-lg border border-[#2A303A] bg-[#181C23] px-3 py-2 text-xs text-[#F4F7FB] placeholder-[#7D8796] focus:outline-none focus:ring-2 focus:ring-[#3979F5]"
                  />

                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    class="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#3979F5] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-600 active:bg-blue-700"
                  >
                    <span>Subscribe</span>
                    <Send class="h-3 w-3" />
                  </button>
                </form>
              }
            >
              <div
                role="status"
                class="flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-[#181C23] p-2 text-xs font-medium text-[#34D399]"
              >
                <CheckCircle2 class="h-4 w-4 shrink-0" />
                <span>Subscribed successfully!</span>
              </div>
            </Show>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div class="pt-6 text-center text-xs font-normal text-[#7D8796] sm:pt-7">
          <p>
            ©{" "}
            <span class="font-['Inter',sans-serif] font-medium">2026</span>{" "}
            RealHostingCost.com — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};