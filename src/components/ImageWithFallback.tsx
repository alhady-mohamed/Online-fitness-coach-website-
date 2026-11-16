import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

/**
 * Resilient image component that displays a clean domain-matched fallback
 * container if an asset fails to load, preventing broken image icons.
 */
export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#162033] via-[#0f172a] to-[#090e1a] border border-white/10 text-slate-400 p-6 text-center ${className}`}
      >
        <Dumbbell className="w-8 h-8 text-[#22c55e]/80" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-slate-300">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
