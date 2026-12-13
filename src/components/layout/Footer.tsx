import { Link } from 'react-router-dom';
import { ArrowUp, Trash2 } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';

interface FooterProps {
  onClearLocalData?: () => void;
}

export function Footer({ onClearLocalData }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 w-full px-4 pt-2 pb-2 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Animated running golden-yellow border around the lower AgeVersal footer box */}
        <div className="relative overflow-hidden rounded-2xl p-[1.5px] bg-[#B58B4C]/30 dark:bg-[#F5C451]/28 shadow-[0_14px_40px_-22px_rgba(16,21,33,0.28)] dark:shadow-[0_18px_48px_-20px_rgba(245,196,81,0.16)]">
          {/* Primary running golden-yellow border beam */}
          <div
            aria-hidden="true"
            className="creator-starlight-beam pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] min-w-[920px]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(234,179,8,0.32) 312deg, rgba(245,196,81,0.95) 342deg, #FFF5C2 354deg, rgba(245,196,81,0.72) 358deg, transparent 360deg)',
            }}
          />

          {/* Secondary counter-running golden-yellow glint */}
          <div
            aria-hidden="true"
            className="creator-starlight-beam-secondary pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] min-w-[920px]"
            style={{
              background:
                'conic-gradient(from 180deg, transparent 0deg, transparent 315deg, rgba(245,196,81,0.36) 342deg, rgba(255,224,117,0.82) 354deg, transparent 360deg)',
            }}
          />

          {/* Inner frosted glass footer card */}
          <div className="relative rounded-[14.5px] bg-[#FFFFFF]/95 dark:bg-[#0D0D11]/84 backdrop-blur-2xl px-6 py-12 sm:px-10 sm:py-14">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {/* Column 1: AGEVERSAL */}
              <div className="space-y-4">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2.5 text-[#191919] dark:text-[#FAF8F2]"
                >
                  <BrandLogo className="h-7 w-7 text-[#101521] dark:text-[#FAF8F2]" />
                  <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-tight">
                    AgeVersal
                  </span>
                </Link>
                <p className="text-xs font-medium tracking-wide text-[#B58B4C] dark:text-[#F5C451]">
                  Your Age. Your Time. Your Story.
                </p>
                <p className="text-sm leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
                  Precision age calculators, birthday countdowns, exact Gregorian date arithmetic, and meaningful life milestones—calculated privately in your browser.
                </p>
              </div>

              {/* Column 2: EXPLORE */}
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-[#191919] dark:text-[#FAF8F2]">
                  Explore Hubs
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                  <li>
                    <Link
                      to="/age-and-birthday/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Age &amp; Birthday
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/date-calculators/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Date &amp; Time
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/life-milestones/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Life &amp; Milestones
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/all-tools/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      All Tools
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: POPULAR CALCULATORS */}
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-[#191919] dark:text-[#FAF8F2]">
                  Popular Tools
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                  <li>
                    <Link
                      to="/age-calculator/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Age Calculator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/birthday-countdown/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Birthday Countdown
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/age-difference/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Age Difference
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/date-calculators/date-difference/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Date Difference
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/life-statistics/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Life Statistics
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/date-calculators/business-days/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Business Days
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: INFORMATION */}
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-[#191919] dark:text-[#FAF8F2]">
                  Information
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                  <li>
                    <Link
                      to="/about/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      About AgeVersal
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy-policy/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms-of-use/"
                      className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                    >
                      Terms of Use
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
                © {currentYear} AgeVersal. Every calculation runs locally in your browser—private, instant, and exact.
              </p>

              <div className="flex items-center gap-4">
                {onClearLocalData ? (
                  <button
                    type="button"
                    onClick={onClearLocalData}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs text-[#5A5751] dark:text-[#D4CFC2] hover:text-[#191919] dark:hover:text-[#FAF8F2] transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear local data</span>
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#121215] px-3.5 py-1.5 text-xs font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-colors whitespace-nowrap active:scale-95"
                >
                  <ArrowUp className="h-3.5 w-3.5 text-[#B58B4C] dark:text-[#F5C451]" aria-hidden="true" />
                  <span>Top</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
