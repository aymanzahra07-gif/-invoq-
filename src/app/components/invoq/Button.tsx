import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-[var(--orange-500)] text-white hover:bg-[var(--orange-400)] active:bg-[var(--orange-500)] shadow-sm':
              variant === 'primary',
            'bg-[var(--cream-base)] text-[var(--charcoal-900)] border-2 border-[var(--orange-500)] hover:bg-[var(--orange-100)] active:bg-[var(--cream-base)]':
              variant === 'secondary',
            'bg-transparent text-[var(--orange-500)] hover:bg-[var(--orange-100)] active:bg-transparent':
              variant === 'ghost',
            'bg-[var(--red-500)] text-white hover:bg-[#C23838] active:bg-[var(--red-500)] shadow-sm':
              variant === 'destructive',
          },
          {
            'h-8 px-3 text-sm': size === 'sm',
            'h-10 px-4 text-base': size === 'md',
            'h-12 px-6 text-lg': size === 'lg',
            'h-10 w-10 p-0': size === 'icon',
          },
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
