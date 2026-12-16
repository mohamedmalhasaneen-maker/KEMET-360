import React from 'react';
import type { Lang, PageId } from '../types';
import type { QualityTier } from '../three/modelRegistry';

interface PharaonicBackground3DProps {
  currentPage: PageId;
  reducedMotion: boolean;
  qualityTier: QualityTier;
  explore3D: boolean;
  onExitExplore3D: () => void;
  paused: boolean;
  lang: Lang;
}

export const PharaonicBackground3D: React.FC<PharaonicBackground3DProps> = ({
  explore3D,
  onExitExplore3D,
  lang,
}) => {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#07090F]">
      {/* High-resolution verified archival Pharaonic temple wall mural background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{
          backgroundImage: `url('/era-photos/new-kingdom/01-karnak-hypostyle.jpg')`,
          backgroundAttachment: 'fixed',
          filter: 'brightness(0.55) contrast(1.15)',
        }}
      />

      {/* Dark overlay scrim to guarantee text and gold/lapis contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 9, 15, 0.86) 0%, rgba(9, 11, 19, 0.90) 50%, rgba(7, 9, 15, 0.96) 100%)',
        }}
      />

      {/* Subtle warm golden ambient lighting vignette */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(212, 175, 55, 0.18), transparent 70%)',
        }}
      />

      {explore3D && (
        <div
          data-explore-ui="true"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-2xl border border-[#D4AF37]/45 bg-[#090C14]/92 px-5 py-3 shadow-2xl pointer-events-auto"
        >
          <span className="text-xs text-[#E5C158] font-medium">
            {lang === 'ar' ? 'الخلفية الثابتة نشطة' : 'Static Wall Mural Background Active'}
          </span>
          <button
            type="button"
            onClick={onExitExplore3D}
            className="kemet-btn-gold rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer"
          >
            {lang === 'ar' ? 'إغلاق' : 'Close'}
          </button>
        </div>
      )}
    </div>
  );
};
