import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from '../ui/BrandLogo';
import { ThemeMode } from '../../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

interface NavDropdownItem {
  label: string;
  to: string;
}

interface NavEntry {
  label: string;
  to: string;
  children?: NavDropdownItem[];
}

const NAV_ITEMS: NavEntry[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Age & Birthday',
    to: '/age-and-birthday/',
    children: [
      { label: 'Age Calculator', to: '/age-calculator/' },
      { label: 'Birthday Countdown', to: '/birthday-countdown/' },
      { label: 'Age Difference', to: '/age-difference/' },
      { label: 'Age on Any Date', to: '/age-on-date/' },
      { label: 'Pet Age Calculator', to: '/pet-age-calculator/' },
    ],
  },
  {
    label: 'Date & Time',
    to: '/date-calculators/',
    children: [
      { label: 'Date Difference', to: '/date-calculators/date-difference/' },
      { label: 'Days Between Dates', to: '/date-calculators/days-between/' },
      { label: 'Add / Subtract Days', to: '/date-calculators/add-days/' },
      { label: 'Business Days', to: '/date-calculators/business-days/' },
      { label: 'Leap Year Calculator', to: '/date-calculators/leap-year/' },
      { label: 'Time Duration', to: '/date-calculators/time-duration/' },
      { label: 'Days Until a Date', to: '/date-calculators/days-until/' },
      { label: 'Weekday Finder', to: '/date-calculators/weekday-finder/' },
    ],
  },
  {
    label: 'Life & Milestones',
    to: '/life-milestones/',
    children: [
      { label: 'Life Statistics & Milestones', to: '/life-statistics/' },
      { label: 'Day of Birth Finder', to: '/day-of-birth/' },
      { label: 'Age on Any Date', to: '/age-on-date/' },
    ],
  },
  { label: 'All Tools', to: '/all-tools/' },
];

export function Navbar({ theme, onToggleTheme, onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrolled(scrollTop > 10);
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    const clean = path.replace(/\/$/, '');
    if (clean === '/all-tools' && location.pathname.startsWith('/calculators')) return true;
    if (
      clean === '/age-and-birthday' &&
      ['/age-calculator', '/birthday-countdown', '/age-difference', '/age-on-date', '/pet-age-calculator'].some(
        (p) => location.pathname.startsWith(p)
      )
    ) {
      return true;
    }
    if (
      clean === '/life-milestones' &&
      ['/life-statistics', '/day-of-birth'].some((p) => location.pathname.startsWith(p))
    ) {
      return true;
    }
    return location.pathname.startsWith(clean);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#E6E2DA] dark:border-[#F5C451]/18 bg-[#F8F7F3]/92 dark:bg-[#0A0A0D]/76 backdrop-blur-xl shadow-[0_6px_24px_-16px_rgba(0,0,0,0.22)] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.85)]'
          : 'border-[#E6E2DA]/60 dark:border-[#F5C451]/12 bg-[#F8F7F3]/82 dark:bg-[#0A0A0D]/62 backdrop-blur-lg'
      }`}
    >
      {/* Top Scroll Progress Ray Line */}
      <div
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden bg-transparent"
      >
        <div
          className="relative h-full bg-gradient-to-r from-[#B58B4C] via-[#F5C451] to-[#FFF2B2] transition-[width] duration-75 ease-out shadow-[0_0_12px_rgba(245,196,81,0.85)]"
          style={{ width: `${scrollProgress}%` }}
        >
          {scrollProgress > 0.5 ? (
            <span
              aria-hidden="true"
              className="absolute right-0 top-1/2 h-2 w-8 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FFE58F] to-white blur-[1.5px] opacity-95"
            />
          ) : null}
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[#191919] dark:text-[#FAF8F2] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B4C] dark:focus-visible:ring-[#F5C451]"
        >
          <BrandLogo className="h-7 w-7 text-[#101521] dark:text-[#FAF8F2]" />
          <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-tight">AgeVersal</span>
        </Link>

        {/* Center: 5 Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            if (!item.children) {
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#191919] dark:text-[#FAF8F2]'
                      : 'text-[#5A5751] dark:text-[#D4CFC2] hover:text-[#191919] dark:hover:text-[#FAF8F2]'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#B58B4C] dark:bg-[#F5C451]" />
                  ) : null}
                </Link>
              );
            }

            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.to}
                  className={`relative inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#191919] dark:text-[#FAF8F2]'
                      : 'text-[#5A5751] dark:text-[#D4CFC2] hover:text-[#191919] dark:hover:text-[#FAF8F2]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 opacity-70 transition-transform duration-150 ${
                      openDropdown === item.label ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  {active ? (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#B58B4C] dark:bg-[#F5C451]" />
                  ) : null}
                </Link>

                <AnimatePresence>
                  {openDropdown === item.label ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute left-0 top-full pt-2 w-60 z-50"
                    >
                      <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-1.5 shadow-xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="block rounded-lg px-3 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] hover:bg-[#F8F7F3] dark:hover:bg-[#0A0A0D] hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Search, Theme Toggle, Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search calculators"
            title="Search calculators (Ctrl+K)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#191919] dark:text-[#FAF8F2] hover:border-[#E6E2DA] dark:hover:border-[#4A3F26] hover:bg-[#FFFFFF] dark:hover:bg-[#1A1813] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B4C] dark:focus-visible:ring-[#F5C451]"
          >
            <Search className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B4C] dark:focus-visible:ring-[#F5C451]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-4.5 w-4.5 text-[#D5B16D]" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-4.5 w-4.5 text-[#B58B4C]" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] text-[#191919] dark:text-[#FAF8F2] lg:hidden transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="border-t border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-4 py-5 lg:hidden max-h-[80vh] overflow-y-auto shadow-lg"
          >
            <div className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <div key={item.to} className="space-y-2">
                  <Link
                    to={item.to}
                    className="block py-1 text-base font-semibold text-[#191919] dark:text-[#FAF8F2] hover:text-[#B58B4C] dark:hover:text-[#F5C451]"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="grid grid-cols-2 gap-2 pl-2">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="rounded-lg border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-3 py-2 text-xs font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
