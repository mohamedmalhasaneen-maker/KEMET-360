import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Camera, ExternalLink, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import { ERAS } from '../data/eras';
import { HISTORICAL_FIGURES } from '../data/figures';
import { useApp } from '../context/AppContext';
import { getEraAllPhotos } from '../utils/eraMedia';
import { SafeImage } from '../components/SafeImage';
import { EraPhotoLightbox } from '../components/EraPhotoLightbox';

export const TimelinePage: React.FC = () => {
  const { lang, selectedEraId, setSelectedEraId, navigate } = useApp();
  const [zoom, setZoom] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const activeEra = useMemo(
    () => ERAS.find((e) => e.id === selectedEraId) ?? ERAS[0],
    [selectedEraId],
  );

  const allEraPhotos = useMemo(() => getEraAllPhotos(activeEra), [activeEra]);

  const relatedFigures = useMemo(
    () => HISTORICAL_FIGURES.filter((f) => f.eraId === activeEra.id),
    [activeEra.id],
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8">
      <div className="kemet-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#E5C158]">
            {lang === 'ar' ? 'KEMET 360 · الخط الزمني الملكي' : 'KEMET 360 · Royal Chronology'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'الخط الزمني الذكي للحضارة المصرية' : 'Interactive Historical Timeline'}
          </h1>
          <p className="text-sm text-[#D9CEB8]">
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
          className="flex items-stretch gap-3 transition-transform origin-top-start"
          style={{ minWidth: `${Math.round(1450 * zoom)}px` }}
        >
          {ERAS.map((era) => {
            const active = era.id === activeEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => {
                  setSelectedEraId(era.id);
                  setLightboxIndex(null);
                }}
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
          {activeEra.coverPhoto ? (
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0A0D14]">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative block aspect-[4/3] w-full overflow-hidden text-start cursor-pointer"
              >
                <SafeImage
                  src={activeEra.coverPhoto.src}
                  alt={activeEra.coverPhoto.title[lang]}
                  fallbackLabel={activeEra.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 rounded-md border border-[#D4AF37]/50 bg-black/80 px-2.5 py-1 text-[11px] font-semibold text-[#E5C158]">
                  <Maximize2 className="w-3 h-3" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تكبير' : 'Zoom'}</span>
                </span>
              </button>
              <div className="p-3 border-t border-white/10 space-y-1 text-xs">
                <div className="font-semibold text-[#F5EFE2]">
                  {activeEra.coverPhoto.title[lang]}
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E826D]">
                  <span>{activeEra.coverPhoto.sourceName[lang]}</span>
                  <a
                    href={activeEra.coverPhoto.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-[#60A5FA] hover:text-[#E5C158]"
                  >
                    <span className="font-mono-num">{activeEra.coverPhoto.license}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
              <SafeImage
                src={activeEra.image}
                alt={activeEra.name[lang]}
                fallbackLabel={activeEra.name[lang]}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {allEraPhotos.length > 1 && (
            <div className="rounded-xl border border-white/10 bg-black/25 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#E5C158]">
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? `أرشيف الصور (${allEraPhotos.length})`
                      : `Photo Archive (${allEraPhotos.length})`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="text-[11px] text-[#60A5FA] hover:text-[#E5C158] cursor-pointer"
                >
                  {lang === 'ar' ? 'فتح المعرض المكبّر' : 'Open Zoom Viewer'}
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {allEraPhotos.slice(1, 5).map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx + 1)}
                    aria-label={photo.title[lang]}
                    className="aspect-square rounded-lg overflow-hidden border border-white/10 hover:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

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

      {lightboxIndex !== null && allEraPhotos.length > 0 && (
        <EraPhotoLightbox
          photos={allEraPhotos}
          initialIndex={lightboxIndex}
          eraTitle={activeEra.name[lang]}
          lang={lang}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
};
