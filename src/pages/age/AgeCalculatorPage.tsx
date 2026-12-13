import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  formatIndianDate,
  formatLongDate,
  getTodayInTimezone,
  parseCivilDate,
  toIsoDate,
} from '../../lib/calculations/civilDate';
import {
  ExactAgeResult,
  LeapBirthdayConvention,
  calculateExactAge,
} from '../../lib/calculations/age';
import { CalculatorLayout, FaqItem } from '../../components/calculator/CalculatorLayout';
import { DateInput } from '../../components/calculator/DateInput';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { ResultReveal } from '../../components/ui/MotionPrimitives';
import { ErrorState } from '../../components/ui/StateBlocks';

const TIMEZONES = [
  { value: 'Asia/Kolkata', label: 'India Standard Time (Asia/Kolkata, UTC+5:30)' },
  { value: 'UTC', label: 'Coordinated Universal Time (UTC)' },
  { value: 'Asia/Dubai', label: 'Gulf Standard Time (Asia/Dubai, UTC+4)' },
  { value: 'Asia/Singapore', label: 'Singapore Time (Asia/Singapore, UTC+8)' },
  { value: 'Europe/London', label: 'United Kingdom (Europe/London)' },
  { value: 'America/New_York', label: 'US Eastern (America/New_York)' },
];

const AGE_FAQS: FaqItem[] = [
  {
    question: 'How are February 29 leap-day birthdays handled in non-leap years?',
    answer:
      'When your birth date is 29 February, AgeVersal lets you explicitly choose whether your non-leap-year birthday countdown targets 28 February or 1 March, rather than silently guessing.',
  },
  {
    question: 'Why are hours and seconds marked as estimated when birth time is left blank?',
    answer:
      'Without an exact time of birth, elapsed hours, minutes, and seconds can differ by up to 24 hours. AgeVersal clearly labels day-only extrapolations as estimates and switches to exact time math only when you supply a birth time.',
  },
  {
    question: 'Which date format does AgeVersal use?',
    answer:
      'Results are presented in DD/MM/YYYY format alongside full written dates, defaulting to India Standard Time (Asia/Kolkata).',
  },
];

interface PageCommonProps {
  isFavourite: boolean;
  onToggleFavourite: () => void;
  onVisit: (id: string) => void;
}

export function AgeCalculatorPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [dobIso, setDobIso] = useState('2001-08-15');
  const [birthTime, setBirthTime] = useState('');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [leapConvention, setLeapConvention] = useState<LeapBirthdayConvention>('feb-28');
  const [submitted, setSubmitted] = useState<{
    dobIso: string;
    birthTime: string;
    timezone: string;
    leapConvention: LeapBirthdayConvention;
  }>({
    dobIso: '2001-08-15',
    birthTime: '',
    timezone: 'Asia/Kolkata',
    leapConvention: 'feb-28',
  });
  const [error, setError] = useState<string | null>(null);

  const todayInTz = useMemo(() => getTodayInTimezone(submitted.timezone), [submitted.timezone]);

  const result: ExactAgeResult | null = useMemo(() => {
    const parsedDob = parseCivilDate(submitted.dobIso);
    if (!parsedDob) return null;
    try {
      return calculateExactAge(parsedDob, todayInTz, {
        leapBirthdayConvention: submitted.leapConvention,
        birthTime: submitted.birthTime || undefined,
      });
    } catch {
      return null;
    }
  }, [submitted, todayInTz]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseCivilDate(dobIso);
    if (!parsed) {
      setError('Please enter a valid calendar date of birth (DD/MM/YYYY).');
      return;
    }
    const today = getTodayInTimezone(timezone);
    try {
      calculateExactAge(parsed, today, {
        leapBirthdayConvention: leapConvention,
        birthTime: birthTime || undefined,
      });
      setError(null);
      setSubmitted({ dobIso, birthTime, timezone, leapConvention });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to calculate age for this date.');
    }
  };

  const handleReset = () => {
    const def = '2001-08-15';
    setDobIso(def);
    setBirthTime('');
    setTimezone('Asia/Kolkata');
    setLeapConvention('feb-28');
    setError(null);
    setSubmitted({
      dobIso: def,
      birthTime: '',
      timezone: 'Asia/Kolkata',
      leapConvention: 'feb-28',
    });
  };

  const parsedDraft = parseCivilDate(dobIso);
  const showLeapOption = parsedDraft?.month === 2 && parsedDraft?.day === 29;

  const copySummary = result
    ? `AgeVersal Exact Age (${formatIndianDate(result.dob)} as of ${formatIndianDate(result.targetDate)}):\n` +
      `${result.years} Years, ${result.months} Months, ${result.days} Days\n` +
      `Total Elapsed Days: ${result.totalElapsedDays.toLocaleString('en-IN')}\n` +
      `Born on: ${result.birthWeekday}\n` +
      `Next Birthday: ${formatLongDate(result.nextBirthday)} (${result.daysUntilNextBirthday} days remaining)`
    : undefined;

  return (
    <CalculatorLayout
      toolId="age-calculator"
      title="Age Calculator"
      subtitle="Calculate your exact chronological age in years, months, and days with leap-year precision and upcoming personal milestones."
      seoTitle="Age Calculator — Exact Years, Months, Days & Milestones | AgeVersal"
      seoDescription="Calculate your exact age in years, months, days, weeks, and total days lived. Handles leap years, Feb 29 birthdays, and DD/MM/YYYY precision."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Age & Birthday', path: '/age-and-birthday/' },
        { name: 'Age Calculator', path: '/age-calculator/' },
      ]}
      copyText={copySummary}
      faqs={AGE_FAQS}
      methodologyNote="Uses true Gregorian calendar month lengths and integer Julian Day Numbers rather than 30-day or 365-day approximations. Today's reference date is resolved in the selected timezone."
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs"
        >
          <DateInput
            label="Date of Birth"
            value={dobIso}
            onChange={(val) => {
              setDobIso(val);
              if (error) setError(null);
            }}
            max={toIsoDate(getTodayInTimezone(timezone))}
            helperText="Displayed in DD/MM/YYYY format"
            required
          />

          <div className="space-y-1.5">
            <label
              htmlFor="age-birth-time"
              className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]"
            >
              Time of Birth{' '}
              <span className="text-xs font-normal text-[#736F67] dark:text-[#9E9889]">(Optional)</span>
            </label>
            <input
              id="age-birth-time"
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2.5 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none focus:ring-2 focus:ring-[#B58B4C]/40 dark:focus:ring-[#F5C451]/40"
            />
            <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
              Leave empty for date-only precision; add birth time for exact hours &amp; seconds.
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="age-timezone"
              className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]"
            >
              Timezone
            </label>
            <select
              id="age-timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none focus:ring-2 focus:ring-[#B58B4C]/40 dark:focus:ring-[#F5C451]/40"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>

          {showLeapOption ? (
            <div
              role="group"
              aria-labelledby="feb29-convention-label"
              className="rounded-xl border border-[#B58B4C]/40 dark:border-[#F5C451]/45 bg-[#F8F7F3] dark:bg-[#0A0A0D] p-4 space-y-2.5"
            >
              <p
                id="feb29-convention-label"
                className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]"
              >
                February 29 Non-Leap-Year Convention
              </p>
              <p className="text-xs text-[#5A5751] dark:text-[#D4CFC2]">
                Choose which date counts as your birthday in non-leap years:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(['feb-28', 'mar-1'] as const).map((conv) => (
                  <button
                    key={conv}
                    type="button"
                    onClick={() => {
                      setLeapConvention(conv);
                      setSubmitted((prev) => ({ ...prev, leapConvention: conv }));
                    }}
                    className={`min-h-[40px] rounded-xl border text-xs font-semibold transition-all active:scale-95 ${
                      leapConvention === conv
                        ? 'border-[#101521] bg-[#101521] text-[#F5F5F5] dark:border-[#F5C451] dark:bg-[#F5C451] dark:text-[#09090B]'
                        : 'border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] text-[#191919] dark:text-[#FAF8F2]'
                    }`}
                  >
                    {conv === 'feb-28' ? '28 February' : '1 March'}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {error ? <ErrorState message={error} /> : null}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="gold-glow-hover flex-1 min-h-[46px] rounded-xl bg-[#101521] dark:bg-[#F5C451] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] dark:text-[#09090B] hover:bg-[#1B2433] dark:hover:bg-[#FFD86B] active:scale-[0.98]"
            >
              Calculate Age
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset age calculator"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-4 py-2.5 text-sm font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-95"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        {/* Results Dashboard */}
        <div className="lg:col-span-7 space-y-5">
          {result ? (
            <ResultReveal
              resultKey={`${submitted.dobIso}-${submitted.leapConvention}-${submitted.birthTime}-${submitted.timezone}`}
              className="space-y-5"
            >
              {/* Primary Age Display */}
              <div className="rounded-2xl border border-[#344154] dark:border-[#4A3D1E] bg-[#101521] dark:bg-[#121215] p-6 sm:p-8 text-[#F5F5F5] shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-wider text-[#D5B16D] dark:text-[#F5C451]">
                    Your Current Age
                  </p>
                  <p className="font-mono text-xs tabular-nums text-[#C6CBD6] dark:text-[#D4CFC2]">
                    As of {formatIndianDate(result.targetDate)} ({submitted.timezone})
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-4 border-b border-white/10 pb-6">
                  <div>
                    <AnimatedCounter
                      value={result.years}
                      className="font-mono text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl"
                    />
                    <p className="mt-1 text-sm text-[#C6CBD6] dark:text-[#D4CFC2]">Years</p>
                  </div>
                  <div>
                    <AnimatedCounter
                      value={result.months}
                      className="font-mono text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl"
                    />
                    <p className="mt-1 text-sm text-[#C6CBD6] dark:text-[#D4CFC2]">Months</p>
                  </div>
                  <div>
                    <AnimatedCounter
                      value={result.days}
                      className="font-mono text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl"
                    />
                    <p className="mt-1 text-sm text-[#C6CBD6] dark:text-[#D4CFC2]">Days</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#D5DBE8]">
                  <span>
                    Born on <strong className="text-[#F5F5F5]">{result.birthWeekday}</strong>,{' '}
                    {formatLongDate(result.dob)}
                  </span>
                  {result.isBirthdayToday ? (
                    <span className="font-semibold text-[#D5B16D] dark:text-[#F5C451]">Happy Birthday!</span>
                  ) : (
                    <span className="font-mono text-xs tabular-nums font-medium text-[#D5B16D] dark:text-[#F5C451]">
                      Turning {result.turningAge} in {result.daysUntilNextBirthday} days
                    </span>
                  )}
                </div>
              </div>

              {/* Exact Statistics Grid */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Elapsed Days</p>
                  <p className="mt-1.5 font-mono text-2xl font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={result.totalElapsedDays} />
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Completed Weeks</p>
                  <p className="mt-1.5 font-mono text-2xl font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={result.totalCompletedWeeks} />
                  </p>
                  <p className="mt-0.5 text-xs text-[#736F67] dark:text-[#9E9889]">
                    + {result.remainingDaysAfterWeeks} remaining days
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Completed Months</p>
                  <p className="mt-1.5 font-mono text-2xl font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={result.totalCompletedMonths} />
                  </p>
                  <p className="mt-0.5 text-xs text-[#736F67] dark:text-[#9E9889]">
                    + {result.days} days
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Next Birthday</p>
                  <p className="mt-1.5 text-base font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    {formatLongDate(result.nextBirthday)}
                  </p>
                  <p className="mt-0.5 text-xs text-[#736F67] dark:text-[#9E9889]">
                    {result.nextBirthdayWeekday} · {result.daysUntilNextBirthday} days left
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Born On</p>
                  <p className="mt-1.5 text-base font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    {result.birthWeekday}
                  </p>
                  <p className="mt-0.5 text-xs text-[#736F67] dark:text-[#9E9889]">
                    {result.isLeapYearBirth
                      ? `${result.dob.year} was a leap year`
                      : `${result.dob.year} was a common year`}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Upcoming Milestone</p>
                  <p className="mt-1.5 text-base font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    {result.nextMilestone.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#736F67] dark:text-[#9E9889]">
                    {formatIndianDate(result.nextMilestone.date)} · in{' '}
                    {result.nextMilestone.daysRemaining.toLocaleString('en-IN')} days
                  </p>
                </div>
              </div>

              {/* Time-based breakdown */}
              <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#191919] dark:text-[#FAF8F2]">
                    Hours, Minutes &amp; Seconds Lived
                  </h2>
                  <span className="text-xs font-medium text-[#B58B4C] dark:text-[#F5C451]">
                    {result.exactTimeStats.isEstimated
                      ? 'Estimated (no birth time supplied)'
                      : `Calculated from ${submitted.birthTime} birth time`}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 text-left">
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
                      {result.exactTimeStats.isEstimated ? 'Approx. Hours' : 'Total Hours'}
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {result.exactTimeStats.isEstimated ? '~' : ''}
                      {result.exactTimeStats.totalHours.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
                      {result.exactTimeStats.isEstimated ? 'Approx. Minutes' : 'Total Minutes'}
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {result.exactTimeStats.isEstimated ? '~' : ''}
                      {result.exactTimeStats.totalMinutes.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
                      {result.exactTimeStats.isEstimated ? 'Approx. Seconds' : 'Total Seconds'}
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {result.exactTimeStats.isEstimated ? '~' : ''}
                      {result.exactTimeStats.totalSeconds.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            </ResultReveal>
          ) : null}
        </div>
      </div>
    </CalculatorLayout>
  );
}
