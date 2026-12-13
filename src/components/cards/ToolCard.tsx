import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ToolRegistryItem } from '../../data/toolsRegistry';
import { ToolIcon } from '../ui/ToolIcon';

interface ToolCardProps {
  tool: ToolRegistryItem;
  showCategory?: boolean;
}

export function ToolCard({ tool, showCategory = true }: ToolCardProps) {
  return (
    <Link
      to={tool.route}
      className="group gold-glow-hover flex h-full flex-col justify-between rounded-2xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] p-5 hover:-translate-y-1 hover:border-[#B58B4C] dark:hover:border-[#F5C451] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B4C] dark:focus-visible:ring-[#F5C451]"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F7F3] dark:bg-[#0A0A0D] border border-[#E6E2DA]/80 dark:border-[#2E281C] text-[#B58B4C] dark:text-[#F5C451] transition-all duration-200 group-hover:bg-[#B58B4C] group-hover:border-[#B58B4C] group-hover:text-[#FFFFFF] dark:group-hover:bg-[#F5C451] dark:group-hover:border-[#F5C451] dark:group-hover:text-[#09090B]">
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </div>
          <ArrowUpRight
            className="h-4 w-4 text-[#736F67] dark:text-[#9E9889] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B58B4C] dark:group-hover:text-[#F5C451]"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-4 text-base font-semibold text-[#191919] dark:text-[#FAF8F2] group-hover:text-[#B58B4C] dark:group-hover:text-[#F5C451] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
          {tool.description}
        </p>
      </div>

      {showCategory ? (
        <div className="mt-4 flex items-center gap-1.5 border-t border-[#E6E2DA]/80 dark:border-[#2E281C]/85 pt-3 text-xs text-[#736F67] dark:text-[#9E9889]">
          <span>{tool.categoryLabel}</span>
        </div>
      ) : null}
    </Link>
  );
}
