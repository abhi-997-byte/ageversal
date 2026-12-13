/**
 * Timezone-safe proleptic Gregorian civil calendar arithmetic.
 * Avoids JS Date UTC/local timezone shifts for date-only calculations.
 */

export interface CivilDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const SHORT_MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export function isLeapYear(year: number): boolean {
  if (!Number.isInteger(year)) return false;
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month < 1 || month > 12) return 0;
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

export function isValidCivilDate(date: Partial<CivilDate> | null | undefined): date is CivilDate {
  if (!date) return false;
  const { year, month, day } = date;
  if (
    typeof year !== 'number' ||
    typeof month !== 'number' ||
    typeof day !== 'number' ||
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return false;
  }
  if (year < 1 || year > 9999) return false;
  if (month < 1 || month > 12) return false;
  return day >= 1 && day <= daysInMonth(year, month);
}

/**
 * Parses either YYYY-MM-DD (HTML date input) or DD/MM/YYYY (Indian display format).
 */
export function parseCivilDate(input: string): CivilDate | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let year: number;
  let month: number;
  let day: number;

  const isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed);
  const dmyMatch = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(trimmed);

  if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
    day = Number(isoMatch[3]);
  } else if (dmyMatch) {
    day = Number(dmyMatch[1]);
    month = Number(dmyMatch[2]);
    year = Number(dmyMatch[3]);
  } else {
    return null;
  }

  const candidate: CivilDate = { year, month, day };
  return isValidCivilDate(candidate) ? candidate : null;
}

export function toIsoDate(date: CivilDate): string {
  const y = String(date.year).padStart(4, '0');
  const m = String(date.month).padStart(2, '0');
  const d = String(date.day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatIndianDate(date: CivilDate): string {
  const d = String(date.day).padStart(2, '0');
  const m = String(date.month).padStart(2, '0');
  const y = String(date.year).padStart(4, '0');
  return `${d}/${m}/${y}`;
}

export function formatLongDate(date: CivilDate): string {
  return `${date.day} ${MONTH_NAMES[date.month - 1]} ${date.year}`;
}

/**
 * Returns today's civil date in a specific IANA timezone (defaults to Asia/Kolkata).
 */
export function getTodayInTimezone(timeZone = 'Asia/Kolkata', now: Date = new Date()): CivilDate {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);

    const year = Number(parts.find((p) => p.type === 'year')?.value);
    const month = Number(parts.find((p) => p.type === 'month')?.value);
    const day = Number(parts.find((p) => p.type === 'day')?.value);
    if (isValidCivilDate({ year, month, day })) {
      return { year, month, day };
    }
  } catch {
    // Fallback to local clock if timezone is unsupported
  }
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

/**
 * Converts a Gregorian CivilDate to an integer Julian Day Number (JDN).
 * Exact across leap years, centuries, and millennia without floating-point or DST errors.
 */
export function toJulianDayNumber(date: CivilDate): number {
  const a = Math.floor((14 - date.month) / 12);
  const y = date.year + 4800 - a;
  const m = date.month + 12 * a - 3;
  return (
    date.day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Converts an integer Julian Day Number (JDN) back to a Gregorian CivilDate.
 */
export function fromJulianDayNumber(jdn: number): CivilDate {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);

  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

export function compareCivilDates(a: CivilDate, b: CivilDate): -1 | 0 | 1 {
  const diff = toJulianDayNumber(a) - toJulianDayNumber(b);
  if (diff < 0) return -1;
  if (diff > 0) return 1;
  return 0;
}

export function diffDays(start: CivilDate, end: CivilDate): number {
  return toJulianDayNumber(end) - toJulianDayNumber(start);
}

export function addDays(date: CivilDate, days: number): CivilDate {
  return fromJulianDayNumber(toJulianDayNumber(date) + Math.trunc(days));
}

export function addMonthsClamped(date: CivilDate, monthsDelta: number): CivilDate {
  const totalMonths = date.year * 12 + (date.month - 1) + Math.trunc(monthsDelta);
  const newYear = Math.floor(totalMonths / 12);
  const newMonth = ((totalMonths % 12) + 12) % 12 + 1;
  const maxDay = daysInMonth(newYear, newMonth);
  return {
    year: newYear,
    month: newMonth,
    day: Math.min(date.day, maxDay),
  };
}

export function addYearsClamped(date: CivilDate, yearsDelta: number): CivilDate {
  const newYear = date.year + Math.trunc(yearsDelta);
  const maxDay = daysInMonth(newYear, date.month);
  return {
    year: newYear,
    month: date.month,
    day: Math.min(date.day, maxDay),
  };
}

/**
 * 0 = Sunday, 1 = Monday, ..., 6 = Saturday
 */
export function getWeekdayIndex(date: CivilDate): number {
  const jdn = toJulianDayNumber(date);
  return (((jdn + 1) % 7) + 7) % 7;
}

export function getWeekdayName(date: CivilDate): string {
  return WEEKDAY_NAMES[getWeekdayIndex(date)];
}

export function getDayOfYear(date: CivilDate): number {
  return diffDays({ year: date.year, month: 1, day: 1 }, date) + 1;
}

export function getDaysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

/**
 * Exact calendar difference in (years, months, days) between two civil dates where start <= end.
 * Uses true calendar month lengths rather than 30-day or 365-day approximations.
 */
export function diffYearsMonthsDays(
  start: CivilDate,
  end: CivilDate
): { years: number; months: number; days: number } {
  if (compareCivilDates(start, end) > 0) {
    throw new Error('Start date must be on or before end date.');
  }

  let years = end.year - start.year;
  let months = end.month - start.month;
  let days = end.day - start.day;

  if (days < 0) {
    months -= 1;
    // Days in the month immediately preceding end's month
    const prevMonthYear = end.month === 1 ? end.year - 1 : end.year;
    const prevMonth = end.month === 1 ? 12 : end.month - 1;
    const daysInPrevMonth = daysInMonth(prevMonthYear, prevMonth);
    // Clamp start.day if start fell on a day greater than prevMonth's length (e.g. Jan 31 -> Mar 1)
    const effectiveStartDay = Math.min(start.day, daysInPrevMonth);
    days = daysInPrevMonth - effectiveStartDay + end.day;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}
