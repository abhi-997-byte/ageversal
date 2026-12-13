export type ToolCategoryId = 'age-birthday' | 'date-time' | 'life-milestones';

export interface ToolCategoryMeta {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  route: string;
  description: string;
  iconName: string;
}

export interface ToolRegistryItem {
  id: string;
  name: string;
  route: string;
  category: ToolCategoryId;
  categoryLabel: string;
  description: string;
  keywords: string[];
  iconName: string;
  popular?: boolean;
}

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  {
    id: 'age-birthday',
    name: 'Age & Birthday',
    shortName: 'Age & Birthday',
    route: '/age-and-birthday/',
    description:
      'Exact chronological age, live leap-year birthday countdowns, age gap comparisons, age on any cutoff date, and pet age estimates.',
    iconName: 'CalendarHeart',
  },
  {
    id: 'date-time',
    name: 'Date & Time',
    shortName: 'Date & Time',
    route: '/date-calculators/',
    description:
      'Exact calendar differences, inclusive day and week counters, add/subtract dates, business days, leap years, and time durations.',
    iconName: 'Clock',
  },
  {
    id: 'life-milestones',
    name: 'Life & Milestones',
    shortName: 'Life & Milestones',
    route: '/life-milestones/',
    description:
      'Discover exact days lived, 10,000-day and 1,000-week anniversaries, birth-day weekday history, and personal timeline milestones.',
    iconName: 'Milestone',
  },
];

export const TOOLS_REGISTRY: ToolRegistryItem[] = [
  // AGE & BIRTHDAY
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    route: '/age-calculator/',
    category: 'age-birthday',
    categoryLabel: 'Age & Birthday',
    description:
      'Calculate your exact chronological age in years, months, days, weeks, and upcoming personal milestones.',
    keywords: ['age', 'dob', 'date of birth', 'years months days', 'how old am i', 'leap year'],
    iconName: 'CalendarCheck',
    popular: true,
  },
  {
    id: 'birthday-countdown',
    name: 'Birthday Countdown',
    route: '/birthday-countdown/',
    category: 'age-birthday',
    categoryLabel: 'Age & Birthday',
    description:
      'Live countdown in days, hours, minutes, and seconds to your next birthday with shareable summary.',
    keywords: ['birthday', 'countdown', 'next birthday', 'days until birthday', 'timer'],
    iconName: 'Cake',
    popular: true,
  },
  {
    id: 'age-difference',
    name: 'Age Difference',
    route: '/age-difference/',
    category: 'age-birthday',
    categoryLabel: 'Age & Birthday',
    description:
      'Compare two birth dates to see who is older and the exact calendar gap in years, months, and total days.',
    keywords: ['age gap', 'compare age', 'older', 'couple age difference', 'siblings'],
    iconName: 'Users',
    popular: true,
  },
  {
    id: 'age-on-date',
    name: 'Age on Any Date',
    route: '/age-on-date/',
    category: 'age-birthday',
    categoryLabel: 'Age & Birthday',
    description:
      'Find your exact age on any past historical date or future exam eligibility and planning cutoff date.',
    keywords: ['age on date', 'future age', 'past age', 'exam eligibility age', 'cutoff date'],
    iconName: 'CalendarSearch',
    popular: true,
  },
  {
    id: 'pet-age-calculator',
    name: 'Pet Age Calculator',
    route: '/pet-age-calculator/',
    category: 'age-birthday',
    categoryLabel: 'Age & Birthday',
    description:
      'Estimate human-equivalent ages and veterinary life stages for dogs (by breed size) and cats.',
    keywords: ['dog age', 'cat age', 'pet years', 'human years'],
    iconName: 'PawPrint',
  },

  // LIFE & MILESTONES
  {
    id: 'life-statistics',
    name: 'Life Statistics & Milestones',
    route: '/life-statistics/',
    category: 'life-milestones',
    categoryLabel: 'Life & Milestones',
    description:
      'Explore exact days lived, 10,000-day and 1,000-week milestones, decade birthdays, and biological averages.',
    keywords: ['10000 days', '1000 weeks', 'milestones', 'life stats', 'days lived', 'story'],
    iconName: 'Milestone',
    popular: true,
  },
  {
    id: 'day-of-birth',
    name: 'Day of Birth Finder',
    route: '/day-of-birth/',
    category: 'life-milestones',
    categoryLabel: 'Life & Milestones',
    description:
      'Discover the exact weekday, day of year, quarter, and leap-year status of your birth date or any historical date.',
    keywords: ['born on', 'weekday', 'what day was i born', 'day of week', 'birth day'],
    iconName: 'CalendarDays',
    popular: true,
  },

  // DATE & TIME
  {
    id: 'date-difference',
    name: 'Date Difference',
    route: '/date-calculators/date-difference/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Exact calendar duration between two dates in years, months, days, weeks, and working weekdays.',
    keywords: ['date diff', 'duration', 'between dates', 'elapsed', 'interval'],
    iconName: 'CalendarRange',
    popular: true,
  },
  {
    id: 'days-between',
    name: 'Days Between Dates',
    route: '/date-calculators/days-between/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Count exact inclusive or exclusive calendar days between any start and end date.',
    keywords: ['days count', 'day counter', 'inclusive', 'exclusive'],
    iconName: 'Hash',
  },
  {
    id: 'add-days',
    name: 'Add Days to Date',
    route: '/date-calculators/add-days/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Add days, weeks, months, or years to any starting date using exact Gregorian calendar arithmetic.',
    keywords: ['add days', 'future date', 'deadline', 'date plus'],
    iconName: 'CalendarPlus',
  },
  {
    id: 'subtract-days',
    name: 'Subtract Days from Date',
    route: '/date-calculators/subtract-days/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Subtract days, weeks, months, or years from any date to find an exact earlier calendar date.',
    keywords: ['subtract days', 'past date', 'days ago', 'date minus'],
    iconName: 'CalendarMinus',
  },
  {
    id: 'weeks-between',
    name: 'Weeks Between Dates',
    route: '/date-calculators/weeks-between/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Calculate completed calendar weeks and remaining days between two dates.',
    keywords: ['weeks', 'week counter', 'sprint weeks', 'calendar weeks'],
    iconName: 'Calendar',
  },
  {
    id: 'leap-year',
    name: 'Leap Year Calculator',
    route: '/date-calculators/leap-year/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Verify Gregorian leap-year century rules and list every leap year across any chosen span.',
    keywords: ['leap year', 'feb 29', '366 days', 'century rule'],
    iconName: 'Sparkle',
  },
  {
    id: 'time-duration',
    name: 'Time Duration Calculator',
    route: '/date-calculators/time-duration/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Measure exact hours, minutes, seconds, and decimal hours between two clock times, including overnight shifts.',
    keywords: ['hours', 'minutes', 'shift duration', 'time elapsed', 'work hours'],
    iconName: 'Timer',
    popular: true,
  },
  {
    id: 'days-until',
    name: 'Days Until a Date',
    route: '/date-calculators/days-until/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Track exact calendar days, weeks, and weekdays remaining until an upcoming exam, trip, or celebration.',
    keywords: ['countdown', 'days left', 'until date', 'event countdown'],
    iconName: 'Hourglass',
  },
  {
    id: 'business-days',
    name: 'Business Days Calculator',
    route: '/date-calculators/business-days/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Count working days between dates with configurable Saturday schedules and Indian national holiday exclusions.',
    keywords: ['working days', 'weekdays', 'office days', 'notice period', 'business days'],
    iconName: 'Briefcase',
  },
  {
    id: 'weekday-finder',
    name: 'Calendar & Weekday Finder',
    route: '/date-calculators/weekday-finder/',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    description:
      'Inspect any month’s full calendar grid and look up the exact weekday of any historical or future date.',
    keywords: ['calendar', 'month view', 'weekday', 'day finder'],
    iconName: 'CalendarDays',
  },
];

export const POPULAR_TOOLS = TOOLS_REGISTRY.filter((t) => t.popular);

export function getToolsByCategory(category: ToolCategoryId): ToolRegistryItem[] {
  return TOOLS_REGISTRY.filter((t) => t.category === category);
}

export function getRelatedTools(currentId: string, limit = 4): ToolRegistryItem[] {
  const current = TOOLS_REGISTRY.find((t) => t.id === currentId);
  if (!current) return POPULAR_TOOLS.slice(0, limit);
  const sameCategory = TOOLS_REGISTRY.filter(
    (t) => t.category === current.category && t.id !== currentId
  );
  const others = POPULAR_TOOLS.filter(
    (t) => t.category !== current.category && t.id !== currentId
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function searchTools(query: string): ToolRegistryItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return POPULAR_TOOLS;
  return TOOLS_REGISTRY.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.categoryLabel.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.keywords.some((k) => k.toLowerCase().includes(q))
  );
}
