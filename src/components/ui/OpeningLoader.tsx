import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

// Module-scoped flag ensures the loader plays only on initial open / full page refresh,
// never replaying on internal SPA route transitions.
let hasShownOpeningLoader = false;

const STARLIGHT_PARTICLES = [
  { x: 18, y: 24, size: 3, delay: 0.08 },
  { x: 82, y: 20, size: 2.5, delay: 0.22 },
  { x: 88, y: 66, size: 3, delay: 0.14 },
  { x: 14, y: 74, size: 2.2, delay: 0.3 },
  { x: 32, y: 12, size: 2, delay: 0.18 },
  { x: 70, y: 84, size: 2.5, delay: 0.26 },
  { x: 50, y: 8, size: 2.2, delay: 0.12 },
  { x: 24, y: 86, size: 2, delay: 0.34 },
];

function shouldSkipLoader(): boolean {
  if (hasShownOpeningLoader) return true;
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  return false;
}

export function OpeningLoader() {
  const [visible, setVisible] = useState<boolean>(() => !shouldSkipLoader());

  useEffect(() => {
    if (!visible) {
      hasShownOpeningLoader = true;
      return;
    }

    let cancelled = false;
    let timerId = 0;

    const finish = () => {
      if (cancelled) return;
      hasShownOpeningLoader = true;
      setVisible(false);
    };

    const scheduleReveal = () => {
      // Short, refined choreography (~820ms) with no artificial long blocking delay
      timerId = window.setTimeout(finish, 820);
    };

    if (document.readyState === 'complete') {
      scheduleReveal();
    } else {
      const onLoad = () => scheduleReveal();
      window.addEventListener('load', onLoad, { once: true });
      // Safety ceiling so slow external font requests never stall the reveal
      timerId = window.setTimeout(finish, 1100);
      return () => {
        cancelled = true;
        window.removeEventListener('load', onLoad);
        window.clearTimeout(timerId);
      };
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="ageversal-opening-loader"
          role="status"
          aria-label="Loading AgeVersal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F8F7F3]/90 backdrop-blur-2xl text-[#191919]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 75% 55% at 50% 42%, rgba(255,255,255,0.92), rgba(248,247,243,0.88) 58%, rgba(238,233,222,0.92) 100%)',
          }}
        >
          {/* Ambient soft pearl & golden-yellow aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#F5C451]/18 blur-3xl"
          />

          {/* Golden circular clock orbit + Logo */}
          <div className="relative flex h-44 w-44 items-center justify-center">
            {/* Subtle floating golden starlight particles */}
            {STARLIGHT_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.95, 0.5], scale: [0.6, 1.15, 0.9] }}
                transition={{ duration: 0.9, delay: p.delay, ease: 'easeOut' }}
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size * 2}px`,
                  height: `${p.size * 2}px`,
                }}
                className="pointer-events-none absolute rounded-full bg-[#D4A024] shadow-[0_0_10px_rgba(212,160,36,0.65)]"
              />
            ))}

            {/* Rotating golden circular clock orbit */}
            <motion.svg
              viewBox="0 0 180 180"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
              initial={{ opacity: 0, rotate: -45, scale: 0.92 }}
              animate={{ opacity: 1, rotate: 90, scale: 1 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <defs>
                <linearGradient id="loaderOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EAB308" stopOpacity="0.98" />
                  <stop offset="45%" stopColor="#B58B4C" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#F5C451" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="#B58B4C"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              <circle
                cx="90"
                cy="90"
                r="64"
                fill="none"
                stroke="url(#loaderOrbitGrad)"
                strokeWidth="1.85"
                strokeLinecap="round"
              />
              {/* Orbiting golden beacon */}
              <circle cx="90" cy="26" r="3.6" fill="#D4A024" />
              <circle cx="90" cy="26" r="7.5" fill="#F5C451" fillOpacity="0.34" />
              {/* 12 delicate horological tick marks */}
              {Array.from({ length: 12 }).map((_, i) => {
                const rad = (i * 30 * Math.PI) / 180;
                const x1 = 90 + Math.sin(rad) * 54;
                const y1 = 90 - Math.cos(rad) * 54;
                const x2 = 90 + Math.sin(rad) * (i % 3 === 0 ? 59 : 57);
                const y2 = 90 - Math.cos(rad) * (i % 3 === 0 ? 59 : 57);
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#B58B4C"
                    strokeOpacity={i % 3 === 0 ? 0.9 : 0.4}
                    strokeWidth={i % 3 === 0 ? 1.5 : 1}
                    strokeLinecap="round"
                  />
                );
              })}
            </motion.svg>

            {/* Center AgeVersal Frosted Pearl Glass Logo Tile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4A024]/35 bg-white/80 backdrop-blur-md shadow-[0_12px_32px_-8px_rgba(181,139,76,0.28)]"
            >
              <BrandLogo className="h-9 w-9 text-[#191919]" />
            </motion.div>
          </div>

          {/* Brand Wordmark & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-center"
          >
            <p className="font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight text-[#191919]">
              AgeVersal
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#9A7228]">
              Your Age. Your Time. Your Story.
            </p>
          </motion.div>

          {/* Elegant Golden Loading Indicator */}
          <div className="mt-6 h-[2.5px] w-36 overflow-hidden rounded-full bg-[#E6E2DA]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#B58B4C] via-[#F5C451] to-[#D4A024]"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
