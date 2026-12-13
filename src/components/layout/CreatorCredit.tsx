import { ExternalLink } from 'lucide-react';

const PARTICLES = [
  { top: '16%', left: '5%', size: 2.5, delay: '0s', duration: '3.8s', desktopOnly: false },
  { top: '76%', left: '9%', size: 2, delay: '1.1s', duration: '4.4s', desktopOnly: false },
  { top: '24%', left: '24%', size: 2, delay: '0.6s', duration: '3.5s', desktopOnly: true },
  { top: '78%', left: '30%', size: 2.2, delay: '1.7s', duration: '4.1s', desktopOnly: true },
  { top: '20%', right: '24%', size: 2.2, delay: '0.4s', duration: '3.9s', desktopOnly: true },
  { top: '76%', right: '10%', size: 2.5, delay: '1.4s', duration: '4.6s', desktopOnly: false },
  { top: '22%', right: '6%', size: 2, delay: '0.9s', duration: '3.4s', desktopOnly: false },
];

export function CreatorCredit() {
  return (
    <section
      aria-label="Creator credit"
      className="w-full px-4 pt-6 pb-10 sm:px-6 lg:px-8 bg-[#F8F7F3] dark:bg-transparent"
    >
      <div className="mx-auto max-w-6xl">
        {/* Outer wrapper carrying the animated golden starlight travelling around the border */}
        <div className="relative overflow-hidden rounded-2xl p-[1.5px] bg-[#D5B16D]/30 dark:bg-[#F5C451]/35 shadow-[0_14px_40px_-18px_rgba(16,21,33,0.55)] dark:shadow-[0_16px_46px_-14px_rgba(245,196,81,0.16)]">
          {/* Primary travelling golden starlight comet */}
          <div
            aria-hidden="true"
            className="creator-starlight-beam pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] min-w-[780px]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 288deg, rgba(245,196,81,0.28) 320deg, rgba(245,196,81,0.9) 344deg, #FFF4C2 354deg, rgba(245,196,81,0.65) 358deg, transparent 360deg)',
            }}
          />

          {/* Subtle counter-travelling secondary golden glint */}
          <div
            aria-hidden="true"
            className="creator-starlight-beam-secondary pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] min-w-[780px]"
            style={{
              background:
                'conic-gradient(from 180deg, transparent 0deg, transparent 322deg, rgba(245,196,81,0.36) 346deg, rgba(255,216,107,0.72) 355deg, transparent 360deg)',
            }}
          />

          {/* Midnight-navy in light mode, obsidian black & golden yellow in dark mode */}
          <div className="relative overflow-hidden rounded-[14.5px] bg-gradient-to-b from-[#131B2D] via-[#101521] to-[#0D121D] dark:from-[#14130F] dark:via-[#0B0B0D] dark:to-[#070709] px-6 py-7 sm:px-10 sm:py-8 text-center">
            {/* Soft ambient golden glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C451]/14 blur-3xl"
            />

            {/* Subtle glowing starlight particles */}
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className={`starlight-particle pointer-events-none absolute rounded-full bg-[#FFE28A] ${
                  p.desktopOnly ? 'hidden sm:block' : ''
                }`}
                style={{
                  top: p.top,
                  left: p.left,
                  right: p.right,
                  width: `${p.size * 2}px`,
                  height: `${p.size * 2}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  boxShadow: '0 0 9px rgba(245, 196, 81, 0.85)',
                }}
              />
            ))}

            {/* Exact required creator credit copy */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-2">
              <p className="text-sm font-medium tracking-wide text-[#D5DBE8] dark:text-[#E2DDD0] sm:text-[15px]">
                Made with ❤️, passion &amp; precision by
              </p>

              <a
                href="https://www.linkedin.com/in/punitbehera"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-1.5 font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight text-[#FFD86B] transition-all duration-200 hover:scale-[1.03] hover:text-[#FFF4C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] sm:text-2xl"
                style={{
                  textShadow: '0 0 18px rgba(245, 196, 81, 0.42)',
                }}
              >
                <span className="bg-gradient-to-r from-[#F5C451] via-[#FFF0B3] to-[#EAB308] bg-clip-text text-transparent transition-all duration-200 group-hover:drop-shadow-[0_0_12px_rgba(245,196,81,0.7)]">
                  Punit Behera
                </span>
                <ExternalLink
                  className="h-4 w-4 text-[#F5C451] opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-4 right-4 h-[1.5px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#F5C451] to-transparent transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
