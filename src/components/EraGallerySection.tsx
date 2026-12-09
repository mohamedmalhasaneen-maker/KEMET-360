import React from 'react';
import { AlertTriangle, Camera, ExternalLink, Maximize2 } from 'lucide-react';
import type { BilingualText, EraPhoto, Lang } from '../types';
import { SafeImage } from './SafeImage';

interface EraGallerySectionProps {
  eraName: string;
  photos: EraPhoto[];
  availabilityNote?: BilingualText;
  lang: Lang;
  onOpenPhoto: (photo: EraPhoto) => void;
}

export const EraGallerySection: React.FC<EraGallerySectionProps> = ({
  eraName,
  photos,
  availabilityNote,
  lang,
  onOpenPhoto,
}) => {
  return (
    <section
      aria-label={lang === 'ar' ? `ألبوم صور ${eraName}` : `${eraName} Photographic Archive`}
      className="rounded-2xl border border-white/10 bg-[#11151E] p-6 sm:p-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'ar'
                ? 'أرشيف الصور الفوتوغرافية الحقيقية الموثقة'
                : 'Verified Archaeological Photographic Archive'}
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5EFE2]">
            {lang === 'ar'
              ? `معرض الآثار والمعروضات — ${eraName}`
              : `Monuments & Artifacts Gallery — ${eraName}`}
          </h3>
        </div>
        <div className="text-xs font-mono-num text-[#BCAE93] shrink-0">
          {lang === 'ar'
            ? `${photos.length} صور موثقة · اضغط للتكبير`
            : `${photos.length} verified photos · Click to zoom`}
        </div>
      </div>

      {photos.length === 0 ? (
        <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0A0D14] p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <div className="text-sm font-bold text-[#F5EFE2]">
              {lang === 'ar'
                ? 'تنبيه أرشيفي موثق'
                : 'Documented Archival Notice'}
            </div>
            <p className="text-xs text-[#D9CEB8] leading-relaxed">
              {availabilityNote
                ? availabilityNote[lang]
                : lang === 'ar'
                  ? 'لا تتوفر صور فوتوغرافية إضافية مطابقة زمنيًا ومرخصة لهذا العصر في السجل الحالي، ولا تُستخدم أي صور تخيلية بديلة.'
                  : 'No additional verified, era-matched open-licensed photographs are currently archived for this period; synthetic illustrations are intentionally omitted.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group rounded-xl border border-white/10 bg-[#0B0F17] overflow-hidden hover:border-[#D4AF37]/60 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenPhoto(photo)}
                className="relative aspect-[4/3] w-full overflow-hidden text-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.title[lang]}
                  fallbackLabel={photo.title[lang]}
                  fallbackNotice={
                    lang === 'ar'
                      ? 'تعذر تحميل الصورة الأرشيفية الموثقة'
                      : 'Verified archival photograph unavailable'
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 rounded-md border border-[#D4AF37]/50 bg-black/75 px-2 py-1 text-[11px] font-medium text-[#E5C158] opacity-90 group-hover:opacity-100"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>{lang === 'ar' ? 'تكبير' : 'Zoom'}</span>
                </span>
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono-num text-[#E5C158]">
                    {photo.periodOrDate[lang]}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(photo)}
                    className="text-start text-sm font-bold text-[#F5EFE2] hover:text-[#E5C158] transition-colors cursor-pointer"
                  >
                    {photo.title[lang]}
                  </button>
                  <p className="text-xs text-[#BCAE93] leading-relaxed line-clamp-3">
                    {photo.description[lang]}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#8E826D]">
                  <span className="truncate" title={photo.sourceName[lang]}>
                    {photo.sourceName[lang]}
                  </span>
                  <a
                    href={photo.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-[#60A5FA] hover:text-[#E5C158] shrink-0"
                    title={`${photo.license} — ${photo.attribution}`}
                  >
                    <span className="font-mono-num">{photo.license}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
