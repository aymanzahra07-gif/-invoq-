import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  success?: boolean;
  prefix?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, success, prefix, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-sm font-medium text-[var(--charcoal-900)]">
            {label}
          </label>
        )}
        <div className="relative">
          {prefix && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--charcoal-600)]">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            className={cn(
              'flex h-10 w-full rounded border bg-[var(--input-background)] px-3 py-2 text-sm transition-colors',
              'placeholder:text-[var(--charcoal-300)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50',
              {
                'border-[var(--border)] focus-visible:ring-[var(--orange-500)]': !error && !success,
                'border-[var(--red-500)] focus-visible:ring-[var(--red-500)]': error,
                'border-[var(--green-500)] focus-visible:ring-[var(--green-500)]': success,
                'pl-8': prefix,
              },
              className
            )}
            {...props}
          />
        </div>
        {helperText && !error && (
          <p className="text-xs text-[var(--charcoal-600)]">{helperText}</p>
        )}
        {error && <p className="text-xs text-[var(--red-500)]">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
