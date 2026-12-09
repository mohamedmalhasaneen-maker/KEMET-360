import React, { useEffect, useState } from 'react';

interface IntroSplashProps {
  lang: 'ar' | 'en';
  onComplete: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ lang, onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setFading(true), 1200);
    const t2 = window.setTimeout(() => onComplete(), 1650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07090D] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="EGYPT 360 Welcome"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <svg
          className="w-20 h-20 text-[#D4AF37]"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          <path d="M40 14L64 56H16L40 14Z" stroke="currentColor" strokeWidth="2" />
          <circle cx="40" cy="34" r="6" stroke="#3B82F6" strokeWidth="2" />
          <path d="M26 56H54" stroke="currentColor" strokeWidth="2" />
        </svg>
        <div className="space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-wider text-[#E5C158]">
            EGYPT 360
          </h1>
          <p className="text-sm sm:text-base text-[#C9B186]">
            {lang === 'ar'
              ? 'بوابتك الرقمية لاكتشاف الحضارة المصرية'
              : 'Your Digital Gateway to Egyptian Civilization'}
          </p>
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="mt-2 rounded-lg border border-[#D4AF37]/40 px-4 py-1.5 text-xs font-medium text-[#E5C158] hover:bg-[#D4AF37]/15 transition-colors"
        >
          {lang === 'ar' ? 'تخطي المقدمة' : 'Enter Platform'}
        </button>
      </div>
    </div>
  );
};
