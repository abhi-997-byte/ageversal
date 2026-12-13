import { useEffect, useMemo, useState } from 'react';
import {
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  ToolCategoryId,
  getToolsByCategory,
} from '../data/toolsRegistry';
import { ToolCard } from '../components/cards/ToolCard';
import { Breadcrumbs } from '../components/calculator/CalculatorLayout';
import { ScrollReveal } from '../components/ui/MotionPrimitives';
import { usePageSeo } from '../hooks/usePageSeo';

interface CategoryPageProps {
  categoryId: ToolCategoryId | 'all';
}

export function CategoryPage({ categoryId }: CategoryPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<ToolCategoryId | 'all'>(categoryId);

  useEffect(() => {
    setSelectedFilter(categoryId);
  }, [categoryId]);

  const activeCategory =
    categoryId === 'all' ? null : TOOL_CATEGORIES.find((c) => c.id === categoryId);

  const displayedTools = useMemo(() => {
    if (categoryId === 'all') {
      return selectedFilter === 'all' ? TOOLS_REGISTRY : getToolsByCategory(selectedFilter);
    }
    return getToolsByCategory(categoryId);
  }, [categoryId, selectedFilter]);

  const title = activeCategory ? activeCategory.name : 'All Tools';
  const description = activeCategory
    ? activeCategory.description
    : 'Browse every AgeVersal calculator across Age & Birthday, Date & Time, and Life & Milestones.';

  usePageSeo({
    title: `${title} — AgeVersal`,
    description,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: title, path: activeCategory?.route ?? '/all-tools/' },
    ],
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: title, path: activeCategory?.route ?? '/all-tools/' },
        ]}
      />

      <header className="border-b border-[#E6E2DA] dark:border-[#2E281C] pb-7">
        <p className="text-xs font-semibold tracking-wider text-[#B58B4C] dark:text-[#F5C451]">
          AgeVersal Suite
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#191919] dark:text-[#FAF8F2] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
          {description}
        </p>
      </header>

      {categoryId === 'all' ? (
        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
            className={`min-h-[40px] rounded-xl px-4 py-1.5 text-xs font-semibold transition-all whitespace-nowrap active:scale-95 ${
              selectedFilter === 'all'
                ? 'bg-[#101521] text-[#F5F5F5] dark:bg-[#F5C451] dark:text-[#09090B]'
                : 'border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] text-[#5A5751] dark:text-[#D4CFC2] hover:border-[#B58B4C] dark:hover:border-[#F5C451]'
            }`}
          >
            All ({TOOLS_REGISTRY.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedFilter === cat.id}
              onClick={() => setSelectedFilter(cat.id)}
              className={`min-h-[40px] rounded-xl px-4 py-1.5 text-xs font-semibold transition-all whitespace-nowrap active:scale-95 ${
                selectedFilter === cat.id
                  ? 'bg-[#101521] text-[#F5F5F5] dark:bg-[#F5C451] dark:text-[#09090B]'
                  : 'border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] text-[#5A5751] dark:text-[#D4CFC2] hover:border-[#B58B4C] dark:hover:border-[#F5C451]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {displayedTools.map((tool, idx) => (
          <ScrollReveal key={tool.id} delay={idx * 0.03}>
            <ToolCard tool={tool} showCategory={categoryId === 'all'} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
