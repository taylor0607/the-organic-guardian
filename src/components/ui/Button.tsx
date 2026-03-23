import React from 'react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'organic-gradient text-on-primary shadow-lg shadow-primary/20 hover:opacity-90',
      secondary: 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80',
      tertiary: 'bg-tertiary-container text-on-tertiary-container hover:bg-tertiary-container/80',
      ghost: 'bg-transparent text-on-surface hover:bg-surface-container-low',
    };

    const sizes = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-8 py-4 text-sm font-bold',
      lg: 'px-10 py-5 text-lg font-bold',
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'rounded-full transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
