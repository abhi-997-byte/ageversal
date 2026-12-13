import { useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '../../components/calculator/CalculatorLayout';
import { usePageSeo } from '../../hooks/usePageSeo';
import { ErrorState } from '../../components/ui/StateBlocks';

function LegalShell({
  title,
  subtitle,
  path,
  children,
}: {
  title: string;
  subtitle: string;
  path: string;
  children: React.ReactNode;
}) {
  usePageSeo({
    title: `${title} — AgeVersal`,
    description: subtitle,
    canonicalPath: path,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: title, path },
    ],
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: title, path },
        ]}
      />
      <header className="border-b border-[#E6E2DA] dark:border-[#2E281C] pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-base text-[#5A5751] dark:text-[#D4CFC2]">{subtitle}</p>
      </header>
      <div className="mt-8 space-y-6 text-sm leading-7 text-[#5A5751] dark:text-[#D4CFC2]">
        {children}
      </div>
    </article>
  );
}

export function AboutPage() {
  return (
    <LegalShell
      title="About AgeVersal"
      subtitle="Your Age. Your Time. Your Story. Precision chronological calculators, birthday tools, and life milestone explorers."
      path="/about/"
    >
      <p>
        AgeVersal was built around a clear standard: personal date and age utilities should be mathematically exact, completely private, and a pleasure to use. Rather than relying on rough 30-day months or cluttered layouts, AgeVersal computes every date and age calculation using integer Julian Day Numbers and true Gregorian calendar arithmetic.
      </p>
      <h2 className="text-lg font-semibold text-[#191919] dark:text-[#FAF8F2]">
        Exact Calendar Logic, Clear Conventions
      </h2>
      <p>
        Dates display cleanly in DD/MM/YYYY format alongside full written dates and India Standard Time (Asia/Kolkata) defaults. Leap-day birthdays (29 February) include explicit non-leap-year choices (28 February or 1 March), and day-only hour counts are transparently labelled as estimates whenever a birth time is not supplied.
      </p>
      <h2 className="text-lg font-semibold text-[#191919] dark:text-[#FAF8F2]">
        Private by Design
      </h2>
      <p>
        Every tool runs locally in your browser without requiring an account or transmitting your personal dates to external servers.
      </p>
    </LegalShell>
  );
}

export function PrivacyPolicyPage({ onClearLocalData }: { onClearLocalData: () => void }) {
  const [cleared, setCleared] = useState(false);

  const handleClear = () => {
    onClearLocalData();
    setCleared(true);
  };

  return (
    <LegalShell
      title="Privacy Policy"
      subtitle="How AgeVersal handles calculator inputs and browser local storage."
      path="/privacy-policy/"
    >
      <h2 className="text-lg font-semibold text-[#191919] dark:text-[#FAF8F2]">
        1. 100% Local Browser Calculations
      </h2>
      <p>
        Every calculator on AgeVersal—including Age Calculator, Birthday Countdown, Age Difference, Date Utilities, and Life Statistics—executes completely inside your browser. Your birth dates and calendar selections are never transmitted to any server.
      </p>

      <h2 className="text-lg font-semibold text-[#191919] dark:text-[#FAF8F2]">
        2. Local Storage Preferences
      </h2>
      <p>
        We use browser local storage solely to remember your theme choice (Light or Dark mode), your saved favourite tools, and your recently explored tools. No login account is required.
      </p>

      <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-5 space-y-3">
        <h3 className="text-sm font-semibold text-[#191919] dark:text-[#FAF8F2]">
          Manage Locally Saved Data
        </h3>
        <p className="text-xs text-[#5A5751] dark:text-[#D4CFC2]">
          Clear your saved favourites, recently visited tool history, and theme preference stored in this browser.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#101521] dark:bg-[#F5C451] px-4 py-2 text-xs font-semibold text-[#F5F5F5] dark:text-[#09090B] hover:opacity-90 transition-opacity"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear All Locally Saved Information</span>
          </button>
          {cleared ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Local preferences cleared.
            </span>
          ) : null}
        </div>
      </div>
    </LegalShell>
  );
}

export function TermsOfUsePage() {
  return (
    <LegalShell
      title="Terms of Use"
      subtitle="Guidelines governing the use of AgeVersal calculators and date utilities."
      path="/terms-of-use/"
    >
      <p>
        AgeVersal provides chronological calculators, date utilities, and life milestone tools for personal informational use.
      </p>
      <h2 className="text-lg font-semibold text-[#191919] dark:text-[#FAF8F2]">
        Verification of Official Cutoff Dates
      </h2>
      <p>
        While AgeVersal’s calendar engines are thoroughly unit-tested, you should always verify official cutoff dates (such as government exam eligibility, legal contracts, or notice-period agreements) against the issuing organization’s primary documentation.
      </p>
      <h2 className="text-lg font-semibold text-[#191919] dark:text-[#FAF8F2]">
        Illustrative Biological &amp; Pet Estimates
      </h2>
      <p>
        Population-average biological statistics (such as average heartbeats or breaths) and pet-to-human age conversions are illustrative estimates rather than clinical or veterinary measurements.
      </p>
    </LegalShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Calculator Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share a brief message (at least 10 characters).');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <LegalShell
      title="Contact AgeVersal"
      subtitle="Suggest a new age or date calculator, report a calendar edge case, or share feedback."
      path="/contact/"
    >
      {submitted ? (
        <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <span>Message Received</span>
          </div>
          <p className="text-sm text-[#5A5751] dark:text-[#D4CFC2]">
            Thank you, {name}. Your note regarding <strong className="text-[#191919] dark:text-[#FAF8F2]">{topic}</strong> has been validated locally.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451] hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
              Your Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
              Email Address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
          </div>

          <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
            Topic
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
            >
              <option>Calculator Feedback</option>
              <option>Report a Calendar Edge Case</option>
              <option>Suggest a New Time or Milestone Tool</option>
              <option>General Inquiry</option>
            </select>
          </label>

          <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
            Message
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] p-3.5 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
            />
          </label>

          {error ? <ErrorState message={error} /> : null}

          <button
            type="submit"
            className="min-h-[46px] rounded-xl bg-[#101521] dark:bg-[#F5C451] px-6 py-2.5 text-sm font-semibold text-[#F5F5F5] dark:text-[#09090B] hover:bg-[#1B2433] dark:hover:bg-[#FFD86B] transition-all active:scale-[0.98]"
          >
            Submit Inquiry
          </button>
        </form>
      )}
    </LegalShell>
  );
}
