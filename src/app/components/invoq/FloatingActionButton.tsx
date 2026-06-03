import { ButtonHTMLAttributes, forwardRef } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface FloatingActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
}

export const FloatingActionButton = forwardRef<HTMLButtonElement, FloatingActionButtonProps>(
  ({ className, icon, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[var(--orange-500)] text-white shadow-lg hover:bg-[var(--orange-400)] active:scale-95 transition-all duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--orange-500)] focus-visible:ring-offset-2',
          className
        )}
        {...props}
      >
        {icon || <Plus className="h-6 w-6" />}
      </button>
    );
  }
);

FloatingActionButton.displayName = 'FloatingActionButton';
