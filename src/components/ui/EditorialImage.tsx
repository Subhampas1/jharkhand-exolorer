import { useEffect, useState } from 'react';
import { Mountain } from 'lucide-react';
import { cn } from '../../lib/utils';

interface EditorialImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  fallbackSrc,
  alt,
  className,
  fallbackLabel,
  loading = 'lazy',
}: EditorialImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [src, fallbackSrc]);

  const activeSrc =
    stage === 'primary' ? src : stage === 'fallback' && fallbackSrc ? fallbackSrc : null;

  if (!activeSrc || stage === 'empty') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center bg-gradient-to-br from-forest-900 via-[#2a4236] to-slate-blue text-[#faf8f4]/80 p-6 text-center',
          className,
        )}
      >
        <Mountain className="h-8 w-8 mb-2 opacity-70" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs tracking-wide">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
          setStage('fallback');
        } else {
          setStage('empty');
        }
      }}
      className={cn('object-cover', className)}
    />
  );
}
