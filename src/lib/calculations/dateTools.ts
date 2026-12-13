import {
  CivilDate,
  addDays,
  addMonthsClamped,
  addYearsClamped,
  compareCivilDates,
  diffDays,
  diffYearsMonthsDays,
  getWeekdayIndex,
  getWeekdayName,
  isLeapYear,
  toJulianDayNumber,
  fromJulianDayNumber,
} from './civilDate';

export interface DateDifferenceResult {
  startDate: CivilDate;
  endDate: CivilDate;
  wasSwapped: boolean;
  inclusive: boolean;
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  remainingDays: number;
  totalMonthsApprox: number;
  weekdaysCount: number;
  weekendDaysCount: number;
}

export function calculateDateDifference(
  startInput: CivilDate,
  endInput: CivilDate,
  inclusive = false
): DateDifferenceResult {
  const cmp = compareCivilDates(startInput, endInput);
  const wasSwapped = cmp > 0;
  const startDate = wasSwapped ? endInput : startInput;
  const endDate = wasSwapped ? startInput : endInput;

  const effectiveEnd = inclusive ? addDays(endDate, 1) : endDate;
  const { years, months, days } = diffYearsMonthsDays(startDate, effectiveEnd);
  const totalDays = diffDays(startDate, effectiveEnd);

  // Count weekdays vs weekends (Saturday=6, Sunday=0)
  const startJdn = toJulianDayNumber(startDate);
  const endJdn = toJulianDayNumber(endDate);
  let weekdaysCount = 0;
  let weekendDaysCount = 0;
  const loopEnd = inclusive ? endJdn : endJdn - 1;
  for (let j = startJdn; j <= loopEnd; j++) {
    const dow = (((j + 1) % 7) + 7) % 7;
    if (dow === 0 || dow === 6) {
      weekendDaysCount += 1;
    } else {
      weekdaysCount += 1;
    }
  }

  return {
    startDate,
    endDate,
    wasSwapped,
    inclusive,
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    remainingDays: totalDays % 7,
    totalMonthsApprox: years * 12 + months,
    weekdaysCount,
    weekendDaysCount,
  };
}

export function addOrSubtractCalendarOffset(
  baseDate: CivilDate,
  operation: 'add' | 'subtract',
  offset: { years?: number; months?: number; weeks?: number; days?: number }
): CivilDate {
  const sign = operation === 'add' ? 1 : -1;
  let current = baseDate;
  if (offset.years) {
    current = addYearsClamped(current, sign * offset.years);
  }
  if (offset.months) {
    current = addMonthsClamped(current, sign * offset.months);
  }
  const extraDays = (offset.weeks ?? 0) * 7 + (offset.days ?? 0);
  if (extraDays) {
    current = addDays(current, sign * extraDays);
  }
  return current;
}

export interface BusinessDaysResult {
  startDate: CivilDate;
  endDate: CivilDate;
  inclusive: boolean;
  businessDays: number;
  weekendDays: number;
  excludedHolidays: number;
  totalCalendarDays: number;
}

export function calculateBusinessDays(
  startInput: CivilDate,
  endInput: CivilDate,
  options: {
    inclusive?: boolean;
    weekendDays?: number[]; // default [0, 6] (Sun, Sat)
    holidayDates?: CivilDate[];
  } = {}
): BusinessDaysResult {
  const cmp = compareCivilDates(startInput, endInput);
  const startDate = cmp <= 0 ? startInput : endInput;
  const endDate = cmp <= 0 ? endInput : startInput;
  const inclusive = options.inclusive ?? true;
  const weekendSet = new Set(options.weekendDays ?? [0, 6]);
  const holidayJdns = new Set((options.holidayDates ?? []).map(toJulianDayNumber));

  const startJdn = toJulianDayNumber(startDate);
  const endJdn = toJulianDayNumber(endDate);
  const lastJdn = inclusive ? endJdn : endJdn - 1;

  let businessDays = 0;
  let weekendDays = 0;
  let excludedHolidays = 0;

  for (let j = startJdn; j <= lastJdn; j++) {
    const dow = (((j + 1) % 7) + 7) % 7;
    if (weekendSet.has(dow)) {
      weekendDays += 1;
    } else if (holidayJdns.has(j)) {
      excludedHolidays += 1;
    } else {
      businessDays += 1;
    }
  }

  return {
    startDate,
    endDate,
    inclusive,
    businessDays,
    weekendDays,
    excludedHolidays,
    totalCalendarDays: Math.max(0, lastJdn - startJdn + 1),
  };
}

export interface LeapYearInfo {
  year: number;
  isLeap: boolean;
  reason: string;
  previousLeapYear: number;
  nextLeapYear: number;
  daysInYear: number;
}

export function analyzeLeapYear(year: number): LeapYearInfo {
  const leap = isLeapYear(year);
  let reason: string;
  if (year % 400 === 0) {
    reason = `${year} is divisible by 400, so it is a century leap year with 366 days.`;
  } else if (year % 100 === 0) {
    reason = `${year} is divisible by 100 but not by 400, so it is a common year with 365 days.`;
  } else if (year % 4 === 0) {
    reason = `${year} is divisible by 4 and not a century year, so it is a leap year with 366 days.`;
  } else {
    reason = `${year} is not divisible by 4, so it is a common year with 365 days.`;
  }

  let prev = year - 1;
  while (prev > 0 && !isLeapYear(prev)) prev--;
  let next = year + 1;
  while (!isLeapYear(next)) next++;

  return {
    year,
    isLeap: leap,
    reason,
    previousLeapYear: prev,
    nextLeapYear: next,
    daysInYear: leap ? 366 : 365,
  };
}

export function getLeapYearsInRange(startYear: number, endYear: number): number[] {
  const lo = Math.min(startYear, endYear);
  const hi = Math.max(startYear, endYear);
  const result: number[] = [];
  for (let y = lo; y <= hi; y++) {
    if (isLeapYear(y)) result.push(y);
  }
  return result;
}

export interface TimeDurationResult {
  hours: number;
  minutes: number;
  seconds: number;
  totalMinutes: number;
  totalSeconds: number;
  decimalHours: number;
  crossedMidnight: boolean;
}

export function calculateTimeDuration(
  startTime: string, // "HH:mm" or "HH:mm:ss"
  endTime: string
): TimeDurationResult {
  const parseSeconds = (t: string): number => {
    const parts = t.split(':').map(Number);
    const h = parts[0] ?? 0;
    const m = parts[1] ?? 0;
    const s = parts[2] ?? 0;
    return h * 3600 + m * 60 + s;
  };

  const s1 = parseSeconds(startTime);
  const s2 = parseSeconds(endTime);
  const crossedMidnight = s2 < s1;
  const diffSec = crossedMidnight ? 86400 - s1 + s2 : s2 - s1;

  const hours = Math.floor(diffSec / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;

  return {
    hours,
    minutes,
    seconds,
    totalMinutes: Math.round((diffSec / 60) * 100) / 100,
    totalSeconds: diffSec,
    decimalHours: Math.round((diffSec / 3600) * 100) / 100,
    crossedMidnight,
  };
}

export interface MonthCalendarGrid {
  year: number;
  month: number;
  days: { date: CivilDate | null; weekday: string }[];
}

export function buildMonthCalendar(year: number, month: number): MonthCalendarGrid {
  const firstDay: CivilDate = { year, month, day: 1 };
  const startDow = getWeekdayIndex(firstDay);
  const firstJdn = toJulianDayNumber(firstDay);
  const totalDays =
    month === 12
      ? diffDays(firstDay, { year: year + 1, month: 1, day: 1 })
      : diffDays(firstDay, { year, month: month + 1, day: 1 });

  const days: { date: CivilDate | null; weekday: string }[] = [];
  for (let i = 0; i < startDow; i++) {
    days.push({ date: null, weekday: '' });
  }
  for (let i = 0; i < totalDays; i++) {
    const d = fromJulianDayNumber(firstJdn + i);
    days.push({ date: d, weekday: getWeekdayName(d) });
  }
  return { year, month, days };
}
