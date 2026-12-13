import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  formatIndianDate,
  getDayOfYear,
  getDaysInYear,
  getTodayInTimezone,
  getWeekdayName,
} from '../../lib/calculations/civilDate';

export function CelestialClockVisual() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const today = getTodayInTimezone('Asia/Kolkata', now);
  const weekday = getWeekdayName(today);
  const dayOfYear = getDayOfYear(today);
  const daysInYear = getDaysInYear(today.year);
  const quarter = Math.ceil(today.month / 3);
  const yearPct = Math.round((dayOfYear / daysInYear) * 1000) / 10;

  const istTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const [hh, mm, ss] = istTime.split(':').map(Number);
  const secAngle = (ss / 60) * 360;
  const minAngle = ((mm + ss / 60) / 60) * 360;
  const hourAngle = (((hh % 12) + mm / 60) / 12) * 360;

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 sm:p-8 overflow-hidden shadow-xs">
      {/* Subtle champagne radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#B58B4C]/12 dark:bg-[#F5C451]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#B58B4C]/8 dark:bg-[#F5C451]/10 blur-3xl"
      />

      {/* Horological Orbital Instrument */}
      <div className="relative h-64 w-64 sm:h-72 sm:w-72 text-[#191919] dark:text-[#FAF8F2]">
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          {/* Outer dashed orbital ring */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '160px', originY: '160px' }}
          >
            <circle
              cx="160"
              cy="160"
              r="146"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
            <circle cx="160" cy="14" r="3.5" className="fill-[#B58B4C] dark:fill-[#F5C451]" />
            <circle cx="290" cy="226" r="2.2" className="fill-[#B58B4C] dark:fill-[#F5C451]" fillOpacity="0.85" />
          </motion.g>

          {/* Inclined golden time orbit */}
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '160px', originY: '160px' }}
          >
            <ellipse
              cx="160"
              cy="160"
              rx="132"
              ry="52"
              transform="rotate(-24 160 160)"
              fill="none"
              className="stroke-[#B58B4C] dark:stroke-[#F5C451]"
              strokeOpacity="0.52"
              strokeWidth="1.25"
            />
            <circle cx="277" cy="108" r="3.2" className="fill-[#B58B4C] dark:fill-[#F5C451]" />
          </motion.g>

          {/* Inner clock dial */}
          <circle
            cx="160"
            cy="160"
            r="96"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />

          {/* 12 hour markers */}
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx * 30 * Math.PI) / 180;
            const x1 = 160 + Math.sin(angle) * 86;
            const y1 = 160 - Math.cos(angle) * 86;
            const x2 = 160 + Math.sin(angle) * (idx % 3 === 0 ? 96 : 92);
            const y2 = 160 - Math.cos(angle) * (idx % 3 === 0 ? 96 : 92);
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={idx % 3 === 0 ? 'stroke-[#B58B4C] dark:stroke-[#F5C451]' : 'stroke-current'}
                strokeOpacity={idx % 3 === 0 ? 0.95 : 0.35}
                strokeWidth={idx % 3 === 0 ? 2 : 1.2}
                strokeLinecap="round"
              />
            );
          })}

          {/* Clock hands */}
          <g transform={`rotate(${hourAngle} 160 160)`}>
            <line
              x1="160"
              y1="160"
              x2="160"
              y2="112"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
          <g transform={`rotate(${minAngle} 160 160)`}>
            <line
              x1="160"
              y1="160"
              x2="160"
              y2="92"
              stroke="currentColor"
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
          <g transform={`rotate(${secAngle} 160 160)`}>
            <line
              x1="160"
              y1="172"
              x2="160"
              y2="82"
              className="stroke-[#B58B4C] dark:stroke-[#F5C451]"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
          <circle cx="160" cy="160" r="4" className="fill-[#B58B4C] dark:fill-[#F5C451]" />
        </svg>
      </div>

      {/* Live IST Chronometer Strip */}
      <div className="mt-4 w-full border-t border-[#E6E2DA] dark:border-[#2E281C] pt-5">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-[#736F67] dark:text-[#9E9889]">India Standard Time</p>
            <p className="mt-0.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#191919] dark:text-[#FAF8F2]">
              {istTime}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#736F67] dark:text-[#9E9889]">{weekday}</p>
            <p className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[#191919] dark:text-[#FAF8F2]">
              {formatIndianDate(today)}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#5A5751] dark:text-[#D4CFC2]">
            <span>
              Day {dayOfYear} of {daysInYear} · Quarter {quarter}
            </span>
            <span className="font-mono tabular-nums font-medium text-[#B58B4C] dark:text-[#F5C451]">
              {yearPct}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E6E2DA] dark:bg-[#0A0A0D]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B58B4C] to-[#D5B16D] dark:from-[#EAB308] dark:to-[#FFD86B] transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(0, yearPct))}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
