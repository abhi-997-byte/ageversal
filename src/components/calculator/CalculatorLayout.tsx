import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Check, ChevronDown, ChevronRight, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { getRelatedTools } from '../../data/toolsRegistry';
import { ToolCard } from '../cards/ToolCard';
import { usePageSeo } from '../../hooks/usePageSeo';
import { ScrollReveal } from '../ui/MotionPrimitives';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface CalculatorLayoutProps {
  toolId: string;
  title: string;
  subtitle: string;
  seoTitle?: string;
  seoDescription?: string;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
  copyText?: string;
  faqs?: FaqItem[];
  methodologyNote?: string;
  isFavourite?: boolean;
  onToggleFavourite?: () => void;
  onVisit?: (toolId: string) => void;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#736F67] dark:text-[#9E9889]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {index > 0 ? <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" /> : null}
              {isLast ? (
                <span className="font-medium text-[#191919] dark:text-[#FAF8F2]" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function FAQSection({
  items,
  heading = 'Frequently Asked Questions',
}: {
  items: FaqItem[];
  heading?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <ScrollReveal>
      <section className="mt-16 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-12">
        <h2 className="text-xl font-semibold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-2xl">
          {heading}
        </h2>
        <div className="mt-6 divide-y divide-[#E6E2DA] dark:divide-[#2E281C] border-y border-[#E6E2DA] dark:border-[#2E281C]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-[#191919] dark:text-[#FAF8F2] hover:text-[#B58B4C] dark:hover:text-[#F5C451] transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#736F67] dark:text-[#9E9889] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B58B4C] dark:text-[#F5C451]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div className="pb-4 pr-8 text-sm leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </ScrollReveal>
  );
}

export function CalculatorLayout({
  toolId,
  title,
  subtitle,
  seoTitle,
  seoDescription,
  breadcrumbs,
  children,
  copyText,
  faqs,
  methodologyNote,
  isFavourite = false,
  onToggleFavourite,
  onVisit,
}: CalculatorLayoutProps) {
  const [copied, setCopied] = useState(false);
  const relatedTools = getRelatedTools(toolId, 4);

  usePageSeo({
    title: seoTitle ?? `${title} — AgeVersal`,
    description: seoDescription ?? subtitle,
    breadcrumbs,
    faqs,
  });

  useEffect(() => {
    onVisit?.(toolId);
  }, [toolId, onVisit]);

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      <Breadcrumbs items={breadcrumbs} />

      <header className="flex flex-col gap-4 border-b border-[#E6E2DA] dark:border-[#2E281C] pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {copyText ? (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-3.5 py-2 text-xs font-medium text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451] transition-all active:scale-95 whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#B58B4C] dark:text-[#F5C451]" aria-hidden="true" />
                  <span>Copy Result</span>
                </>
              )}
            </button>
          ) : null}

          {onToggleFavourite ? (
            <button
              type="button"
              onClick={onToggleFavourite}
              aria-pressed={isFavourite}
              aria-label={isFavourite ? `Remove ${title} from saved tools` : `Save ${title} to favourites`}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all active:scale-95 whitespace-nowrap shrink-0 ${
                isFavourite
                  ? 'border-[#B58B4C] dark:border-[#F5C451] bg-[#B58B4C]/15 dark:bg-[#F5C451]/15 text-[#8A652D] dark:text-[#FFE28A]'
                  : 'border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] text-[#191919] dark:text-[#FAF8F2] hover:border-[#B58B4C] dark:hover:border-[#F5C451]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isFavourite ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{isFavourite ? 'Saved' : 'Save'}</span>
            </button>
          ) : null}
        </div>
      </header>

      <div className="mt-8">{children}</div>

      {methodologyNote ? (
        <div className="mt-10 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-5 py-4 text-xs leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
          <span className="font-semibold text-[#191919] dark:text-[#FAF8F2]">Calculation method: </span>
          {methodologyNote}
        </div>
      ) : null}

      {faqs && faqs.length > 0 ? <FAQSection items={faqs} /> : null}

      {relatedTools.length > 0 ? (
        <ScrollReveal>
          <section className="mt-16 border-t border-[#E6E2DA] dark:border-[#2E281C] pt-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight text-[#191919] dark:text-[#FAF8F2]">
                Related Tools
              </h2>
              <Link
                to="/all-tools/"
                className="text-sm font-medium text-[#B58B4C] dark:text-[#F5C451] hover:underline whitespace-nowrap"
              >
                Browse all tools
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        </ScrollReveal>
      ) : null}
    </motion.div>
  );
}
