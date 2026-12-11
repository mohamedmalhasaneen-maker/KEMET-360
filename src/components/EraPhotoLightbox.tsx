import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { EraPhoto, Lang } from '../types';
import { clampZoomScale, stepGalleryIndex } from '../utils/eraMedia';
import { logImageLoadError, resolveSafeImageUrl } from '../utils/imageRegistry';
import { SafeImage } from './SafeImage';

interface EraPhotoLightboxProps {
  photos: EraPhoto[];
  initialIndex: number;
  eraTitle: string;
  lang: Lang;
  onClose: () => void;
}

export const EraPhotoLightbox: React.FC<EraPhotoLightboxProps> = ({
  photos,
  initialIndex,
  eraTitle,
  lang,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(Math.max(0, initialIndex), Math.max(0, photos.length - 1)),
  );
  const [zoomScale, setZoomScale] = useState(1);

  const currentPhoto = photos[activeIndex];

  useEffect(() => {
    setZoomScale(1);
  }, [activeIndex]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((idx) =>
          stepGalleryIndex(idx, lang === 'ar' ? -1 : 1, photos.length),
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          stepGalleryIndex(idx, lang === 'ar' ? 1 : -1, photos.length),
        );
      } else if (e.key === '+' || e.key === '=') {
        setZoomScale((s) => clampZoomScale(s + 0.5));
      } else if (e.key === '-') {
        setZoomScale((s) => clampZoomScale(s - 0.5));
      } else if (e.key === '0') {
        setZoomScale(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lang, onClose, photos.length]);

  if (!currentPhoto) return null;

  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={currentPhoto.title[lang]}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex flex-col w-full max-w-6xl max-h-[94vh] rounded-2xl border border-[#D4AF37]/40 bg-[#0C1018] shadow-2xl overflow-hidden">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#11151E] px-4 py-3">
          <div className="min-w-0">
            <div className="text-[11px] font-mono-num text-[#E5C158] truncate">
              {eraTitle} · {activeIndex + 1} / {photos.length}
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#F5EFE2] truncate">
              {currentPhoto.title[lang]}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomScale((s) => clampZoomScale(s - 0.5))}
              disabled={zoomScale <= 1}
              aria-label={lang === 'ar' ? 'تصغير الصورة' : 'Zoom out photo'}
              className="rounded-lg border border-white/15 bg-black/40 p-2 text-[#E8D8B8] hover:border-[#D4AF37] disabled:opacity-35 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="font-mono-num text-xs text-[#E5C158] min-w-[3.2rem] text-center">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomScale((s) => clampZoomScale(s + 0.5))}
              disabled={zoomScale >= 3}
              aria-label={lang === 'ar' ? 'تكبير الصورة' : 'Zoom in photo'}
              className="rounded-lg border border-white/15 bg-black/40 p-2 text-[#E8D8B8] hover:border-[#D4AF37] disabled:opacity-35 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomScale(1)}
              disabled={zoomScale === 1}
              aria-label={lang === 'ar' ? 'إعادة ضبط التكبير' : 'Reset zoom'}
              className="rounded-lg border border-white/15 bg-black/40 p-2 text-[#E8D8B8] hover:border-[#D4AF37] disabled:opacity-35 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق نافذة العرض' : 'Close photo viewer'}
              className="ms-1 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 p-2 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#090B0F] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Viewer + Metadata Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-0 overflow-hidden">
          {/* Interactive Zoom Stage */}
          <div className="lg:col-span-8 relative flex flex-col bg-[#07090E] min-h-[280px] sm:min-h-[420px] max-h-[58vh] lg:max-h-none overflow-hidden">
            <div className="flex-1 overflow-auto flex items-center justify-center p-4">
              <div
                onDoubleClick={() => setZoomScale((s) => (s > 1 ? 1 : 2))}
                title={
                  lang === 'ar'
                    ? 'انقر مرتين للتكبير أو التصغير'
                    : 'Double-click to toggle 200% zoom'
                }
                className="transition-all duration-200 flex items-center justify-center cursor-zoom-in"
                style={{
                  width: `${Math.round(zoomScale * 100)}%`,
                  maxWidth: zoomScale === 1 ? '100%' : 'none',
                }}
              >
                <img
                  src={resolveSafeImageUrl(currentPhoto.src) ?? currentPhoto.src}
                  alt={currentPhoto.title[lang]}
                  onError={() => logImageLoadError(currentPhoto.src, `lightbox:${currentPhoto.id}`)}
                  className="max-h-[54vh] lg:max-h-[68vh] w-auto object-contain rounded-lg border border-white/10 shadow-lg select-none"
                  style={
                    zoomScale > 1
                      ? { maxHeight: `${Math.round(64 * zoomScale)}vh` }
                      : undefined
                  }
                />
              </div>
            </div>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((idx) => stepGalleryIndex(idx, -1, photos.length))
                  }
                  aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
                  className="absolute top-1/2 start-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-[#F5EFE2] hover:border-[#D4AF37] hover:text-[#E5C158] cursor-pointer"
                >
                  <PrevIcon className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((idx) => stepGalleryIndex(idx, 1, photos.length))
                  }
                  aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next photo'}
                  className="absolute top-1/2 end-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-[#F5EFE2] hover:border-[#D4AF37] hover:text-[#E5C158] cursor-pointer"
                >
                  <NextIcon className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="border-t border-white/10 bg-black/50 px-4 py-2 text-[11px] text-[#8E826D] flex items-center justify-between">
              <span>
                {lang === 'ar'
                  ? 'انقر مرتين على الصورة للتكبير السريع (حتى 300%)'
                  : 'Double-click image to toggle zoom (up to 300%)'}
              </span>
              <span className="font-mono-num">
                {currentPhoto.isCover
                  ? lang === 'ar'
                    ? 'غلاف العصر الرئيسي'
                    : 'Era Cover Photo'
                  : lang === 'ar'
                    ? 'صورة أرشيفية'
                    : 'Archival Photo'}
              </span>
            </div>
          </div>

          {/* Archival Caption & Verification Sidebar */}
          <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-s border-white/10 bg-[#11151E] p-5 overflow-y-auto space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs font-mono-num text-[#E5C158]">
                {currentPhoto.periodOrDate[lang]}
              </div>
              <h4 className="font-display text-xl font-bold text-[#F5EFE2]">
                {currentPhoto.title[lang]}
              </h4>
            </div>

            <p className="text-sm text-[#D9CEB8] leading-relaxed">
              {currentPhoto.description[lang]}
            </p>

            <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-bold text-[#E5C158]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'ar' ? 'بطاقة التوثيق والمصدر' : 'Verification & Source Record'}
                </span>
              </div>
              <div>
                <div className="text-[#8E826D]">
                  {lang === 'ar' ? 'المصدر الأثري / المتحفي:' : 'Archive / Museum Source:'}
                </div>
                <div className="text-[#F5EFE2] font-medium mt-0.5">
                  {currentPhoto.sourceName[lang]}
                </div>
              </div>
              <div>
                <div className="text-[#8E826D]">
                  {lang === 'ar' ? 'المصوّر / الجهة الموثقة:' : 'Attribution:'}
                </div>
                <div className="text-[#D9CEB8] mt-0.5">{currentPhoto.attribution}</div>
              </div>
              <div>
                <div className="text-[#8E826D]">
                  {lang === 'ar' ? 'الترخيص:' : 'License:'}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2">
                  <span className="font-mono-num text-[#60A5FA] font-semibold">
                    {currentPhoto.license}
                  </span>
                  <a
                    href={currentPhoto.licenseUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-[#BCAE93] hover:text-[#E5C158] underline"
                  >
                    <span>{lang === 'ar' ? 'نص الترخيص' : 'License text'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="pt-1">
                <a
                  href={currentPhoto.sourceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 font-semibold text-[#E5C158] hover:bg-[#D4AF37]/20 transition-colors"
                >
                  <span>
                    {lang === 'ar'
                      ? 'صفحة الملف الأصلي على Wikimedia Commons'
                      : 'View Original on Wikimedia Commons'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="space-y-2 pt-1">
                <div className="text-xs font-semibold text-[#8E826D]">
                  {lang === 'ar' ? 'صور هذا العصر' : 'Photos in this Era'}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {photos.map((photo, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={photo.title[lang]}
                        className={`aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <SafeImage
                          src={photo.src}
                          alt={photo.title[lang]}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};
