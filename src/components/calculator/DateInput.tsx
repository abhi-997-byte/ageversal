import { useId } from 'react';
import { formatIndianDate, parseCivilDate } from '../../lib/calculations/civilDate';

interface DateInputProps {
  label: string;
  value: string; // YYYY-MM-DD
  onChange: (isoDate: string) => void;
  min?: string;
  max?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export function DateInput({
  label,
  value,
  onChange,
  min,
  max,
  helperText,
  error,
  required = false,
}: DateInputProps) {
  const id = useId();
  const parsed = parseCivilDate(value);

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-medium text-[#191919] dark:text-[#FAF8F2]">
          {label}
          {required ? <span className="ml-0.5 text-[#B58B4C] dark:text-[#F5C451]">*</span> : null}
        </label>
        {parsed ? (
          <span className="font-mono text-xs tabular-nums text-[#736F67] dark:text-[#9E9889]">
            {formatIndianDate(parsed)}
          </span>
        ) : null}
      </div>
      <input
        id={id}
        type="date"
        value={value}
        min={min}
        max={max}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm tabular-nums transition-colors bg-[#F8F7F3] dark:bg-[#0A0A0D] text-[#191919] dark:text-[#FAF8F2] focus:outline-none focus:ring-2 focus:ring-[#B58B4C]/40 dark:focus:ring-[#F5C451]/40 ${
          error
            ? 'border-red-500 dark:border-red-500'
            : 'border-[#E6E2DA] dark:border-[#2E281C] focus:border-[#B58B4C] dark:focus:border-[#F5C451]'
        }`}
      />
      {error ? (
        <p className="text-xs text-red-700 dark:text-red-400">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-[#736F67] dark:text-[#9E9889]">{helperText}</p>
      ) : null}
    </div>
  );
}
