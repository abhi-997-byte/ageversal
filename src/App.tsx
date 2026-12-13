import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { useTheme } from './hooks/useTheme';
import { useUserPrefs } from './hooks/useUserPrefs';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CreatorCredit } from './components/layout/CreatorCredit';
import { SearchModal } from './components/navigation/SearchModal';
import { OpeningLoader } from './components/ui/OpeningLoader';
import { PageTransition } from './components/ui/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { AgeCalculatorPage } from './pages/age/AgeCalculatorPage';
import {
  AgeDifferencePage,
  AgeOnDatePage,
  BirthdayCountdownPage,
  DayOfBirthPage,
  LifeStatisticsPage,
  PetAgeCalculatorPage,
} from './pages/age/AgeSuitePages';
import {
  AddSubtractDatePage,
  BusinessDaysPage,
  DateDifferencePage,
  DaysUntilPage,
  LeapYearPage,
  TimeDurationPage,
  WeekdayFinderPage,
} from './pages/date/DateToolsPages';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from './pages/info/InfoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage({ onOpenSearch }: { onOpenSearch: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2]">
        We couldn&apos;t find that calculator.
      </h1>
      <p className="mt-3 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
        Search our age, birthday, date, and milestone tools or return to the AgeVersal homepage.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-[#101521] dark:bg-[#F5C451] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] dark:text-[#09090B] hover:opacity-95 transition-all active:scale-95"
        >
          Return Home
        </Link>
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-5 py-2.5 text-sm font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-colors"
        >
          Search Tools
        </button>
      </div>
    </div>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { recentToolIds, favouriteToolIds, recordToolVisit, toggleFavourite, clearAllLocalData } =
    useUserPrefs();
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toolProps = (id: string) => ({
    isFavourite: favouriteToolIds.includes(id),
    onToggleFavourite: () => toggleFavourite(id),
    onVisit: recordToolVisit,
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F3] text-[#191919] dark:bg-transparent dark:text-[#FAF8F2] transition-colors duration-200">
      <OpeningLoader />
      <ScrollToTop />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <PageTransition routeKey={location.pathname}>
          <Routes>
            {/* Homepage */}
            <Route
              path="/"
              element={
                <HomePage recentToolIds={recentToolIds} favouriteToolIds={favouriteToolIds} />
              }
            />

            {/* Category Landing Pages */}
            <Route path="/age-and-birthday/*" element={<CategoryPage categoryId="age-birthday" />} />
            <Route path="/date-calculators/" element={<CategoryPage categoryId="date-time" />} />
            <Route path="/date-calculators" element={<CategoryPage categoryId="date-time" />} />
            <Route path="/life-milestones/*" element={<CategoryPage categoryId="life-milestones" />} />
            <Route path="/all-tools/*" element={<CategoryPage categoryId="all" />} />
            <Route path="/calculators/*" element={<CategoryPage categoryId="all" />} />

            {/* Age & Birthday Tools */}
            <Route path="/age-calculator/*" element={<AgeCalculatorPage {...toolProps('age-calculator')} />} />
            <Route path="/birthday-countdown/*" element={<BirthdayCountdownPage {...toolProps('birthday-countdown')} />} />
            <Route path="/age-difference/*" element={<AgeDifferencePage {...toolProps('age-difference')} />} />
            <Route path="/age-on-date/*" element={<AgeOnDatePage {...toolProps('age-on-date')} />} />
            <Route path="/pet-age-calculator/*" element={<PetAgeCalculatorPage {...toolProps('pet-age-calculator')} />} />

            {/* Life Statistics & Milestones Tools */}
            <Route path="/life-statistics/*" element={<LifeStatisticsPage {...toolProps('life-statistics')} />} />
            <Route path="/day-of-birth/*" element={<DayOfBirthPage {...toolProps('day-of-birth')} />} />

            {/* Date & Time Tools */}
            <Route path="/date-calculators/date-difference/*" element={<DateDifferencePage mode="difference" {...toolProps('date-difference')} />} />
            <Route path="/date-calculators/days-between/*" element={<DateDifferencePage mode="days" {...toolProps('days-between')} />} />
            <Route path="/date-calculators/weeks-between/*" element={<DateDifferencePage mode="weeks" {...toolProps('weeks-between')} />} />
            <Route path="/date-calculators/add-days/*" element={<AddSubtractDatePage defaultOp="add" {...toolProps('add-days')} />} />
            <Route path="/date-calculators/subtract-days/*" element={<AddSubtractDatePage defaultOp="subtract" {...toolProps('subtract-days')} />} />
            <Route path="/date-calculators/leap-year/*" element={<LeapYearPage {...toolProps('leap-year')} />} />
            <Route path="/date-calculators/time-duration/*" element={<TimeDurationPage {...toolProps('time-duration')} />} />
            <Route path="/date-calculators/days-until/*" element={<DaysUntilPage {...toolProps('days-until')} />} />
            <Route path="/date-calculators/business-days/*" element={<BusinessDaysPage {...toolProps('business-days')} />} />
            <Route path="/date-calculators/weekday-finder/*" element={<WeekdayFinderPage {...toolProps('weekday-finder')} />} />

            {/* Information & Legal Pages */}
            <Route path="/about/*" element={<AboutPage />} />
            <Route path="/contact/*" element={<ContactPage />} />
            <Route path="/privacy-policy/*" element={<PrivacyPolicyPage onClearLocalData={clearAllLocalData} />} />
            <Route path="/terms-of-use/*" element={<TermsOfUsePage />} />

            {/* Catch-all 404 */}
            <Route path="*" element={<NotFoundPage onOpenSearch={() => setSearchOpen(true)} />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer onClearLocalData={clearAllLocalData} />
      <CreatorCredit />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
