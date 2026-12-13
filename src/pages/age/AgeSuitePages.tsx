import { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  compareCivilDates,
  formatIndianDate,
  formatLongDate,
  getTodayInTimezone,
  getWeekdayName,
  parseCivilDate,
  toIsoDate,
} from '../../lib/calculations/civilDate';
import {
  DogSize,
  LeapBirthdayConvention,
  PetSpecies,
  calculateAgeDifference,
  calculateExactAge,
  calculateLifeStatistics,
  calculatePetAge,
  getDayOfBirthInfo,
  getNextBirthday,
} from '../../lib/calculations/age';
import { CalculatorLayout } from '../../components/calculator/CalculatorLayout';
import { DateInput } from '../../components/calculator/DateInput';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { ResultReveal } from '../../components/ui/MotionPrimitives';
import { DisclaimerNote, ErrorState } from '../../components/ui/StateBlocks';

interface PageCommonProps {
  isFavourite: boolean;
  onToggleFavourite: () => void;
  onVisit: (id: string) => void;
}

// ---------------------------------------------------------------------------
// 1. BIRTHDAY COUNTDOWN
// ---------------------------------------------------------------------------
export function BirthdayCountdownPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [dobIso, setDobIso] = useState('1998-09-24');
  const [leapConvention, setLeapConvention] = useState<LeapBirthdayConvention>('feb-28');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parsedDob = parseCivilDate(dobIso);
  const today = getTodayInTimezone('Asia/Kolkata', now);

  const computed = useMemo(() => {
    if (!parsedDob) return { error: 'Please select a valid date of birth.' };
    if (compareCivilDates(parsedDob, today) > 0) {
      return { error: 'Date of birth cannot be in the future.' };
    }
    const next = getNextBirthday(parsedDob, today, leapConvention);
    const targetUtcMs = Date.UTC(
      next.nextBirthday.year,
      next.nextBirthday.month - 1,
      next.nextBirthday.day,
      0,
      0,
      0
    );
    const istOffsetMs = 5.5 * 3600 * 1000;
    const targetIstMidnightInUtc = targetUtcMs - istOffsetMs;
    const diffMs = Math.max(0, targetIstMidnightInUtc - now.getTime());

    const totalSecs = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const minutes = Math.floor((totalSecs % 3600) / 60);
    const seconds = totalSecs % 60;

    return {
      data: {
        ...next,
        weekday: getWeekdayName(next.nextBirthday),
        countdown: { days, hours, minutes, seconds },
      },
    };
  }, [parsedDob, today, leapConvention, now]);

  const copySummary = computed.data
    ? `Next Birthday Countdown (AgeVersal): ${formatLongDate(computed.data.nextBirthday)} (${computed.data.weekday}) — ${computed.data.daysRemaining} days remaining (turning ${computed.data.turningAge}).`
    : undefined;

  return (
    <CalculatorLayout
      toolId="birthday-countdown"
      title="Birthday Countdown"
      subtitle="Watch a live countdown in days, hours, minutes, and seconds to your next birthday in India Standard Time."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Age & Birthday', path: '/age-and-birthday/' },
        { name: 'Birthday Countdown', path: '/birthday-countdown/' },
      ]}
      copyText={copySummary}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <DateInput
            label="Your Date of Birth"
            value={dobIso}
            onChange={setDobIso}
            max={toIsoDate(today)}
            required
          />
          {parsedDob?.month === 2 && parsedDob?.day === 29 ? (
            <div className="space-y-2 rounded-xl border border-[#B58B4C]/40 dark:border-[#F5C451]/45 bg-[#F8F7F3] dark:bg-[#0A0A0D] p-4">
              <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                Non-Leap-Year Celebration Date
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(['feb-28', 'mar-1'] as const).map((conv) => (
                  <button
                    key={conv}
                    type="button"
                    onClick={() => setLeapConvention(conv)}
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

          <button
            type="button"
            onClick={() => setDobIso('1998-09-24')}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-4 py-2 text-xs font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="lg:col-span-7">
          {computed.error ? <ErrorState message={computed.error} /> : null}
          {computed.data ? (
            <div className="rounded-2xl border border-[#344154] dark:border-[#4A3D1E] bg-[#101521] dark:bg-[#121215] p-6 sm:p-8 text-[#F5F5F5]">
              <p className="text-xs font-semibold text-[#D5B16D] dark:text-[#F5C451]">
                {computed.data.isBirthdayToday
                  ? 'Today Is Your Birthday!'
                  : `Countdown to Turning ${computed.data.turningAge}`}
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                {formatLongDate(computed.data.nextBirthday)}
              </h2>
              <p className="mt-1 text-sm text-[#C6CBD6] dark:text-[#D4CFC2]">
                Falls on a <strong className="text-[#F5F5F5]">{computed.data.weekday}</strong> ·{' '}
                {formatIndianDate(computed.data.nextBirthday)}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Days', value: computed.data.countdown.days },
                  { label: 'Hours', value: computed.data.countdown.hours },
                  { label: 'Minutes', value: computed.data.countdown.minutes },
                  { label: 'Seconds', value: computed.data.countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-[#344154] dark:border-[#2E281C] bg-[#1B2433]/80 dark:bg-[#0A0A0D]/85 px-4 py-4 text-center"
                  >
                    <p className="font-mono text-3xl font-bold tabular-nums text-[#F5F5F5] sm:text-4xl">
                      {String(unit.value).padStart(2, '0')}
                    </p>
                    <p className="mt-1 text-xs text-[#D5B16D] dark:text-[#F5C451]">{unit.label}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs text-[#94A0B4] dark:text-[#9E9889]">
                Live IST countdown targeting midnight (00:00 IST) on your next birthday. Click “Copy Result” above to share.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 2. AGE DIFFERENCE CALCULATOR
// ---------------------------------------------------------------------------
export function AgeDifferencePage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const today = useMemo(() => getTodayInTimezone('Asia/Kolkata'), []);
  const [nameA, setNameA] = useState('Person A');
  const [dobA, setDobA] = useState('1994-04-12');
  const [nameB, setNameB] = useState('Person B');
  const [dobB, setDobB] = useState('1997-11-28');

  const computed = useMemo(() => {
    const a = parseCivilDate(dobA);
    const b = parseCivilDate(dobB);
    if (!a || !b) return { error: 'Please select two valid birth dates.' };
    try {
      return { data: calculateAgeDifference(a, b, today) };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid birth dates.' };
    }
  }, [dobA, dobB, today]);

  const copySummary = computed.data
    ? `Age Difference (${nameA} vs ${nameB}): ${computed.data.years} years, ${computed.data.months} months, ${computed.data.days} days (${computed.data.totalDaysDifference.toLocaleString('en-IN')} total days).`
    : undefined;

  return (
    <CalculatorLayout
      toolId="age-difference"
      title="Age Difference Calculator"
      subtitle="Compare two birth dates to see who is older and the exact calendar gap in years, months, days, and total days."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Age & Birthday', path: '/age-and-birthday/' },
        { name: 'Age Difference', path: '/age-difference/' },
      ]}
      copyText={copySummary}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <div className="space-y-3">
            <label className="block text-xs font-medium text-[#736F67] dark:text-[#9E9889]">
              Person A Label (Optional)
              <input
                type="text"
                value={nameA}
                onChange={(e) => setNameA(e.target.value)}
                className="mt-1 w-full min-h-[42px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
            <DateInput
              label={`${nameA || 'Person A'} Date of Birth`}
              value={dobA}
              onChange={setDobA}
              max={toIsoDate(today)}
              required
            />
          </div>

          <div className="border-t border-[#E6E2DA] dark:border-[#2E281C] pt-4 space-y-3">
            <label className="block text-xs font-medium text-[#736F67] dark:text-[#9E9889]">
              Person B Label (Optional)
              <input
                type="text"
                value={nameB}
                onChange={(e) => setNameB(e.target.value)}
                className="mt-1 w-full min-h-[42px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
            <DateInput
              label={`${nameB || 'Person B'} Date of Birth`}
              value={dobB}
              onChange={setDobB}
              max={toIsoDate(today)}
              required
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setNameA('Person A');
              setDobA('1994-04-12');
              setNameB('Person B');
              setDobB('1997-11-28');
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-4 py-2 text-xs font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {computed.error ? <ErrorState message={computed.error} /> : null}
          {computed.data ? (
            <ResultReveal resultKey={`${dobA}-${dobB}`} className="space-y-4">
              <div className="rounded-2xl border border-[#344154] dark:border-[#4A3D1E] bg-[#101521] dark:bg-[#121215] p-6 sm:p-8 text-[#F5F5F5]">
                <p className="text-xs font-semibold text-[#D5B16D] dark:text-[#F5C451]">
                  {computed.data.olderPerson === 'same'
                    ? 'Born on the Exact Same Day'
                    : `${computed.data.olderPerson === 'A' ? nameA || 'Person A' : nameB || 'Person B'} is older`}
                </p>
                <p className="mt-3 font-mono text-3xl font-bold tabular-nums sm:text-4xl">
                  {computed.data.years}y {computed.data.months}m {computed.data.days}d
                </p>
                <p className="mt-2 text-sm text-[#C6CBD6] dark:text-[#D4CFC2]">
                  Exact gap:{' '}
                  <strong className="font-mono text-[#F5F5F5]">
                    {computed.data.totalDaysDifference.toLocaleString('en-IN')}
                  </strong>{' '}
                  days ({computed.data.totalWeeksDifference.toLocaleString('en-IN')} weeks and{' '}
                  {computed.data.remainingDaysAfterWeeks} days)
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: nameA || 'Person A', info: computed.data.personA },
                  { label: nameB || 'Person B', info: computed.data.personB },
                ].map((person) => (
                  <div
                    key={person.label}
                    className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-5"
                  >
                    <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                      {person.label}
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {person.info.age.years} Years, {person.info.age.months} Months,{' '}
                      {person.info.age.days} Days
                    </p>
                    <p className="mt-1.5 text-xs text-[#5A5751] dark:text-[#D4CFC2]">
                      Born {formatIndianDate(person.info.dob)} ({person.info.age.birthWeekday})
                    </p>
                  </div>
                ))}
              </div>
            </ResultReveal>
          ) : null}
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 3. AGE ON ANY DATE
// ---------------------------------------------------------------------------
export function AgeOnDatePage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [dobIso, setDobIso] = useState('2000-01-26');
  const [targetIso, setTargetIso] = useState('2030-08-15');

  const computed = useMemo(() => {
    const dob = parseCivilDate(dobIso);
    const target = parseCivilDate(targetIso);
    if (!dob || !target) return { error: 'Enter valid birth and target dates.' };
    try {
      return { data: calculateExactAge(dob, target) };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Target date must be on or after birth date.',
      };
    }
  }, [dobIso, targetIso]);

  const copySummary = computed.data
    ? `Age on ${formatIndianDate(computed.data.targetDate)} (DOB ${formatIndianDate(computed.data.dob)}): ${computed.data.years} years, ${computed.data.months} months, ${computed.data.days} days (${computed.data.totalElapsedDays.toLocaleString('en-IN')} days).`
    : undefined;

  return (
    <CalculatorLayout
      toolId="age-on-date"
      title="Age on Any Date"
      subtitle="Calculate exact chronological age on any past date or future cutoff date—ideal for competitive exam eligibility and milestone planning."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Age & Birthday', path: '/age-and-birthday/' },
        { name: 'Age on Any Date', path: '/age-on-date/' },
      ]}
      copyText={copySummary}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <DateInput label="Date of Birth" value={dobIso} onChange={setDobIso} required />
          <DateInput
            label="Target Date (Past or Future)"
            value={targetIso}
            onChange={setTargetIso}
            required
          />
          <button
            type="button"
            onClick={() => {
              setDobIso('2000-01-26');
              setTargetIso('2030-08-15');
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-4 py-2 text-xs font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="lg:col-span-7">
          {computed.error ? <ErrorState message={computed.error} /> : null}
          {computed.data ? (
            <ResultReveal resultKey={`${dobIso}-${targetIso}`}>
              <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 space-y-6 shadow-xs">
                <div>
                  <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                    Age on {formatLongDate(computed.data.targetDate)}
                  </p>
                  <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#191919] dark:text-[#FAF8F2] sm:text-4xl">
                    {computed.data.years} Years, {computed.data.months} Months, {computed.data.days}{' '}
                    Days
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-5">
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Days</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      <AnimatedCounter value={computed.data.totalElapsedDays} />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Completed Months</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      <AnimatedCounter value={computed.data.totalCompletedMonths} />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Completed Weeks</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      <AnimatedCounter value={computed.data.totalCompletedWeeks} />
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

// ---------------------------------------------------------------------------
// 4. LIFE STATISTICS & MILESTONES
// ---------------------------------------------------------------------------
export function LifeStatisticsPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const today = useMemo(() => getTodayInTimezone('Asia/Kolkata'), []);
  const [dobIso, setDobIso] = useState('1996-05-18');

  const stats = useMemo(() => {
    const dob = parseCivilDate(dobIso);
    if (!dob) return { error: 'Please enter a valid date of birth.' };
    try {
      return { data: calculateLifeStatistics(dob, today) };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Date of birth cannot be in the future.',
      };
    }
  }, [dobIso, today]);

  const copySummary = stats.data
    ? `AgeVersal Life Statistics (${formatIndianDate(stats.data.exactAge.dob)}): ${stats.data.exactAge.totalElapsedDays.toLocaleString('en-IN')} days lived, ${stats.data.exactAge.totalCompletedWeeks.toLocaleString('en-IN')} weeks lived.`
    : undefined;

  return (
    <CalculatorLayout
      toolId="life-statistics"
      title="Life Statistics & Milestones"
      subtitle="See exact elapsed days, completed weeks, 10,000-day and 1,000-week milestones, and clearly labelled biological averages."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Life & Milestones', path: '/life-milestones/' },
        { name: 'Life Statistics & Milestones', path: '/life-statistics/' },
      ]}
      copyText={copySummary}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="space-y-6">
        <div className="max-w-md rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-5 shadow-xs">
          <DateInput
            label="Date of Birth"
            value={dobIso}
            onChange={setDobIso}
            max={toIsoDate(today)}
            required
          />
        </div>

        {stats.error ? <ErrorState message={stats.error} /> : null}

        {stats.data ? (
          <ResultReveal resultKey={dobIso} className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-[#191919] dark:text-[#FAF8F2]">
                Exact Calendar Metrics
              </h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Exact Days Lived</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={stats.data.exactAge.totalElapsedDays} />
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Completed Weeks</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={stats.data.exactAge.totalCompletedWeeks} />
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Completed Months</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={stats.data.exactAge.totalCompletedMonths} />
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-4">
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Birth Weekday &amp; Day #</p>
                  <p className="mt-1 text-lg font-bold text-[#191919] dark:text-[#FAF8F2]">
                    {stats.data.exactAge.birthWeekday}
                  </p>
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
                    Day {stats.data.dayOfBirthYear} of {stats.data.daysInBirthYear}
                  </p>
                </div>
              </div>
            </div>

            {/* Milestones Table */}
            <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6">
              <h2 className="text-base font-semibold text-[#191919] dark:text-[#FAF8F2]">
                Life Milestones (Exact Calendar Dates)
              </h2>
              <div className="mt-4 divide-y divide-[#E6E2DA] dark:divide-[#2E281C]">
                {stats.data.milestones.map((m) => (
                  <div
                    key={m.label}
                    className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#191919] dark:text-[#FAF8F2]">{m.label}</p>
                      <p className="text-xs text-[#736F67] dark:text-[#9E9889]">
                        {formatLongDate(m.date)}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        m.alreadyReached
                          ? 'text-[#736F67] dark:text-[#9E9889]'
                          : 'font-semibold text-[#B58B4C] dark:text-[#F5C451]'
                      }`}
                    >
                      {m.alreadyReached
                        ? `Reached (${Math.abs(m.daysRemaining).toLocaleString('en-IN')} days ago)`
                        : `In ${m.daysRemaining.toLocaleString('en-IN')} days`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Biological Estimates */}
            <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F1EFE9]/70 dark:bg-[#0B0B0E]/88 backdrop-blur-xs p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-base font-semibold text-[#191919] dark:text-[#FAF8F2]">
                  Illustrative Biological Estimates
                </h2>
                <span className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                  Approximate averages · Not personal measurements
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#5A5751] dark:text-[#D4CFC2]">
                    Est. Heartbeats (72 bpm avg)
                  </p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                    ~{stats.data.estimatedHeartbeats.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#5A5751] dark:text-[#D4CFC2]">
                    Est. Breaths (16/min avg)
                  </p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                    ~{stats.data.estimatedBreaths.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#5A5751] dark:text-[#D4CFC2]">
                    Est. Time Slept (8h/day avg)
                  </p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                    ~{stats.data.estimatedSleepYears} years
                  </p>
                </div>
              </div>
            </div>
          </ResultReveal>
        ) : null}
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 5. DAY OF BIRTH FINDER
// ---------------------------------------------------------------------------
export function DayOfBirthPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [dateIso, setDateIso] = useState('1947-08-15');
  const parsed = parseCivilDate(dateIso);
  const info = parsed ? getDayOfBirthInfo(parsed) : null;

  return (
    <CalculatorLayout
      toolId="day-of-birth"
      title="Day of Birth Finder"
      subtitle="Find the exact weekday, day-of-year number, quarter, and leap-year status of any birth date or historical date."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Life & Milestones', path: '/life-milestones/' },
        { name: 'Day of Birth Finder', path: '/day-of-birth/' },
      ]}
      copyText={
        info
          ? `${info.longDate} (${info.indianDate}) was a ${info.weekday} (Day ${info.dayOfYear} of ${info.daysInYear}).`
          : undefined
      }
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 shadow-xs">
          <DateInput label="Enter Any Date" value={dateIso} onChange={setDateIso} required />
        </div>

        <div className="lg:col-span-7">
          {info ? (
            <ResultReveal resultKey={dateIso}>
              <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 space-y-6 shadow-xs">
                <div>
                  <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                    Day of the Week
                  </p>
                  <p className="mt-1 text-4xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2]">
                    {info.weekday}
                  </p>
                  <p className="mt-1 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                    {info.longDate} · {info.indianDate}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-5">
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Day of Year</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {info.dayOfYear} / {info.daysInYear}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Quarter</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      Q{info.quarter}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Leap Year Status</p>
                    <p className="mt-1 text-base font-semibold text-[#191919] dark:text-[#FAF8F2]">
                      {info.isLeapYear ? 'Leap Year (366d)' : 'Common Year (365d)'}
                    </p>
                  </div>
                </div>
              </div>
            </ResultReveal>
          ) : (
            <ErrorState message="Please enter a valid date." />
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 6. PET AGE CALCULATOR
// ---------------------------------------------------------------------------
export function PetAgeCalculatorPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [species, setSpecies] = useState<PetSpecies>('dog');
  const [dogSize, setDogSize] = useState<DogSize>('medium');
  const [years, setYears] = useState(3);
  const [months, setMonths] = useState(0);

  const result = useMemo(
    () => calculatePetAge(species, years, months, dogSize),
    [species, years, months, dogSize]
  );

  return (
    <CalculatorLayout
      toolId="pet-age-calculator"
      title="Pet Age Calculator"
      subtitle="Estimate your dog or cat’s human-equivalent age and life stage using size-adjusted veterinary guidelines."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Age & Birthday', path: '/age-and-birthday/' },
        { name: 'Pet Age Calculator', path: '/pet-age-calculator/' },
      ]}
      copyText={`Estimated human-equivalent age for a ${years}y ${months}m ${species}: ~${result.estimatedHumanYears} human years (${result.lifeStage}).`}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">Pet Type</p>
            <div className="grid grid-cols-2 gap-2">
              {(['dog', 'cat'] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpecies(sp)}
                  className={`min-h-[42px] rounded-xl border text-sm font-semibold capitalize transition-all active:scale-95 ${
                    species === sp
                      ? 'border-[#101521] bg-[#101521] text-[#F5F5F5] dark:border-[#F5C451] dark:bg-[#F5C451] dark:text-[#09090B]'
                      : 'border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] text-[#191919] dark:text-[#FAF8F2]'
                  }`}
                >
                  {sp === 'dog' ? 'Dog' : 'Cat'}
                </button>
              ))}
            </div>
          </div>

          {species === 'dog' ? (
            <div className="space-y-1.5">
              <label
                htmlFor="dog-size"
                className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]"
              >
                Breed Size Category
              </label>
              <select
                id="dog-size"
                value={dogSize}
                onChange={(e) => setDogSize(e.target.value as DogSize)}
                className="w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              >
                <option value="small">Small (under 10 kg)</option>
                <option value="medium">Medium (10–25 kg)</option>
                <option value="large">Large (25–45 kg)</option>
                <option value="giant">Giant (over 45 kg)</option>
              </select>
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
              Years
              <input
                type="number"
                min={0}
                max={30}
                value={years}
                onChange={(e) => setYears(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
              Months
              <input
                type="number"
                min={0}
                max={11}
                value={months}
                onChange={(e) => setMonths(Math.max(0, Math.min(11, Number(e.target.value) || 0)))}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <ResultReveal resultKey={`${species}-${dogSize}-${years}-${months}`}>
            <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
              <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                Estimated Human-Equivalent Age
              </p>
              <p className="mt-2 font-mono text-4xl font-bold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                ~<AnimatedCounter value={result.estimatedHumanYears} decimals={1} /> Years
              </p>
              <p className="mt-2 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                Typical life stage:{' '}
                <strong className="text-[#191919] dark:text-[#FAF8F2]">{result.lifeStage}</strong>
              </p>
            </div>
          </ResultReveal>
          <DisclaimerNote title="Estimate Notice" text={result.methodologyNote} />
        </div>
      </div>
    </CalculatorLayout>
  );
}
