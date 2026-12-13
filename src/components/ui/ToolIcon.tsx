import {
  Briefcase,
  Cake,
  Calculator,
  Calendar,
  CalendarCheck,
  CalendarDays,
  CalendarHeart,
  CalendarMinus,
  CalendarPlus,
  CalendarRange,
  CalendarSearch,
  Clock,
  Hash,
  Hourglass,
  Milestone,
  PawPrint,
  Sparkle,
  Timer,
  Users,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Briefcase,
  Cake,
  Calculator,
  Calendar,
  CalendarCheck,
  CalendarDays,
  CalendarHeart,
  CalendarMinus,
  CalendarPlus,
  CalendarRange,
  CalendarSearch,
  Clock,
  Hash,
  Hourglass,
  Milestone,
  PawPrint,
  Sparkle,
  Timer,
  Users,
};

export function ToolIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] ?? Calculator;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
