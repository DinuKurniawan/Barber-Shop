import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className,
  href,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-body font-semibold tracking-wide transition-all duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary:
      'bg-primary text-dark hover:bg-[#d4b55a] hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]',
    secondary:
      'bg-surface text-body border border-muted/30 hover:border-primary/50 hover:text-primary active:scale-[0.98]',
    outline:
      'border-2 border-primary text-primary hover:bg-primary hover:text-dark active:scale-[0.98]',
    ghost:
      'text-body hover:text-primary hover:bg-white/5 active:scale-[0.98]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} suppressHydrationWarning {...props}>
      {children}
    </button>
  );
};

export default Button;
