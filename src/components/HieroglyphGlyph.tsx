import React, { useEffect, useState } from 'react';

interface HieroglyphGlyphProps {
  glyph: string;
  gardinerCode?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCode?: boolean;
  mirrored?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HieroglyphGlyphProps['size']>, { font: string; svg: string }> = {
  sm: { font: 'text-2xl', svg: 'w-6 h-6' },
  md: { font: 'text-3xl', svg: 'w-8 h-8' },
  lg: { font: 'text-5xl', svg: 'w-12 h-12' },
  xl: { font: 'text-6xl', svg: 'w-16 h-16' },
};

let cachedUnicodeSupport: boolean | null = null;

function detectHieroglyphFontSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return true;
  if (cachedUnicodeSupport !== null) return cachedUnicodeSupport;

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 48;
    const ctx = canvas.getContext('2d');
    if (!ctx) return true;

    const fontStack = "32px 'Noto Sans Egyptian Hieroglyphs', 'Segoe UI Historic', 'Apple Symbols', sans-serif";
    ctx.font = fontStack;
    ctx.textBaseline = 'top';

    ctx.clearRect(0, 0, 48, 48);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('𓋹', 4, 4);
    const sampleA = ctx.getImageData(0, 0, 48, 48).data;

    ctx.clearRect(0, 0, 48, 48);
    ctx.fillText('\u{10FFFF}', 4, 4);
    const sampleNotDef = ctx.getImageData(0, 0, 48, 48).data;

    let diffPixels = 0;
    for (let i = 3; i < sampleA.length; i += 4) {
      if (Math.abs(sampleA[i] - sampleNotDef[i]) > 20) {
        diffPixels += 1;
      }
    }

    const supported = diffPixels > 12;
    if (supported) {
      cachedUnicodeSupport = true;
    }
    return supported;
  } catch {
    return true;
  }
}

function renderFallbackSvg(code: string | undefined, glyph: string, sizeClass: string) {
  const c = (code ?? '').toUpperCase();

  // Hand-crafted crisp vector approximations for Gardiner signs when Unicode font is absent
  let path: React.ReactNode;
  switch (c) {
    case 'S34': // Ankh
      path = (
        <g stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <ellipse cx="16" cy="9" rx="4.5" ry="5.5" />
          <line x1="16" y1="14.5" x2="16" y2="29" />
          <line x1="9" y1="18" x2="23" y2="18" />
        </g>
      );
      break;
    case 'N5': // Sun disk
      path = (
        <g stroke="currentColor" strokeWidth="2.4" fill="none">
          <circle cx="16" cy="16" r="10" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </g>
      );
      break;
    case 'N35': // Water ripple
      path = (
        <polyline
          points="3,17 7,13 11,17 15,13 19,17 23,13 27,17 29,15"
          stroke="currentColor"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case 'N35A': // Three water ripples
      path = (
        <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4,10 8,7 12,10 16,7 20,10 24,7 28,10" />
          <polyline points="4,16 8,13 12,16 16,13 20,16 24,13 28,16" />
          <polyline points="4,22 8,19 12,22 16,19 20,22 24,19 28,22" />
        </g>
      );
      break;
    case 'D21': // Mouth
      path = (
        <path
          d="M4 16 Q16 8 28 16 Q16 24 4 16 Z"
          stroke="currentColor"
          strokeWidth="2.4"
          fill="none"
        />
      );
      break;
    case 'X1': // Bread loaf
      path = (
        <path
          d="M6 21 A10 10 0 0 1 26 21 Z"
          stroke="currentColor"
          strokeWidth="2.4"
          fill="currentColor"
          fillOpacity="0.2"
        />
      );
      break;
    case 'Q3': // Stool
      path = (
        <rect
          x="7"
          y="7"
          width="18"
          height="18"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="2.4"
          fill="currentColor"
          fillOpacity="0.18"
        />
      );
      break;
    case 'O1': // House plan
      path = (
        <path
          d="M6 26 V7 H26 V26 H19 M6 26 H13"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="square"
        />
      );
      break;
    case 'O4': // Reed shelter
      path = (
        <path
          d="M7 25 V8 H24 V24 H13 V14 H19"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="none"
        />
      );
      break;
    case 'AA1': // Sieve disk
      path = (
        <g stroke="currentColor" strokeWidth="2.2" fill="none">
          <circle cx="16" cy="16" r="10" />
          <line x1="7.5" y1="12" x2="24.5" y2="12" />
          <line x1="6.5" y1="16" x2="25.5" y2="16" />
          <line x1="7.5" y1="20" x2="24.5" y2="20" />
        </g>
      );
      break;
    case 'F35': // Nefer
      path = (
        <g stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <line x1="16" y1="5" x2="16" y2="18" />
          <line x1="11" y1="8" x2="21" y2="8" />
          <path d="M16 18 C11 18 10 26 16 28 C22 26 21 18 16 18 Z" fill="currentColor" fillOpacity="0.2" />
        </g>
      );
      break;
    case 'R4': // Hotep
      path = (
        <g stroke="currentColor" strokeWidth="2.3" fill="none" strokeLinecap="round">
          <line x1="5" y1="23" x2="27" y2="23" />
          <path d="M12 23 V14 C12 10 20 10 20 14 V23" fill="currentColor" fillOpacity="0.2" />
        </g>
      );
      break;
    case 'R8': // Netjer pole
      path = (
        <g stroke="currentColor" strokeWidth="2.3" fill="none" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="28" />
          <path d="M12 6 H22 V13 H12" fill="currentColor" fillOpacity="0.25" />
        </g>
      );
      break;
    case 'L1': // Scarab
      path = (
        <g stroke="currentColor" strokeWidth="2.1" fill="none" strokeLinecap="round">
          <ellipse cx="16" cy="16" rx="6" ry="8" fill="currentColor" fillOpacity="0.18" />
          <path d="M10 12 L5 9 M10 16 L4 16 M10 20 L6 24 M22 12 L27 9 M22 16 L28 16 M22 20 L26 24" />
        </g>
      );
      break;
    case 'V28': // Flax wick
      path = (
        <path
          d="M16 5 C11 8 21 12 16 15 C11 18 21 22 16 25 C14 26.5 14 28 16 28"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="none"
          strokeLinecap="round"
        />
      );
      break;
    case 'V31': // Basket
      path = (
        <path
          d="M6 14 H24 A9 9 0 0 1 6 14 Z M24 14 C28 14 28 19 23 19"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="currentColor"
          fillOpacity="0.18"
        />
      );
      break;
    case 'Z1': // Stroke 1
      path = <rect x="14" y="6" width="4" height="20" rx="1" fill="currentColor" />;
      break;
    case 'V20': // Cattle hobble 10
      path = (
        <path
          d="M9 26 V13 A7 7 0 0 1 23 13 V26"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      );
      break;
    case 'V1': // Coil of rope 100
      path = (
        <path
          d="M16 16 C16 14 19 14 19 16 C19 19 13 20 13 16 C13 11 22 10 23 16 C24 23 11 25 9 17"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="none"
          strokeLinecap="round"
        />
      );
      break;
    case 'M12': // Lotus 1000
      path = (
        <g stroke="currentColor" strokeWidth="2.1" fill="none" strokeLinecap="round">
          <path d="M16 27 V14" />
          <path d="M10 14 L16 6 L22 14 Z" fill="currentColor" fillOpacity="0.22" />
          <path d="M10 27 Q16 23 22 27" />
        </g>
      );
      break;
    case 'N29': // Sandy slope
      path = (
        <path
          d="M5 24 L25 10 V24 Z"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="currentColor"
          fillOpacity="0.2"
        />
      );
      break;
    case 'N37': // Pool
      path = (
        <rect
          x="5"
          y="11"
          width="22"
          height="10"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="currentColor"
          fillOpacity="0.2"
        />
      );
      break;
    case 'D36': // Forearm
      path = (
        <path
          d="M6 12 V20 H24 L27 17"
          stroke="currentColor"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    case 'D46': // Hand
      path = (
        <path
          d="M7 18 H24 C27 18 27 14 23 14 H16 L13 11"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      );
      break;
    case 'D58': // Leg & foot
      path = (
        <path
          d="M12 6 V23 H24"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
      break;
    default:
      // Graceful monumental emblem fallback showing code or unicode glyph container
      path = (
        <g>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="currentColor"
            fontFamily="JetBrains Mono, monospace"
          >
            {code ? c.slice(0, 4) : glyph.slice(0, 2)}
          </text>
        </g>
      );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className={`${sizeClass} inline-block shrink-0`}
      aria-label={code ? `Hieroglyph ${code}` : 'Hieroglyph symbol'}
      role="img"
    >
      {path}
    </svg>
  );
}

export const HieroglyphGlyph: React.FC<HieroglyphGlyphProps> = ({
  glyph,
  gardinerCode,
  size = 'lg',
  showCode = false,
  mirrored = false,
  className = '',
}) => {
  const [unicodeSupported, setUnicodeSupported] = useState<boolean>(() => detectHieroglyphFontSupport());

  useEffect(() => {
    let active = true;
    const recheck = () => {
      if (!active) return;
      cachedUnicodeSupport = null;
      setUnicodeSupported(detectHieroglyphFontSupport());
    };

    recheck();
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(recheck).catch(() => {});
    }
    return () => {
      active = false;
    };
  }, []);

  const sizeCfg = SIZE_CLASSES[size];
  const canUseSvgFallback = Boolean(gardinerCode) && !unicodeSupported && [...glyph].length === 1;

  return (
    <span className={`inline-flex flex-col items-center justify-center select-none ${className}`}>
      {canUseSvgFallback ? (
        <span style={mirrored ? { transform: 'scaleX(-1)' } : undefined} className="inline-flex items-center justify-center">
          {renderFallbackSvg(gardinerCode, glyph, sizeCfg.svg)}
        </span>
      ) : (
        <span
          className={`font-hieroglyph inline-block ${sizeCfg.font}`}
          style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
          dir="ltr"
        >
          {glyph}
        </span>
      )}
      {showCode && gardinerCode && (
        <span className="mt-1 font-mono-num text-[10px] tracking-wider text-[#BCAE93]">
          {gardinerCode}
        </span>
      )}
    </span>
  );
};
