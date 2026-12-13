import {
  CivilDate,
  addDays,
  formatIndianDate,
  formatLongDate,
  getDayOfYear,
  getDaysInYear,
  getWeekdayName,
  isLeapYear,
} from '../lib/calculations/civilDate';

export interface DailyDiscoveryData {
  dateLabel: string;
  indianDate: string;
  weekday: string;
  dayOfYear: number;
  daysInYear: number;
  daysLeftInYear: number;
  yearProgressPercent: number;
  quarter: number;
  weekOfYear: number;
  isLeap: boolean;
  tenThousandDaysDate: string;
  oneThousandWeeksDate: string;
  calendarNote: string;
  birthdayFact: string;
}

/**
 * Generates verified mathematical calendar facts and personal milestone projections
 * for any selected date.
 */
export function buildDailyDiscovery(date: CivilDate): DailyDiscoveryData {
  const dayOfYear = getDayOfYear(date);
  const daysInYear = getDaysInYear(date.year);
  const daysLeftInYear = daysInYear - dayOfYear;
  const yearProgressPercent = Math.round((dayOfYear / daysInYear) * 1000) / 10;
  const quarter = Math.ceil(date.month / 3);
  const weekOfYear = Math.ceil(dayOfYear / 7);
  const leap = isLeapYear(date.year);

  const tenKDate = addDays(date, 10000);
  const oneKWeeksDate = addDays(date, 7000);

  const birthdayFact =
    date.month === 2 && date.day === 29
      ? 'February 29 occurs once every four years (except non-400 century years). Roughly 1 in 1,461 people share a leap-day birthday.'
      : `A person born on ${formatLongDate(date)} reaches their 10,000-day milestone on ${formatLongDate(tenKDate)} and their 1,000-week milestone on ${formatLongDate(oneKWeeksDate)}.`;

  const calendarNote = leap
    ? `${date.year} is a Gregorian leap year containing 366 days, adding February 29 to stay aligned with Earth's 365.2422-day tropical orbit.`
    : `${date.year} is a common Gregorian year with 365 days. Day ${dayOfYear} sits in Quarter ${quarter} (Week ${weekOfYear}, ${yearProgressPercent}% through the year).`;

  return {
    dateLabel: formatLongDate(date),
    indianDate: formatIndianDate(date),
    weekday: getWeekdayName(date),
    dayOfYear,
    daysInYear,
    daysLeftInYear,
    yearProgressPercent,
    quarter,
    weekOfYear,
    isLeap: leap,
    tenThousandDaysDate: formatLongDate(tenKDate),
    oneThousandWeeksDate: formatLongDate(oneKWeeksDate),
    calendarNote,
    birthdayFact,
  };
}
