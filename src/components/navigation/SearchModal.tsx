import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { searchTools, ToolRegistryItem } from '../../data/toolsRegistry';
import { ToolIcon } from '../ui/ToolIcon';

export function HeroSearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => searchTools(query).slice(0, 7), [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSelect = (tool: ToolRegistryItem) => {
    setOpen(false);
    setQuery('');
    navigate(tool.route);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-4 h-4 w-4 text-[#736F67] dark:text-[#9E9889]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          aria-label="Search age, birthday, date, or milestone calculators"
          aria-expanded={open}
          aria-controls="hero-search-results"
          placeholder="Search age, birthday countdown, date difference, milestones..."
          className="w-full min-h-[52px] rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] pl-11 pr-10 py-3 text-sm text-[#191919] dark:text-[#FAF8F2] placeholder:text-[#736F67] dark:placeholder:text-[#9E9889] transition-all focus:border-[#B58B4C] dark:focus:border-[#F5C451] focus:outline-none focus:ring-2 focus:ring-[#B58B4C]/30 dark:focus:ring-[#F5C451]/30 shadow-xs"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search query"
            className="absolute right-3 rounded-md p-1 text-[#736F67] dark:text-[#9E9889] hover:text-[#191919] dark:hover:text-[#FAF8F2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="hero-search-results"
            role="listbox"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] shadow-xl"
          >
            {results.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                No calculators matched “{query}”. Try Age, Birthday, Date Difference, Business Days, or Life Statistics.
              </div>
            ) : (
              <ul className="divide-y divide-[#E6E2DA]/70 dark:divide-[#2E281C]/70">
                {results.map((tool, idx) => (
                  <li key={tool.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={idx === activeIndex}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(tool)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        idx === activeIndex
                          ? 'bg-[#F8F7F3] dark:bg-[#0A0A0D]/85'
                          : 'hover:bg-[#F8F7F3]/70 dark:hover:bg-[#0A0A0D]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1EFE9] dark:bg-[#0A0A0D] text-[#B58B4C] dark:text-[#F5C451]">
                          <ToolIcon name={tool.iconName} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
                            {tool.name}
                          </p>
                          <p className="truncate text-xs text-[#736F67] dark:text-[#9E9889]">
                            {tool.categoryLabel} · {tool.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#B58B4C] dark:text-[#F5C451]"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query).slice(0, 10), [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [open, onClose]);

  const handleSelect = (tool: ToolRegistryItem) => {
    onClose();
    navigate(tool.route);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search calculators"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#101521]/60 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E6E2DA] dark:border-[#2E281C] px-4 py-3.5">
              <Search
                className="h-4 w-4 text-[#B58B4C] dark:text-[#F5C451]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search age, birthday, date, or milestone calculators..."
                className="w-full bg-transparent text-sm text-[#191919] dark:text-[#FAF8F2] placeholder:text-[#736F67] dark:placeholder:text-[#9E9889] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-[#736F67] dark:text-[#9E9889] hover:bg-[#F8F7F3] dark:hover:bg-[#0A0A0D] hover:text-[#191919] dark:hover:text-[#FAF8F2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-[#5A5751] dark:text-[#D4CFC2]">
                  No matching age, birthday, or date calculators found for “{query}”.
                </div>
              ) : (
                <ul className="divide-y divide-[#E6E2DA]/70 dark:divide-[#2E281C]/70">
                  {results.map((tool, idx) => (
                    <li key={tool.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleSelect(tool)}
                        className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                          idx === activeIndex
                            ? 'bg-[#F8F7F3] dark:bg-[#0A0A0D]/85'
                            : 'hover:bg-[#F8F7F3]/70 dark:hover:bg-[#0A0A0D]/60'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1EFE9] dark:bg-[#0A0A0D] text-[#B58B4C] dark:text-[#F5C451]">
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
                              {tool.name}
                            </p>
                            <p className="truncate text-xs text-[#736F67] dark:text-[#9E9889]">
                              {tool.categoryLabel}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#B58B4C] dark:text-[#F5C451]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
