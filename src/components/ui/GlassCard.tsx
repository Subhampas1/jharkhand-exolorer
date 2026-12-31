import { type HTMLAttributes, type MouseEvent } from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'strong' | 'subtle';
}

/**
 * Interactive liquid-glass surface with cursor-tracking specular refraction.
 */
export function GlassCard({
  variant = 'default',
  className,
  onMouseMove,
  children,
  ...props
}: GlassCardProps) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    event.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
    onMouseMove?.(event);
  };

  return (
    <div
      onMouseMove={handleMove}
      className={cn(
        'liquid-specular rounded-3xl transition-transform duration-300 ease-out',
        variant === 'strong'
          ? 'liquid-glass-strong'
          : variant === 'subtle'
            ? 'liquid-glass-subtle'
            : 'liquid-glass',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
