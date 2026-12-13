import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  MONTH_NAMES,
  WEEKDAY_NAMES,
  formatIndianDate,
  formatLongDate,
  getTodayInTimezone,
  getWeekdayName,
  parseCivilDate,
  toIsoDate,
} from '../../lib/calculations/civilDate';
import {
  addOrSubtractCalendarOffset,
  analyzeLeapYear,
  buildMonthCalendar,
  calculateBusinessDays,
  calculateDateDifference,
  calculateTimeDuration,
  getLeapYearsInRange,
} from '../../lib/calculations/dateTools';
import { CalculatorLayout } from '../../components/calculator/CalculatorLayout';
import { DateInput } from '../../components/calculator/DateInput';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { ResultReveal } from '../../components/ui/MotionPrimitives';
import { ErrorState } from '../../components/ui/StateBlocks';

interface PageCommonProps {
  isFavourite: boolean;
  onToggleFavourite: () => void;
  onVisit: (id: string) => void;
}

// ---------------------------------------------------------------------------
// 1. DATE DIFFERENCE / DAYS BETWEEN / WEEKS BETWEEN
// ---------------------------------------------------------------------------
export function DateDifferencePage({
  mode = 'difference',
  isFavourite,
  onToggleFavourite,
  onVisit,
}: PageCommonProps & { mode?: 'difference' | 'days' | 'weeks' }) {
  const [startIso, setStartIso] = useState('2026-01-01');
  const [endIso, setEndIso] = useState('2026-12-31');
  const [inclusive, setInclusive] = useState(false);

  const computed = useMemo(() => {
    const s = parseCivilDate(startIso);
    const e = parseCivilDate(endIso);
    if (!s || !e) return { error: 'Enter valid start and end dates.' };
    return { data: calculateDateDifference(s, e, inclusive) };
  }, [startIso, endIso, inclusive]);

  const meta = {
    difference: {
      id: 'date-difference',
      title: 'Date Difference Calculator',
      subtitle:
        'Measure exact calendar duration between two dates in years, months, days, weeks, and working weekdays.',
      path: '/date-calculators/date-difference/',
    },
    days: {
      id: 'days-between',
      title: 'Days Between Dates',
      subtitle:
        'Count exact inclusive or exclusive calendar days between any two dates using Julian Day arithmetic.',
      path: '/date-calculators/days-between/',
    },
    weeks: {
      id: 'weeks-between',
      title: 'Weeks Between Dates',
      subtitle: 'Find completed calendar weeks and remaining days between two dates.',
      path: '/date-calculators/weeks-between/',
    },
  }[mode];

  const copyText = computed.data
    ? `${meta.title} (${formatIndianDate(computed.data.startDate)} to ${formatIndianDate(computed.data.endDate)}, ${inclusive ? 'inclusive' : 'exclusive'}): ${computed.data.totalDays.toLocaleString('en-IN')} days (${computed.data.years}y ${computed.data.months}m ${computed.data.days}d, ${computed.data.totalWeeks} weeks + ${computed.data.remainingDays} days).`
    : undefined;

  return (
    <CalculatorLayout
      toolId={meta.id}
      title={meta.title}
      subtitle={meta.subtitle}
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        { name: meta.title, path: meta.path },
      ]}
      copyText={copyText}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <DateInput label="Start Date" value={startIso} onChange={setStartIso} required />
          <DateInput label="End Date" value={endIso} onChange={setEndIso} required />

          <label className="flex items-center gap-2.5 text-sm text-[#191919] dark:text-[#FAF8F2] cursor-pointer">
            <input
              type="checkbox"
              checked={inclusive}
              onChange={(e) => setInclusive(e.target.checked)}
              className="h-4 w-4 rounded border-[#E6E2DA] accent-[#B58B4C] dark:accent-[#F5C451]"
            />
            <span>Include end date in count (+1 day)</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setStartIso('2026-01-01');
              setEndIso('2026-12-31');
              setInclusive(false);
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
            <ResultReveal resultKey={`${startIso}-${endIso}-${inclusive}`}>
              <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 space-y-6 shadow-xs">
                <div>
                  <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                    {formatIndianDate(computed.data.startDate)} →{' '}
                    {formatIndianDate(computed.data.endDate)} ·{' '}
                    {inclusive ? 'Inclusive' : 'Exclusive'}
                  </p>
                  <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#191919] dark:text-[#FAF8F2] sm:text-4xl">
                    {mode === 'days'
                      ? `${computed.data.totalDays.toLocaleString('en-IN')} Days`
                      : mode === 'weeks'
                        ? `${computed.data.totalWeeks.toLocaleString('en-IN')} Weeks, ${computed.data.remainingDays} Days`
                        : `${computed.data.years} Years, ${computed.data.months} Months, ${computed.data.days} Days`}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-5">
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Calendar Days</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-[#191919] dark:text-[#FAF8F2]">
                      <AnimatedCounter value={computed.data.totalDays} />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Weeks + Days</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {computed.data.totalWeeks}w {computed.data.remainingDays}d
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Weekdays / Weekends</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {computed.data.weekdaysCount} / {computed.data.weekendDaysCount}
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
// 2. ADD / SUBTRACT DAYS TO DATE
// ---------------------------------------------------------------------------
export function AddSubtractDatePage({
  defaultOp = 'add',
  isFavourite,
  onToggleFavourite,
  onVisit,
}: PageCommonProps & { defaultOp?: 'add' | 'subtract' }) {
  const todayIso = useMemo(() => toIsoDate(getTodayInTimezone('Asia/Kolkata')), []);
  const [baseIso, setBaseIso] = useState(todayIso);
  const [operation, setOperation] = useState<'add' | 'subtract'>(defaultOp);
  const [years, setYears] = useState(0);
  const [months, setMonths] = useState(0);
  const [weeks, setWeeks] = useState(0);
  const [days, setDays] = useState(90);

  const resultDate = useMemo(() => {
    const base = parseCivilDate(baseIso);
    if (!base) return null;
    return addOrSubtractCalendarOffset(base, operation, { years, months, weeks, days });
  }, [baseIso, operation, years, months, weeks, days]);

  const isSub = defaultOp === 'subtract';
  const toolId = isSub ? 'subtract-days' : 'add-days';
  const title = isSub ? 'Subtract Days from Date' : 'Add Days to Date';

  return (
    <CalculatorLayout
      toolId={toolId}
      title={title}
      subtitle="Add or subtract exact days, weeks, months, or years from any calendar date without timezone shift."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        {
          name: title,
          path: isSub ? '/date-calculators/subtract-days/' : '/date-calculators/add-days/',
        },
      ]}
      copyText={
        resultDate
          ? `Result Date: ${formatLongDate(resultDate)} (${formatIndianDate(resultDate)}, ${getWeekdayName(resultDate)})`
          : undefined
      }
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <DateInput label="Starting Date" value={baseIso} onChange={setBaseIso} required />

          <div className="grid grid-cols-2 gap-2">
            {(['add', 'subtract'] as const).map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => setOperation(op)}
                className={`min-h-[42px] rounded-xl border text-sm font-semibold capitalize transition-all active:scale-95 ${
                  operation === op
                    ? 'border-[#101521] bg-[#101521] text-[#F5F5F5] dark:border-[#F5C451] dark:bg-[#F5C451] dark:text-[#09090B]'
                    : 'border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] text-[#191919] dark:text-[#FAF8F2]'
                }`}
              >
                {op === 'add' ? 'Add (+)' : 'Subtract (−)'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Years', val: years, set: setYears },
              { label: 'Months', val: months, set: setMonths },
              { label: 'Weeks', val: weeks, set: setWeeks },
              { label: 'Days', val: days, set: setDays },
            ].map((field) => (
              <label
                key={field.label}
                className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]"
              >
                {field.label}
                <input
                  type="number"
                  min={0}
                  max={10000}
                  value={field.val}
                  onChange={(e) => field.set(Math.max(0, Math.min(10000, Number(e.target.value) || 0)))}
                  className="mt-1 w-full min-h-[42px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3 py-2 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          {resultDate ? (
            <ResultReveal resultKey={`${baseIso}-${operation}-${years}-${months}-${weeks}-${days}`}>
              <div className="rounded-2xl border border-[#344154] dark:border-[#4A3D1E] bg-[#101521] dark:bg-[#121215] p-6 sm:p-8 text-[#F5F5F5]">
                <p className="text-xs font-semibold text-[#D5B16D] dark:text-[#F5C451]">Resulting Calendar Date</p>
                <p className="mt-2 text-3xl font-bold sm:text-4xl">{formatLongDate(resultDate)}</p>
                <p className="mt-2 font-mono text-base tabular-nums text-[#C6CBD6] dark:text-[#D4CFC2]">
                  {getWeekdayName(resultDate)} · {formatIndianDate(resultDate)}
                </p>
              </div>
            </ResultReveal>
          ) : (
            <ErrorState message="Please select a valid starting date." />
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 3. LEAP YEAR CALCULATOR
// ---------------------------------------------------------------------------
export function LeapYearPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [year, setYear] = useState(2028);
  const [rangeStart, setRangeStart] = useState(2000);
  const [rangeEnd, setRangeEnd] = useState(2050);

  const safeYear = Math.max(1, Math.min(9999, Math.round(year || 2026)));
  const info = useMemo(() => analyzeLeapYear(safeYear), [safeYear]);
  const rangeList = useMemo(
    () =>
      getLeapYearsInRange(
        Math.max(1, Math.min(9999, rangeStart || 2000)),
        Math.max(1, Math.min(9999, rangeEnd || 2050))
      ).slice(0, 120),
    [rangeStart, rangeEnd]
  );

  return (
    <CalculatorLayout
      toolId="leap-year"
      title="Leap Year Calculator"
      subtitle="Check Gregorian leap-year rules (including century exceptions like 1900 and 2000) and list leap years across any range."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        { name: 'Leap Year Calculator', path: '/date-calculators/leap-year/' },
      ]}
      copyText={`${info.year}: ${info.isLeap ? 'Leap Year (366 days)' : 'Common Year (365 days)'}. ${info.reason}`}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-5 shadow-xs">
          <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
            Check Single Year
            <input
              type="number"
              min={1}
              max={9999}
              value={year}
              onChange={(e) => setYear(Number(e.target.value) || 2026)}
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
            />
          </label>
          <div className="border-t border-[#E6E2DA] dark:border-[#2E281C] pt-4 grid grid-cols-2 gap-3">
            <label className="block text-xs font-medium text-[#5A5751] dark:text-[#D4CFC2]">
              Range Start
              <input
                type="number"
                min={1}
                max={9999}
                value={rangeStart}
                onChange={(e) => setRangeStart(Number(e.target.value) || 2000)}
                className="mt-1 w-full min-h-[40px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3 py-1.5 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
            <label className="block text-xs font-medium text-[#5A5751] dark:text-[#D4CFC2]">
              Range End
              <input
                type="number"
                min={1}
                max={9999}
                value={rangeEnd}
                onChange={(e) => setRangeEnd(Number(e.target.value) || 2050)}
                className="mt-1 w-full min-h-[40px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3 py-1.5 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <ResultReveal resultKey={safeYear}>
            <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 shadow-xs">
              <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                Gregorian Rule Verification
              </p>
              <p className="mt-2 text-2xl font-bold text-[#191919] dark:text-[#FAF8F2]">
                {info.year} is {info.isLeap ? 'a Leap Year' : 'not a Leap Year'}
              </p>
              <p className="mt-2 text-sm text-[#5A5751] dark:text-[#D4CFC2]">{info.reason}</p>
              <p className="mt-4 text-xs text-[#736F67] dark:text-[#9E9889]">
                Previous leap year:{' '}
                <strong className="font-mono text-[#191919] dark:text-[#FAF8F2]">
                  {info.previousLeapYear}
                </strong>{' '}
                · Next leap year:{' '}
                <strong className="font-mono text-[#191919] dark:text-[#FAF8F2]">
                  {info.nextLeapYear}
                </strong>
              </p>
            </div>
          </ResultReveal>

          <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 shadow-xs">
            <h2 className="text-sm font-semibold text-[#191919] dark:text-[#FAF8F2]">
              Leap Years Between {Math.min(rangeStart, rangeEnd)} and{' '}
              {Math.max(rangeStart, rangeEnd)} ({rangeList.length})
            </h2>
            <p className="mt-3 font-mono text-xs leading-7 tabular-nums text-[#5A5751] dark:text-[#D4CFC2]">
              {rangeList.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 4. TIME DURATION CALCULATOR
// ---------------------------------------------------------------------------
export function TimeDurationPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [startTime, setStartTime] = useState('09:30');
  const [endTime, setEndTime] = useState('18:15');

  const res = useMemo(() => calculateTimeDuration(startTime, endTime), [startTime, endTime]);

  return (
    <CalculatorLayout
      toolId="time-duration"
      title="Time Duration Calculator"
      subtitle="Calculate exact hours, minutes, seconds, and decimal work hours between two clock times (including overnight shifts)."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        { name: 'Time Duration', path: '/date-calculators/time-duration/' },
      ]}
      copyText={`Time Duration (${startTime} to ${endTime}): ${res.hours}h ${res.minutes}m (${res.decimalHours} decimal hours).`}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-4 shadow-xs">
          <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
            Start Time
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
            />
          </label>
          <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
            End Time
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm tabular-nums text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
            />
          </label>
        </div>

        <div className="lg:col-span-7">
          <ResultReveal resultKey={`${startTime}-${endTime}`}>
            <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 space-y-5 shadow-xs">
              <div>
                <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                  Elapsed Duration {res.crossedMidnight ? '· Crosses Midnight (+1 day)' : ''}
                </p>
                <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#191919] dark:text-[#FAF8F2] sm:text-4xl">
                  {res.hours} Hours, {res.minutes} Minutes
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-5">
                <div>
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Decimal Hours</p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                    {res.decimalHours} h
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Minutes</p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                    {res.totalMinutes.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Seconds</p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                    {res.totalSeconds.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>
          </ResultReveal>
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 5. DAYS UNTIL A DATE
// ---------------------------------------------------------------------------
export function DaysUntilPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const today = useMemo(() => getTodayInTimezone('Asia/Kolkata'), []);
  const [eventName, setEventName] = useState('New Year 2027');
  const [targetIso, setTargetIso] = useState('2027-01-01');

  const computed = useMemo(() => {
    const target = parseCivilDate(targetIso);
    if (!target) return null;
    const diff = calculateDateDifference(today, target, false);
    const isPast = diff.wasSwapped;
    return { target, diff, isPast };
  }, [today, targetIso]);

  return (
    <CalculatorLayout
      toolId="days-until"
      title="Days Until a Date"
      subtitle="Track exact days, weeks, and working days remaining until any upcoming exam, celebration, travel date, or deadline."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        { name: 'Days Until a Date', path: '/date-calculators/days-until/' },
      ]}
      copyText={
        computed
          ? `${eventName || 'Target Date'} (${formatIndianDate(computed.target)}): ${computed.diff.totalDays} days ${computed.isPast ? 'ago' : 'remaining'}.`
          : undefined
      }
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-4 shadow-xs">
          <label className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
            Event Label (Optional)
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#F8F7F3] dark:bg-[#0A0A0D] px-3.5 py-2 text-sm text-[#191919] dark:text-[#FAF8F2] focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none"
            />
          </label>
          <DateInput label="Target Date" value={targetIso} onChange={setTargetIso} required />
        </div>

        <div className="lg:col-span-7">
          {computed ? (
            <ResultReveal resultKey={targetIso}>
              <div className="rounded-2xl border border-[#344154] dark:border-[#4A3D1E] bg-[#101521] dark:bg-[#121215] p-6 sm:p-8 text-[#F5F5F5]">
                <p className="text-xs font-semibold text-[#D5B16D] dark:text-[#F5C451]">
                  {eventName || 'Selected Date'} · {formatLongDate(computed.target)} (
                  {getWeekdayName(computed.target)})
                </p>
                <p className="mt-3 font-mono text-4xl font-bold tabular-nums sm:text-5xl">
                  <AnimatedCounter value={computed.diff.totalDays} />{' '}
                  <span className="text-2xl font-normal text-[#C6CBD6] dark:text-[#D4CFC2]">
                    Days {computed.isPast ? 'Ago' : 'Remaining'}
                  </span>
                </p>
                <p className="mt-3 text-sm text-[#C6CBD6] dark:text-[#D4CFC2]">
                  {computed.diff.totalWeeks} weeks and {computed.diff.remainingDays} days ·{' '}
                  {computed.diff.weekdaysCount} weekdays
                </p>
              </div>
            </ResultReveal>
          ) : (
            <ErrorState message="Enter a valid target date." />
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 6. BUSINESS DAYS CALCULATOR
// ---------------------------------------------------------------------------
export function BusinessDaysPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const [startIso, setStartIso] = useState('2026-01-01');
  const [endIso, setEndIso] = useState('2026-03-31');
  const [inclusive, setInclusive] = useState(true);
  const [saturdayWorking, setSaturdayWorking] = useState(false);
  const [excludeNationalHolidays, setExcludeNationalHolidays] = useState(true);

  const result = useMemo(() => {
    const s = parseCivilDate(startIso);
    const e = parseCivilDate(endIso);
    if (!s || !e) return null;
    const years = [s.year, e.year];
    const nationalHolidays = excludeNationalHolidays
      ? Array.from(new Set(years)).flatMap((y) => [
          { year: y, month: 1, day: 26 },
          { year: y, month: 8, day: 15 },
          { year: y, month: 10, day: 2 },
        ])
      : [];
    return calculateBusinessDays(s, e, {
      inclusive,
      weekendDays: saturdayWorking ? [0] : [0, 6],
      holidayDates: nationalHolidays,
    });
  }, [startIso, endIso, inclusive, saturdayWorking, excludeNationalHolidays]);

  return (
    <CalculatorLayout
      toolId="business-days"
      title="Business Days Calculator"
      subtitle="Count working days for notice periods, project schedules, and SLAs with configurable Saturday workdays and Indian national holidays."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        { name: 'Business Days', path: '/date-calculators/business-days/' },
      ]}
      copyText={
        result
          ? `Business Days (${formatIndianDate(result.startDate)} – ${formatIndianDate(result.endDate)}): ${result.businessDays} working days.`
          : undefined
      }
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-4 shadow-xs">
          <DateInput label="Start Date" value={startIso} onChange={setStartIso} required />
          <DateInput label="End Date" value={endIso} onChange={setEndIso} required />
          <div className="space-y-2.5 pt-1 text-sm text-[#191919] dark:text-[#FAF8F2]">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={inclusive}
                onChange={(e) => setInclusive(e.target.checked)}
                className="h-4 w-4 accent-[#B58B4C] dark:accent-[#F5C451]"
              />
              <span>Include both start and end dates</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={saturdayWorking}
                onChange={(e) => setSaturdayWorking(e.target.checked)}
                className="h-4 w-4 accent-[#B58B4C] dark:accent-[#F5C451]"
              />
              <span>6-day workweek (count Saturdays as working)</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={excludeNationalHolidays}
                onChange={(e) => setExcludeNationalHolidays(e.target.checked)}
                className="h-4 w-4 accent-[#B58B4C] dark:accent-[#F5C451]"
              />
              <span>Exclude Indian national holidays (26 Jan, 15 Aug, 2 Oct)</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-7">
          {result ? (
            <ResultReveal
              resultKey={`${startIso}-${endIso}-${inclusive}-${saturdayWorking}-${excludeNationalHolidays}`}
            >
              <div className="rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 space-y-6 shadow-xs">
                <div>
                  <p className="text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                    Working Days
                  </p>
                  <p className="mt-2 font-mono text-4xl font-bold text-[#191919] dark:text-[#FAF8F2]">
                    <AnimatedCounter value={result.businessDays} /> Business Days
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-5">
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Total Calendar Days</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {result.totalCalendarDays}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Weekend Days</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {result.weekendDays}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Excluded Holidays</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#191919] dark:text-[#FAF8F2]">
                      {result.excludedHolidays}
                    </p>
                  </div>
                </div>
              </div>
            </ResultReveal>
          ) : (
            <ErrorState message="Enter valid start and end dates." />
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}

// ---------------------------------------------------------------------------
// 7. CALENDAR & WEEKDAY FINDER
// ---------------------------------------------------------------------------
export function WeekdayFinderPage({ isFavourite, onToggleFavourite, onVisit }: PageCommonProps) {
  const today = useMemo(() => getTodayInTimezone('Asia/Kolkata'), []);
  const [selectedIso, setSelectedIso] = useState(toIsoDate(today));

  const parsed = parseCivilDate(selectedIso) ?? today;
  const grid = useMemo(() => buildMonthCalendar(parsed.year, parsed.month), [parsed.year, parsed.month]);

  return (
    <CalculatorLayout
      toolId="weekday-finder"
      title="Calendar & Weekday Finder"
      subtitle="Inspect any month’s calendar grid and verify the exact weekday of any past or future Gregorian date."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Date & Time', path: '/date-calculators/' },
        { name: 'Calendar & Weekday Finder', path: '/date-calculators/weekday-finder/' },
      ]}
      copyText={`${formatLongDate(parsed)} (${formatIndianDate(parsed)}) is a ${getWeekdayName(parsed)}.`}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onVisit={onVisit}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 space-y-4 shadow-xs">
          <DateInput label="Select Any Date" value={selectedIso} onChange={setSelectedIso} required />
          <div className="border-t border-[#E6E2DA] dark:border-[#2E281C] pt-4">
            <p className="text-xs text-[#736F67] dark:text-[#9E9889]">Exact Weekday</p>
            <p className="mt-1 text-2xl font-bold text-[#191919] dark:text-[#FAF8F2]">
              {getWeekdayName(parsed)}
            </p>
            <p className="mt-0.5 text-xs text-[#5A5751] dark:text-[#D4CFC2]">
              {formatLongDate(parsed)}
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E6E2DA] dark:border-[#2E281C] pb-4">
            <h2 className="text-lg font-bold text-[#191919] dark:text-[#FAF8F2]">
              {MONTH_NAMES[grid.month - 1]} {grid.year}
            </h2>
            <span className="font-mono text-xs text-[#B58B4C] dark:text-[#F5C451]">
              Gregorian Calendar
            </span>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
            {WEEKDAY_NAMES.map((day) => (
              <div key={day} className="py-1 text-xs font-semibold text-[#736F67] dark:text-[#9E9889]">
                {day.slice(0, 3)}
              </div>
            ))}
            {grid.days.map((cell, idx) => {
              if (!cell.date) {
                return <div key={`empty-${idx}`} className="h-10" />;
              }
              const isSelected = cell.date.day === parsed.day;
              return (
                <button
                  key={cell.date.day}
                  type="button"
                  onClick={() => setSelectedIso(toIsoDate(cell.date!))}
                  className={`h-10 rounded-xl font-mono text-sm tabular-nums transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-[#101521] text-[#F5F5F5] dark:bg-[#F5C451] dark:text-[#09090B] font-bold shadow-xs'
                      : 'text-[#191919] dark:text-[#FAF8F2] hover:bg-[#F8F7F3] dark:hover:bg-[#0A0A0D]'
                  }`}
                >
                  {cell.date.day}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}
