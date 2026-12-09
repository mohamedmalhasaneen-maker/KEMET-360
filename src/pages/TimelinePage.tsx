import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ZoomIn, ZoomOut } from 'lucide-react';
import { ERAS } from '../data/eras';
import { HISTORICAL_FIGURES } from '../data/figures';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

export const TimelinePage: React.FC = () => {
  const { lang, selectedEraId, setSelectedEraId, navigate } = useApp();
  const [zoom, setZoom] = useState(1);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const activeEra = useMemo(
    () => ERAS.find((e) => e.id === selectedEraId) ?? ERAS[0],
    [selectedEraId],
  );

  const relatedFigures = useMemo(
    () => HISTORICAL_FIGURES.filter((f) => f.eraId === activeEra.id),
    [activeEra.id],
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'الخط الزمني الذكي للحضارة المصرية' : 'Interactive Historical Timeline'}
          </h1>
          <p className="text-sm text-[#BCAE93]">
            {lang === 'ar'
              ? 'تنقل عبر سبعة آلاف عام من 5500 ق.م حتى العصر الحاضر، واضغط على أي فترة لاستكشاف تفاصيلها.'
              : 'Navigate seven millennia from 5500 BCE to the present. Zoom and select any period for detailed dossiers.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
            aria-label={lang === 'ar' ? 'تصغير الخط الزمني' : 'Zoom out timeline'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151E] px-3 py-2 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
            <span>-</span>
          </button>
          <span className="font-mono-num text-xs text-[#E5C158] px-2">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))))}
            aria-label={lang === 'ar' ? 'تكبير الخط الزمني' : 'Zoom in timeline'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151E] px-3 py-2 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
            <span>+</span>
          </button>
        </div>
      </div>

      {/* Horizontal Zoomable Timeline Track */}
      <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0D1017] p-5 overflow-x-auto">
        <div
          className="flex items-stretch gap-4 transition-transform origin-top-start"
          style={{ minWidth: `${Math.round(980 * zoom)}px` }}
        >
          {ERAS.map((era) => {
            const active = era.id === activeEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEraId(era.id)}
                className={`flex-1 min-w-[140px] rounded-xl border p-4 text-start transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                    : 'border-white/10 bg-[#121620] hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-num text-[#E5C158]">
                  <span>{String(era.order).padStart(2, '0')}</span>
                  <span>{era.startYear < 0 ? `${Math.abs(era.startYear)} BCE` : `${era.startYear} CE`}</span>
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[#F5EFE2] leading-snug">
                    {era.name[lang]}
                  </div>
                  <div className="text-[11px] text-[#8E826D]">{era.dynasties[lang]}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Era Inspection Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-white/10 bg-[#11151E] p-6 sm:p-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono-num text-[#E5C158]">
              {activeEra.dateRange[lang]} · {activeEra.dynasties[lang]}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
              {activeEra.name[lang]}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#D9CEB8] leading-relaxed">
            {activeEra.overview[lang]}
          </p>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#E5C158]">
              {lang === 'ar' ? 'الأحداث المحورية' : 'Key Events'}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#D9CEB8] list-disc ps-5">
              {activeEra.keyEvents.map((ev, i) => (
                <li key={i}>{ev[lang]}</li>
              ))}
            </ul>
          </div>

          {relatedFigures.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h3 className="text-sm font-bold text-[#E5C158]">
                {lang === 'ar' ? 'الشخصيات المرتبطة بهذه الحقبة' : 'Linked Historical Figures'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {relatedFigures.map((fig) => (
                  <button
                    key={fig.id}
                    type="button"
                    onClick={() => navigate('kings')}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F5EFE2] hover:border-[#D4AF37] cursor-pointer"
                  >
                    {fig.name[lang]} · {fig.reignPeriod[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('academy', { eraId: activeEra.id })}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] cursor-pointer"
            >
              <span>{lang === 'ar' ? 'ادرس هذا العصر في الأكاديمية' : 'Study in Academy'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
            <SafeImage
              src={activeEra.image}
              alt={activeEra.name[lang]}
              fallbackLabel={activeEra.name[lang]}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-xl border border-white/10 bg-black/25 p-4 space-y-1.5">
            <div className="text-xs font-bold text-[#E5C158]">
              {lang === 'ar' ? 'الآثار الشاهدة' : 'Monumental Legacy'}
            </div>
            <ul className="text-xs text-[#BCAE93] space-y-1">
              {activeEra.monuments.map((m, i) => (
                <li key={i}>• {m[lang]}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
