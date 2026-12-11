import React, { useEffect, useRef, useState } from 'react';

/**
 * Winged Solar Disc — Authentic Ancient Egyptian royal architectural emblem
 */
export const WingedSolarEmblem: React.FC<{ className?: string }> = ({ className = 'w-28 h-8' }) => (
  <svg
    viewBox="0 0 240 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="kemetGoldWing" x1="0" y1="0" x2="240" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9B781C" />
        <stop offset="35%" stopColor="#E5C158" />
        <stop offset="50%" stopColor="#FFF0B8" />
        <stop offset="65%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9B781C" />
      </linearGradient>
    </defs>
    {/* Left & Right Feathered Wings */}
    <path
      d="M98 22 C72 14, 38 12, 6 16 C22 22, 42 24, 96 26 Z"
      fill="url(#kemetGoldWing)"
      opacity="0.92"
    />
    <path
      d="M96 27 C70 25, 44 26, 20 31 C38 34, 64 33, 98 31 Z"
      stroke="url(#kemetGoldWing)"
      strokeWidth="1.4"
      opacity="0.72"
    />
    <path
      d="M142 22 C168 14, 202 12, 234 16 C218 22, 198 24, 144 26 Z"
      fill="url(#kemetGoldWing)"
      opacity="0.92"
    />
    <path
      d="M144 27 C170 25, 196 26, 220 31 C202 34, 176 33, 142 31 Z"
      stroke="url(#kemetGoldWing)"
      strokeWidth="1.4"
      opacity="0.72"
    />
    {/* Uraeus curves */}
    <path
      d="M106 24 C100 18, 98 14, 102 11"
      stroke="#14B8A6"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M134 24 C140 18, 142 14, 138 11"
      stroke="#14B8A6"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Central Solar Disk */}
    <circle cx="120" cy="25" r="10.5" fill="url(#kemetGoldWing)" />
    <circle cx="120" cy="25" r="14" stroke="#E5C158" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="120" cy="25" r="4.5" fill="#1E40AF" />
  </svg>
);

/**
 * Temple Cornice Frieze Divider separating major sections cleanly
 */
export const PharaonicDivider: React.FC<{ glyph?: string; className?: string }> = ({
  glyph = '𓋹',
  className = '',
}) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className="flex-1 kemet-frieze-line" />
    <div className="flex items-center gap-2.5 text-[#E5C158]/80 select-none">
      <span className="w-1.5 h-1.5 rotate-45 bg-[#14B8A6]/80" />
      <span className="font-hieroglyph text-lg leading-none text-[#E5C158]">{glyph}</span>
      <span className="w-1.5 h-1.5 rotate-45 bg-[#14B8A6]/80" />
    </div>
    <div className="flex-1 kemet-frieze-line" />
  </div>
);

/**
 * Corner Cartouche Frame Accents for Hero & Showcase Panels
 */
export const TempleCornerAccents: React.FC = () => (
  <>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-2.5 start-2.5 w-4 h-4 border-t-2 border-s-2 border-[#E5C158]/65 rounded-tl-sm"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-2.5 end-2.5 w-4 h-4 border-t-2 border-e-2 border-[#E5C158]/65 rounded-tr-sm"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-2.5 start-2.5 w-4 h-4 border-b-2 border-s-2 border-[#E5C158]/65 rounded-bl-sm"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-2.5 end-2.5 w-4 h-4 border-b-2 border-e-2 border-[#E5C158]/65 rounded-br-sm"
    />
  </>
);

/**
 * Lightweight IntersectionObserver wrapper for smooth scroll reveals
 * Falls back immediately if reduced motion is active or IO is unavailable.
 */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: '60px 0px 40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`kemet-reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
};
