import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type StatusTone = 'neutral' | 'success' | 'warning' | 'error';

const toneClasses: Record<StatusTone, string> = {
  neutral: 'border-border-subtle bg-bg-secondary text-muted',
  success: 'border-success/40 bg-success/10 text-success',
  warning: 'border-warning/40 bg-warning/10 text-warning',
  error: 'border-error/40 bg-error/10 text-error',
};

interface StatusNoticeProps {
  tone?: StatusTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function StatusNotice({
  tone = 'neutral',
  title,
  children,
  className,
}: StatusNoticeProps) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-sm border p-4 text-xs leading-relaxed',
        toneClasses[tone],
        className,
      )}
    >
      {title && <p className="mb-1 font-semibold text-warm-white">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
