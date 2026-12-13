import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isLeapYear,
  isValidCivilDate,
  parseCivilDate,
  formatIndianDate,
  diffDays,
  addDays,
  getWeekdayName,
} from './civilDate';
import {
  calculateExactAge,
  calculateAgeDifference,
  calculateLifeStatistics,
  calculatePetAge,
  getDayOfBirthInfo,
} from './age';
import {
  calculateDateDifference,
  addOrSubtractCalendarOffset,
  calculateBusinessDays,
  analyzeLeapYear,
  calculateTimeDuration,
} from './dateTools';
import { buildDailyDiscovery } from '../../data/discoveryFacts';
import { searchTools, TOOLS_REGISTRY } from '../../data/toolsRegistry';

test('CivilDate validation rejects impossible dates and accepts leap day', () => {
  assert.equal(isValidCivilDate({ year: 2000, month: 2, day: 29 }), true);
  assert.equal(isValidCivilDate({ year: 1900, month: 2, day: 29 }), false);
  assert.equal(isValidCivilDate({ year: 2024, month: 2, day: 29 }), true);
  assert.equal(isValidCivilDate({ year: 2023, month: 2, day: 29 }), false);
  assert.equal(isValidCivilDate({ year: 2025, month: 4, day: 31 }), false);
  assert.equal(parseCivilDate('29/02/2000')?.day, 29);
  assert.equal(parseCivilDate('29/02/2023'), null);
  assert.equal(formatIndianDate({ year: 1998, month: 8, day: 5 }), '05/08/1998');
});

test('Leap year rule handles century years accurately', () => {
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2100), false);
  assert.equal(isLeapYear(2024), true);
  assert.equal(analyzeLeapYear(1900).isLeap, false);
  assert.equal(analyzeLeapYear(2000).isLeap, true);
});

test('Age calculation on birth date is 0 years 0 months 0 days', () => {
  const dob = { year: 2000, month: 5, day: 15 };
  const result = calculateExactAge(dob, dob);
  assert.equal(result.years, 0);
  assert.equal(result.months, 0);
  assert.equal(result.days, 0);
  assert.equal(result.totalElapsedDays, 0);
  assert.equal(result.isBirthdayToday, true);
});

test('Age calculation one day before birthday', () => {
  const dob = { year: 2000, month: 5, day: 15 };
  const target = { year: 2026, month: 5, day: 14 };
  const result = calculateExactAge(dob, target);
  assert.equal(result.years, 25);
  assert.equal(result.months, 11);
  assert.equal(result.days, 29);
  assert.equal(result.daysUntilNextBirthday, 1);
  assert.equal(result.turningAge, 26);
});

test('Feb 29 birthday handles Feb 28 and Mar 1 non-leap-year conventions explicitly', () => {
  const dob = { year: 2000, month: 2, day: 29 };
  const target = { year: 2025, month: 2, day: 28 };

  const feb28Res = calculateExactAge(dob, target, { leapBirthdayConvention: 'feb-28' });
  assert.equal(feb28Res.isFeb29Birthday, true);
  assert.equal(feb28Res.isBirthdayToday, true);
  assert.equal(feb28Res.daysUntilNextBirthday, 0);
  assert.deepEqual(feb28Res.nextBirthday, { year: 2025, month: 2, day: 28 });

  const mar1Res = calculateExactAge(dob, target, { leapBirthdayConvention: 'mar-1' });
  assert.equal(mar1Res.isBirthdayToday, false);
  assert.equal(mar1Res.daysUntilNextBirthday, 1);
  assert.deepEqual(mar1Res.nextBirthday, { year: 2025, month: 3, day: 1 });
});

test('Month-end birthdays (Jan 31 and Apr 30) and Dec-to-Jan year crossings calculate cleanly', () => {
  const jan31 = calculateExactAge({ year: 2025, month: 1, day: 31 }, { year: 2025, month: 3, day: 1 });
  assert.equal(jan31.years, 0);
  assert.equal(jan31.months, 1);
  assert.equal(jan31.days, 1);
  assert.equal(jan31.totalElapsedDays, 29);

  const apr30 = calculateExactAge({ year: 2020, month: 4, day: 30 }, { year: 2025, month: 5, day: 31 });
  assert.equal(apr30.years, 5);
  assert.equal(apr30.months, 1);
  assert.equal(apr30.days, 1);

  const decJan = calculateExactAge({ year: 2024, month: 12, day: 25 }, { year: 2025, month: 1, day: 5 });
  assert.equal(decJan.years, 0);
  assert.equal(decJan.months, 0);
  assert.equal(decJan.days, 11);
  assert.equal(decJan.totalElapsedDays, 11);
});

test('Future date of birth throws validation error', () => {
  assert.throws(() => {
    calculateExactAge({ year: 2030, month: 1, day: 1 }, { year: 2026, month: 12, day: 11 });
  });
});

test('Weekday verification for known historical dates', () => {
  assert.equal(getWeekdayName({ year: 1947, month: 8, day: 15 }), 'Friday');
  assert.equal(getWeekdayName({ year: 2000, month: 1, day: 1 }), 'Saturday');
  const info = getDayOfBirthInfo({ year: 1947, month: 8, day: 15 });
  assert.equal(info.weekday, 'Friday');
  assert.equal(info.quarter, 3);
});

test('Age difference, life statistics, and pet age', () => {
  const diff = calculateAgeDifference(
    { year: 1995, month: 6, day: 10 },
    { year: 1998, month: 8, day: 20 },
    { year: 2026, month: 12, day: 11 }
  );
  assert.equal(diff.olderPerson, 'A');
  assert.equal(diff.years, 3);
  assert.equal(diff.months, 2);
  assert.equal(diff.days, 10);

  const stats = calculateLifeStatistics(
    { year: 2000, month: 1, day: 1 },
    { year: 2026, month: 12, day: 11 }
  );
  assert.ok(stats.milestones.some((m) => m.label === '10,000 Days Lived'));
  assert.equal(calculatePetAge('cat', 2, 0).estimatedHumanYears, 24);
  assert.equal(calculatePetAge('dog', 3, 0, 'medium').estimatedHumanYears, 29);
});

test('Date tools: inclusive vs exclusive, add/subtract, business days, time duration', () => {
  const exc = calculateDateDifference(
    { year: 2026, month: 1, day: 1 },
    { year: 2026, month: 1, day: 10 },
    false
  );
  const inc = calculateDateDifference(
    { year: 2026, month: 1, day: 1 },
    { year: 2026, month: 1, day: 10 },
    true
  );
  assert.equal(exc.totalDays, 9);
  assert.equal(inc.totalDays, 10);

  const shifted = addOrSubtractCalendarOffset({ year: 2026, month: 1, day: 31 }, 'add', { months: 1 });
  assert.deepEqual(shifted, { year: 2026, month: 2, day: 28 });

  const biz = calculateBusinessDays(
    { year: 2026, month: 12, day: 7 },
    { year: 2026, month: 12, day: 13 },
    { inclusive: true }
  );
  assert.equal(biz.businessDays, 5);
  assert.equal(biz.weekendDays, 2);

  assert.equal(diffDays({ year: 2024, month: 1, day: 1 }, addDays({ year: 2024, month: 1, day: 1 }, 366)), 366);
  const dur = calculateTimeDuration('22:30', '01:15');
  assert.equal(dur.crossedMidnight, true);
  assert.equal(dur.hours, 2);
  assert.equal(dur.minutes, 45);
});

test('Discovery facts and registry strictly exclude astrology and numerology', () => {
  const discovery = buildDailyDiscovery({ year: 2026, month: 12, day: 11 });
  assert.equal(discovery.dayOfYear, 345);
  assert.equal(discovery.quarter, 4);

  assert.equal(searchTools('zodiac').length, 0);
  assert.equal(searchTools('kundli').length, 0);
  assert.equal(searchTools('numerology').length, 0);
  assert.equal(searchTools('panchang').length, 0);
  assert.ok(searchTools('birthday').length > 0);
  assert.ok(TOOLS_REGISTRY.every((t) => ['age-birthday', 'date-time', 'life-milestones'].includes(t.category)));
});
