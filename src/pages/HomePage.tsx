import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  POPULAR_TOOLS,
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  getToolsByCategory,
} from '../data/toolsRegistry';
import { HeroSearchBar } from '../components/navigation/SearchModal';
import { CelestialClockVisual } from '../components/home/CelestialClockVisual';
import { ToolCard } from '../components/cards/ToolCard';
import { ToolIcon } from '../components/ui/ToolIcon';
import { ScrollReveal } from '../components/ui/MotionPrimitives';
import { usePageSeo } from '../hooks/usePageSeo';

interface HomePageProps {
  recentToolIds: string[];
  favouriteToolIds: string[];
}

export function HomePage({ recentToolIds, favouriteToolIds }: HomePageProps) {
  const recentTools = useMemo(
    () =>
      recentToolIds
        .map((id) => TOOLS_REGISTRY.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
        .slice(0, 4),
    [recentToolIds]
  );

  const favouriteTools = useMemo(
    () =>
      favouriteToolIds
        .map((id) => TOOLS_REGISTRY.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
        .slice(0, 4),
    [favouriteToolIds]
  );

  usePageSeo({
    title: 'AgeVersal — Your Age. Your Time. Your Story.',
    description:
      'Calculate your exact age, count down to your next birthday, measure date intervals, and discover life milestones with AgeVersal.',
    canonicalPath: '/',
  });

  return (
    <div>
      {/* HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs font-semibold tracking-wider text-[#B58B4C] dark:text-[#F5C451] text-balance">
              Your Age. Your Time. Your Story.
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              Every Moment Has a Story.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5A5751] dark:text-[#D4CFC2] sm:text-lg">
              Calculate your exact chronological age, count down to upcoming birthdays, measure date and time intervals, and uncover the milestones that mark your life.
            </p>

            <div className="pt-1">
              <HeroSearchBar />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/age-calculator/"
                className="gold-glow-hover inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101521] dark:bg-[#F5C451] px-6 py-3 text-sm font-semibold text-[#F5F5F5] dark:text-[#09090B] hover:bg-[#1B2433] dark:hover:bg-[#FFD86B] active:scale-[0.98] whitespace-nowrap"
              >
                <span>Calculate My Age</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/all-tools/"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-6 py-3 text-sm font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>Explore All Tools</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <CelestialClockVisual />
          </motion.div>
        </div>
      </section>

      {/* POPULAR TOOLS */}
      <section className="border-t border-[#E6E2DA] dark:border-[#F5C451]/14 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-3xl">
                  Popular Calculators
                </h2>
                <p className="mt-1.5 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                  Exact Gregorian calendar tools built for clarity, leap-year accuracy, and instant results.
                </p>
              </div>
              <Link
                to="/all-tools/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B58B4C] dark:text-[#F5C451] hover:underline whitespace-nowrap"
              >
                <span>View All Tools</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {POPULAR_TOOLS.map((tool, index) => (
              <ScrollReveal key={tool.id} delay={index * 0.04}>
                <ToolCard tool={tool} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE CATEGORIES */}
      <section className="border-t border-[#E6E2DA] dark:border-[#F5C451]/14 bg-[#F1EFE9]/65 dark:bg-[#0D0D11]/55 dark:backdrop-blur-md py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-3xl">
                Three Focused Suites
              </h2>
              <p className="mt-1.5 text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                Every tool in AgeVersal is crafted around measuring age, time, and personal milestones with zero clutter.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {TOOL_CATEGORIES.map((cat, idx) => {
              const count = getToolsByCategory(cat.id).length;
              return (
                <ScrollReveal key={cat.id} delay={idx * 0.06}>
                  <Link
                    to={cat.route}
                    className="group gold-glow-hover flex h-full flex-col justify-between rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-6 hover:-translate-y-1 hover:border-[#B58B4C] dark:hover:border-[#F5C451]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F7F3] dark:bg-[#0A0A0D] border border-[#E6E2DA] dark:border-[#2E281C] text-[#B58B4C] dark:text-[#F5C451] transition-colors group-hover:bg-[#B58B4C] group-hover:border-[#B58B4C] group-hover:text-white dark:group-hover:bg-[#F5C451] dark:group-hover:border-[#F5C451] dark:group-hover:text-[#09090B]">
                          <ToolIcon name={cat.iconName} className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#736F67] dark:text-[#9E9889]">
                          {count} {count === 1 ? 'tool' : 'tools'}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-[#191919] dark:text-[#FAF8F2] group-hover:text-[#B58B4C] dark:group-hover:text-[#F5C451] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
                        {cat.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#B58B4C] dark:text-[#F5C451]">
                      <span>Open suite</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECENTLY EXPLORED & SAVED */}
      {recentTools.length > 0 || favouriteTools.length > 0 ? (
        <section className="border-t border-[#E6E2DA] dark:border-[#F5C451]/14 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
            {recentTools.length > 0 ? (
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2]">
                  Recently Explored Tools
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {recentTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            ) : null}

            {favouriteTools.length > 0 ? (
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2]">
                  Saved Favourites
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {favouriteTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
