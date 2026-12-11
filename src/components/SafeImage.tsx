import React, { useEffect, useMemo, useState } from 'react';
import type { UnifiedMediaAsset } from '../types';
import { logImageLoadError, resolveSafeImageUrl } from '../utils/imageRegistry';

interface SafeImageProps {
  src?: string;
  fallbackSrc?: string;
  media?: UnifiedMediaAsset;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackNotice?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  contextLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  fallbackSrc,
  media,
  alt,
  className = '',
  fallbackLabel,
  fallbackNotice,
  style,
  priority = false,
  contextLabel,
}) => {
  const primaryCandidate = useMemo(
    () => resolveSafeImageUrl(src ?? media?.imageUrl, fallbackSrc ?? media?.fallbackUrl ?? media?.thumbnailUrl),
    [src, fallbackSrc, media],
  );

  const secondaryCandidate = useMemo(() => {
    const altCandidate = resolveSafeImageUrl(
      fallbackSrc ?? media?.fallbackUrl ?? media?.thumbnailUrl,
    );
    return altCandidate && altCandidate !== primaryCandidate ? altCandidate : undefined;
  }, [fallbackSrc, media, primaryCandidate]);

  const [activeSrc, setActiveSrc] = useState<string | undefined>(primaryCandidate);
  const [triedSecondary, setTriedSecondary] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setActiveSrc(primaryCandidate);
    setTriedSecondary(false);
    setFailed(false);
    setLoaded(false);
  }, [primaryCandidate]);

  const handleError = () => {
    if (activeSrc) {
      logImageLoadError(activeSrc, contextLabel || alt, !triedSecondary ? secondaryCandidate : undefined);
    }
    if (!triedSecondary && secondaryCandidate) {
      setTriedSecondary(true);
      setActiveSrc(secondaryCandidate);
      setLoaded(false);
      return;
    }
    setFailed(true);
  };

  if (!activeSrc || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#161B26] via-[#11151E] to-[#1D2435] border border-[#D4AF37]/25 text-center p-4 min-h-[120px] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-8 h-8 text-[#D4AF37]/75 mb-1.5 shrink-0"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 8L56 50H8L32 8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M32 8V50" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          <circle cx="32" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-xs font-semibold text-[#E5C158] max-w-[26ch] leading-snug">
          {fallbackLabel || alt}
        </span>
        {fallbackNotice && (
          <span className="mt-1 text-[11px] text-[#BCAE93] max-w-[32ch] leading-relaxed">
            {fallbackNotice}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0D1017]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#131823] via-[#1A2130] to-[#11151E]"
        />
      )}
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        style={style}
      />
    </div>
  );
};
