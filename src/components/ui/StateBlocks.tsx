import { AlertCircle, Info, Loader2 } from 'lucide-react';

export function LoadingState({ message = 'Calculating...' }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-5 py-6 text-sm text-[#5A5751] dark:text-[#D4CFC2]"
    >
      <Loader2 className="h-4 w-4 animate-spin text-[#B58B4C] dark:text-[#F5C451]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-300 dark:border-red-800/80 bg-red-50 dark:bg-red-950/45 px-4 py-3.5 text-sm text-red-800 dark:text-red-200"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-6 py-10 text-center">
      <p className="font-medium text-[#191919] dark:text-[#FAF8F2]">{title}</p>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5A5751] dark:text-[#D4CFC2]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function DisclaimerNote({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] dark:border-[#2E281C] bg-[#FFFFFF] dark:bg-[#121215] px-4 py-3.5 text-xs leading-relaxed text-[#5A5751] dark:text-[#D4CFC2]">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B4C] dark:text-[#F5C451]" aria-hidden="true" />
      <div>
        <span className="font-semibold text-[#191919] dark:text-[#FAF8F2]">{title}: </span>
        <span>{text}</span>
      </div>
    </div>
  );
}
