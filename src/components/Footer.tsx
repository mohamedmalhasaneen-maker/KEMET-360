import React from 'react';
import { Sparkles, EyeOff, SlidersHorizontal, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRIMARY_NAV, SECONDARY_NAV, UI_COPY } from '../i18n/translations';
import type { QualityTier } from '../three/modelRegistry';
import { PWAInstallButton } from './PWAInstallButton';
import { WingedSolarEmblem } from './PharaonicDecor';

const QUALITY_OPTIONS: Array<{ id: QualityTier; ar: string; en: string }> = [
  { id: 'auto', ar: 'تلقائي', en: 'Auto' },
  { id: 'high', ar: 'عالية', en: 'High' },
  { id: 'balanced', ar: 'متوازنة', en: 'Balanced' },
  { id: 'lite', ar: 'خفيفة', en: 'Lite' },
];

export const Footer: React.FC = () => {
  const {
    lang,
    navigate,
    reducedMotion,
    toggleReducedMotion,
    qualityTier,
    setQualityTier,
    setExplore3D,
  } = useApp();

  return (
    <footer className="border-t border-[#D4AF37]/30 bg-[#06080E]/95 text-[#BCAE93]">
      <div className="kemet-frieze-line" aria-hidden="true" />
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl font-bold tracking-wider bg-gradient-to-r from-[#FFF0B8] via-[#E5C158] to-[#C69B2B] bg-clip-text text-transparent">
              {UI_COPY.brand}
            </span>
            <WingedSolarEmblem className="w-16 h-5 opacity-85" />
          </div>
          <p className="text-sm leading-relaxed max-w-sm">
            {UI_COPY.footer.tagline[lang]}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <PWAInstallButton />
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setExplore3D(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2DD4BF]/35 bg-[#0D1622] px-3 py-1.5 text-xs font-medium text-[#2DD4BF] hover:border-[#2DD4BF] transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'استكشاف المعبد 3D' : 'Explore 3D Scene'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/30 bg-[#0D111A] px-3 py-1.5 text-xs font-medium text-[#D9CEB8] hover:border-[#E5C158] hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              {reducedMotion ? (
                <Sparkles className="w-3.5 h-3.5 text-[#E5C158]" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
              )}
              <span>
                {reducedMotion
                  ? lang === 'ar'
                    ? 'تفعيل المشهد 3D الكامل'
                    : 'Enable Full 3D Scene'
                  : lang === 'ar'
                    ? 'وضع تقليل الحركة والخفة'
                    : 'Reduced Motion / Lite Mode'}
              </span>
            </button>
          </div>

          {!reducedMotion && (
            <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="inline-flex items-center gap-1 text-[#9C8F77] me-1">
                <SlidersHorizontal className="w-3 h-3 text-[#D4AF37]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'جودة 3D:' : '3D Quality:'}</span>
              </span>
              {QUALITY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setQualityTier(opt.id)}
                  className={`rounded-md px-2 py-1 border transition-colors cursor-pointer ${
                    qualityTier === opt.id
                      ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#E5C158] font-semibold'
                      : 'border-white/10 bg-white/5 text-[#BCAE93] hover:text-[#F5EFE2]'
                  }`}
                >
                  {opt[lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#E5C158]">
            {lang === 'ar' ? 'الأقسام الرئيسية' : 'Core Portals'}
          </h3>
          <ul className="space-y-2 text-sm">
            {PRIMARY_NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  {item.label[lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#E5C158]">
            {lang === 'ar' ? 'الموسوعات والتجارب' : 'Encyclopedias & Quests'}
          </h3>
          <ul className="space-y-2 text-sm">
            {SECONDARY_NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  {item.label[lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#D4AF37]/15">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E826D]">
          <span>{UI_COPY.footer.copyright[lang]}</span>
          <span>
            {lang === 'ar'
              ? 'محتوى تاريخي موثق · تجربة معمارية ثلاثية الأبعاد'
              : 'Verified Historical Content · Interactive 3D Heritage Experience'}
          </span>
        </div>
      </div>
    </footer>
  );
};
