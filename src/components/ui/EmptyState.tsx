import type { ReactNode } from 'react';
import { Compass } from 'lucide-react';
import { cn } from '../../lib/utils';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-sm border border-border-subtle bg-bg-secondary px-6 py-14 text-center',
        className,
      )}
    >
      <Compass className="h-7 w-7 text-accent/80 mb-3" strokeWidth={1.5} aria-hidden="true" />
      <h3 className="font-heading text-base font-semibold text-warm-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
