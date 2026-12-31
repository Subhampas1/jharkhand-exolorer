import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'outlineLight' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'liquid-sheen bg-gradient-to-br from-[#f6dfb8] via-[#e8be82] to-[#c9d9e2] text-[#0c1419] font-semibold shadow-[0_10px_28px_rgba(232,190,130,0.24),inset_0_1px_0_rgba(255,255,255,0.68)] hover:brightness-105',
  secondary:
    'liquid-glass-subtle text-warm-white hover:bg-white/12 hover:border-aqua/45',
  outlineLight:
    'liquid-glass-subtle border border-white/24 text-warm-white hover:bg-white/12 hover:border-aqua/45',
  ghost:
    'bg-transparent text-muted hover:text-warm-white hover:bg-white/8',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-7 text-sm gap-2.5',
};

const baseClasses =
  'inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua/70 disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.98]';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  );
}
