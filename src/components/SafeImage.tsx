import React, { useEffect, useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackNotice?: string;
  style?: React.CSSProperties;
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackNotice,
  style,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#161B26] via-[#11151E] to-[#1D2435] border border-[#D4AF37]/25 text-center p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 text-[#D4AF37]/75 mb-2 shrink-0"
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
          <span className="mt-1.5 text-[11px] text-[#BCAE93] max-w-[32ch] leading-relaxed">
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
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        style={style}
      />
    </div>
  );
};
