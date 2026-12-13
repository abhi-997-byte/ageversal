import {
  CivilDate,
  addDays,
  compareCivilDates,
  daysInMonth,
  diffDays,
  diffYearsMonthsDays,
  formatIndianDate,
  formatLongDate,
  getDayOfYear,
  getDaysInYear,
  getWeekdayName,
  isLeapYear,
  isValidCivilDate,
} from './civilDate';

export type LeapBirthdayConvention = 'feb-28' | 'mar-1';

export interface AgeCalculationOptions {
  leapBirthdayConvention?: LeapBirthdayConvention;
  birthTime?: string; // Optional "HH:mm" (24-hour)
  referenceDateTime?: Date; // Used only if birthTime is provided
}

export interface AgeMilestone {
  label: string;
  date: CivilDate;
  daysRemaining: number;
  alreadyReached: boolean;
}

export interface ExactAgeResult {
  dob: CivilDate;
  targetDate: CivilDate;
  years: number;
  months: number;
  days: number;
  totalCompletedMonths: number;
  totalCompletedWeeks: number;
  remainingDaysAfterWeeks: number;
  totalElapsedDays: number;
  birthWeekday: string;
  isLeapYearBirth: boolean;
  isFeb29Birthday: boolean;
  leapBirthdayConvention: LeapBirthdayConvention;
  nextBirthday: CivilDate;
  nextBirthdayWeekday: string;
  daysUntilNextBirthday: number;
  turningAge: number;
  isBirthdayToday: boolean;
  nextMilestone: AgeMilestone;
  exactTimeStats: {
    hasBirthTime: boolean;
    totalHours: number;
    totalMinutes: number;
    totalSeconds: number;
    isEstimated: boolean;
  };
}

/**
 * Resolves the birthday CivilDate in a given calendar year, respecting
 * the user's chosen Feb 29 non-leap-year convention (Feb 28 or Mar 1).
 */
export function getBirthdayInYear(
  dob: CivilDate,
  year: number,
  convention: LeapBirthdayConvention = 'feb-28'
): CivilDate {
  if (dob.month === 2 && dob.day === 29 && !isLeapYear(year)) {
    return convention === 'mar-1' ? { year, month: 3, day: 1 } : { year, month: 2, day: 28 };
  }
  const maxDay = daysInMonth(year, dob.month);
  return { year, month: dob.month, day: Math.min(dob.day, maxDay) };
}

export function getNextBirthday(
  dob: CivilDate,
  referenceDate: CivilDate,
  convention: LeapBirthdayConvention = 'feb-28'
): { nextBirthday: CivilDate; daysRemaining: number; turningAge: number; isBirthdayToday: boolean } {
  const birthdayThisYear = getBirthdayInYear(dob, referenceDate.year, convention);
  const cmp = compareCivilDates(birthdayThisYear, referenceDate);

  if (cmp === 0) {
    return {
      nextBirthday: birthdayThisYear,
      daysRemaining: 0,
      turningAge: referenceDate.year - dob.year,
      isBirthdayToday: true,
    };
  }

  if (cmp > 0) {
    return {
      nextBirthday: birthdayThisYear,
      daysRemaining: diffDays(referenceDate, birthdayThisYear),
      turningAge: referenceDate.year - dob.year,
      isBirthdayToday: false,
    };
  }

  const nextYear = referenceDate.year + 1;
  const birthdayNextYear = getBirthdayInYear(dob, nextYear, convention);
  return {
    nextBirthday: birthdayNextYear,
    daysRemaining: diffDays(referenceDate, birthdayNextYear),
    turningAge: nextYear - dob.year,
    isBirthdayToday: false,
  };
}

export function calculateExactAge(
  dob: CivilDate,
  targetDate: CivilDate,
  options: AgeCalculationOptions = {}
): ExactAgeResult {
  if (!isValidCivilDate(dob)) {
    throw new Error('Please enter a valid date of birth.');
  }
  if (!isValidCivilDate(targetDate)) {
    throw new Error('Please enter a valid target date.');
  }
  if (compareCivilDates(dob, targetDate) > 0) {
    throw new Error('Date of birth cannot be later than the target date.');
  }

  const convention: LeapBirthdayConvention = options.leapBirthdayConvention ?? 'feb-28';
  const { years, months, days } = diffYearsMonthsDays(dob, targetDate);
  const totalElapsedDays = diffDays(dob, targetDate);
  const totalCompletedMonths = years * 12 + months;
  const totalCompletedWeeks = Math.floor(totalElapsedDays / 7);
  const remainingDaysAfterWeeks = totalElapsedDays % 7;

  const { nextBirthday, daysRemaining, turningAge, isBirthdayToday } = getNextBirthday(
    dob,
    targetDate,
    convention
  );

  // Determine the next meaningful milestone (decade birthday or 10,000-day / 1,000-week milestone)
  const nextDecadeAge = Math.floor(years / 10) * 10 + 10;
  const nextDecadeDate = getBirthdayInYear(dob, dob.year + nextDecadeAge, convention);

  const dayMilestones = [1000, 5000, 10000, 15000, 20000, 25000, 30000];
  const nextDayCount = dayMilestones.find((d) => d > totalElapsedDays);
  const nextDayMilestoneDate = nextDayCount ? addDays(dob, nextDayCount) : nextDecadeDate;

  const candidateMilestones: AgeMilestone[] = [
    {
      label: `${nextDecadeAge}th Birthday`,
      date: nextDecadeDate,
      daysRemaining: diffDays(targetDate, nextDecadeDate),
      alreadyReached: false,
    },
  ];
  if (nextDayCount) {
    candidateMilestones.push({
      label: `${nextDayCount.toLocaleString('en-IN')} Days Old`,
      date: nextDayMilestoneDate,
      daysRemaining: diffDays(targetDate, nextDayMilestoneDate),
      alreadyReached: false,
    });
  }
  candidateMilestones.sort((a, b) => a.daysRemaining - b.daysRemaining);
  const nextMilestone = candidateMilestones[0];

  // Time-of-birth precision handling: never fabricate exact hours/minutes/seconds when birthTime is absent
  let exactTimeStats = {
    hasBirthTime: false,
    totalHours: totalElapsedDays * 24,
    totalMinutes: totalElapsedDays * 24 * 60,
    totalSeconds: totalElapsedDays * 24 * 60 * 60,
    isEstimated: true,
  };

  if (options.birthTime && /^([01]\d|2[0-3]):([0-5]\d)$/.test(options.birthTime)) {
    const [bh, bm] = options.birthTime.split(':').map(Number);
    const ref = options.referenceDateTime ?? new Date();
    const refSecondsOfDay = ref.getHours() * 3600 + ref.getMinutes() * 60 + ref.getSeconds();
    const birthSecondsOfDay = bh * 3600 + bm * 60;
    const totalSeconds = Math.max(0, totalElapsedDays * 86400 + (refSecondsOfDay - birthSecondsOfDay));
    exactTimeStats = {
      hasBirthTime: true,
      totalHours: Math.floor(totalSeconds / 3600),
      totalMinutes: Math.floor(totalSeconds / 60),
      totalSeconds,
      isEstimated: false,
    };
  }

  return {
    dob,
    targetDate,
    years,
    months,
    days,
    totalCompletedMonths,
    totalCompletedWeeks,
    remainingDaysAfterWeeks,
    totalElapsedDays,
    birthWeekday: getWeekdayName(dob),
    isLeapYearBirth: isLeapYear(dob.year),
    isFeb29Birthday: dob.month === 2 && dob.day === 29,
    leapBirthdayConvention: convention,
    nextBirthday,
    nextBirthdayWeekday: getWeekdayName(nextBirthday),
    daysUntilNextBirthday: daysRemaining,
    turningAge,
    isBirthdayToday,
    nextMilestone,
    exactTimeStats,
  };
}

export interface AgeDifferenceResult {
  personA: { dob: CivilDate; age: ExactAgeResult };
  personB: { dob: CivilDate; age: ExactAgeResult };
  olderPerson: 'A' | 'B' | 'same';
  years: number;
  months: number;
  days: number;
  totalDaysDifference: number;
  totalWeeksDifference: number;
  remainingDaysAfterWeeks: number;
}

export function calculateAgeDifference(
  dobA: CivilDate,
  dobB: CivilDate,
  referenceDate: CivilDate
): AgeDifferenceResult {
  const ageA = calculateExactAge(dobA, referenceDate);
  const ageB = calculateExactAge(dobB, referenceDate);
  const cmp = compareCivilDates(dobA, dobB);

  const olderPerson: 'A' | 'B' | 'same' = cmp < 0 ? 'A' : cmp > 0 ? 'B' : 'same';
  const earlier = cmp <= 0 ? dobA : dobB;
  const later = cmp <= 0 ? dobB : dobA;

  const { years, months, days } = diffYearsMonthsDays(earlier, later);
  const totalDaysDifference = diffDays(earlier, later);

  return {
    personA: { dob: dobA, age: ageA },
    personB: { dob: dobB, age: ageB },
    olderPerson,
    years,
    months,
    days,
    totalDaysDifference,
    totalWeeksDifference: Math.floor(totalDaysDifference / 7),
    remainingDaysAfterWeeks: totalDaysDifference % 7,
  };
}

export interface LifeStatisticsResult {
  exactAge: ExactAgeResult;
  milestones: AgeMilestone[];
  dayOfBirthYear: number;
  daysInBirthYear: number;
  // Clearly separated approximate estimates (based on average human physiological baselines)
  estimatedHeartbeats: number;
  estimatedBreaths: number;
  estimatedSleepYears: number;
}

export function calculateLifeStatistics(
  dob: CivilDate,
  referenceDate: CivilDate,
  convention: LeapBirthdayConvention = 'feb-28'
): LifeStatisticsResult {
  const exactAge = calculateExactAge(dob, referenceDate, { leapBirthdayConvention: convention });
  const daysLived = exactAge.totalElapsedDays;

  const milestoneTargets: { label: string; date: CivilDate }[] = [
    { label: '1,000 Weeks Lived', date: addDays(dob, 7000) },
    { label: '10,000 Days Lived', date: addDays(dob, 10000) },
    { label: '2,000 Weeks Lived', date: addDays(dob, 14000) },
    { label: '20,000 Days Lived', date: addDays(dob, 20000) },
    { label: '25,000 Days Lived', date: addDays(dob, 25000) },
  ];

  // Add upcoming decade birthday
  const nextDecade = Math.floor(exactAge.years / 10) * 10 + 10;
  milestoneTargets.push({
    label: `${nextDecade}th Birthday (Decade Milestone)`,
    date: getBirthdayInYear(dob, dob.year + nextDecade, convention),
  });

  const milestones: AgeMilestone[] = milestoneTargets
    .map((m) => {
      const rem = diffDays(referenceDate, m.date);
      return {
        label: m.label,
        date: m.date,
        daysRemaining: rem,
        alreadyReached: rem <= 0,
      };
    })
    .sort((a, b) => compareCivilDates(a.date, b.date));

  return {
    exactAge,
    milestones,
    dayOfBirthYear: getDayOfYear(dob),
    daysInBirthYear: getDaysInYear(dob.year),
    // Explicitly labelled estimates: ~72 bpm avg resting, ~16 breaths/min, ~8h sleep/day
    estimatedHeartbeats: daysLived * 24 * 60 * 72,
    estimatedBreaths: daysLived * 24 * 60 * 16,
    estimatedSleepYears: Number(((daysLived / 365.2425) * (8 / 24)).toFixed(1)),
  };
}

export interface DayOfBirthInfo {
  date: CivilDate;
  indianDate: string;
  longDate: string;
  weekday: string;
  dayOfYear: number;
  daysInYear: number;
  daysRemainingInYear: number;
  quarter: number;
  isLeapYear: boolean;
  monthLength: number;
}

export function getDayOfBirthInfo(date: CivilDate): DayOfBirthInfo {
  if (!isValidCivilDate(date)) {
    throw new Error('Please enter a valid calendar date.');
  }
  const dayOfYear = getDayOfYear(date);
  const daysInYear = getDaysInYear(date.year);
  return {
    date,
    indianDate: formatIndianDate(date),
    longDate: formatLongDate(date),
    weekday: getWeekdayName(date),
    dayOfYear,
    daysInYear,
    daysRemainingInYear: daysInYear - dayOfYear,
    quarter: Math.ceil(date.month / 3),
    isLeapYear: isLeapYear(date.year),
    monthLength: daysInMonth(date.year, date.month),
  };
}

export type PetSpecies = 'dog' | 'cat';
export type DogSize = 'small' | 'medium' | 'large' | 'giant';

export interface PetAgeResult {
  species: PetSpecies;
  petAgeYears: number;
  estimatedHumanYears: number;
  lifeStage: string;
  methodologyNote: string;
}

/**
 * Veterinary-informed estimate (AVMA/AAHA age-equivalency model).
 * Clearly labelled as an estimate because breed, genetics, and care vary significantly.
 */
export function calculatePetAge(
  species: PetSpecies,
  years: number,
  months: number,
  dogSize: DogSize = 'medium'
): PetAgeResult {
  const totalYears = Math.max(0, years + months / 12);
  if (totalYears === 0) {
    return {
      species,
      petAgeYears: 0,
      estimatedHumanYears: 0,
      lifeStage: species === 'dog' ? 'Newborn Puppy' : 'Newborn Kitten',
      methodologyNote: 'Human-equivalent pet ages are general veterinary estimates, not biological measurements.',
    };
  }

  let humanYears = 0;

  if (species === 'cat') {
    if (totalYears <= 1) {
      humanYears = totalYears * 15;
    } else if (totalYears <= 2) {
      humanYears = 15 + (totalYears - 1) * 9;
    } else {
      humanYears = 24 + (totalYears - 2) * 4;
    }
  } else {
    // Dog size-adjusted AVMA-style curve
    const yearlyRateAfterTwo: Record<DogSize, number> = {
      small: 4,
      medium: 5,
      large: 6,
      giant: 7.5,
    };
    if (totalYears <= 1) {
      humanYears = totalYears * 15;
    } else if (totalYears <= 2) {
      humanYears = 15 + (totalYears - 1) * 9;
    } else {
      humanYears = 24 + (totalYears - 2) * yearlyRateAfterTwo[dogSize];
    }
  }

  const roundedHuman = Math.round(humanYears * 10) / 10;

  let lifeStage = 'Adult';
  if (totalYears < 1) {
    lifeStage = species === 'dog' ? 'Puppy' : 'Kitten';
  } else if (totalYears < 3) {
    lifeStage = 'Young Adult';
  } else if (roundedHuman < 55) {
    lifeStage = 'Mature Adult';
  } else {
    lifeStage = 'Senior';
  }

  return {
    species,
    petAgeYears: Math.round(totalYears * 100) / 100,
    estimatedHumanYears: roundedHuman,
    lifeStage,
    methodologyNote:
      species === 'dog'
        ? `Estimated using size-adjusted veterinary age guidelines (${dogSize} breed curve). Actual ageing varies by breed, diet, and health.`
        : 'Estimated using standard AAHA/AVMA feline ageing guidelines (15 years for year 1, +9 for year 2, +4 per year thereafter).',
  };
}
