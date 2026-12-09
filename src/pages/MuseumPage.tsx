import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Info, RotateCcw, Sun, X } from 'lucide-react';
import { MUSEUM_ARTIFACTS, MUSEUM_HALLS } from '../data/museum';
import { useApp } from '../context/AppContext';
import { Museum3DViewport } from '../components/Museum3DViewport';
import { SafeImage } from '../components/SafeImage';
import type { MuseumArtifact, MuseumHallId } from '../types';

export const MuseumPage: React.FC = () => {
  const { lang } = useApp();
  const [activeHallId, setActiveHallId] = useState<MuseumHallId>('kings');
  const [lightweightMode, setLightweightMode] = useState(false);
  const [lightingPreset, setLightingPreset] = useState<'gallery' | 'golden' | 'dramatic'>('gallery');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);

  const activeHall = useMemo(
    () => MUSEUM_HALLS.find((h) => h.id === activeHallId) ?? MUSEUM_HALLS[0],
    [activeHallId],
  );

  const hallArtifacts = useMemo(
    () => MUSEUM_ARTIFACTS.filter((a) => a.hallId === activeHallId),
    [activeHallId],
  );

  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(hallArtifacts[0]?.id ?? '');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeArtifact: MuseumArtifact = useMemo(
    () =>
      hallArtifacts.find((a) => a.id === selectedArtifactId) ??
      hallArtifacts[0] ??
      MUSEUM_ARTIFACTS[0],
    [hallArtifacts, selectedArtifactId],
  );

  const handleHallChange = (hallId: MuseumHallId) => {
    setActiveHallId(hallId);
    const first = MUSEUM_ARTIFACTS.find((a) => a.hallId === hallId);
    if (first) setSelectedArtifactId(first.id);
    setDrawerOpen(false);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      {/* Compact Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'المتحف المصري الافتراضي' : 'Virtual 3D Egyptian Museum'}
          </h1>
          <p className="text-xs sm:text-sm text-[#BCAE93]">
            {activeHall.name[lang]} · {activeHall.subtitle[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLightweightMode((v) => !v)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              lightweightMode
                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#E5C158]'
                : 'border-white/15 bg-[#11151E] text-[#D9CEB8] hover:border-[#D4AF37]/50'
            }`}
          >
            {lightweightMode
              ? lang === 'ar'
                ? 'الوضع ثلاثي الأبعاد 3D'
                : 'Switch to 3D View'
              : lang === 'ar'
                ? 'الوضع الخفيف 2D'
                : 'Lightweight 2D Mode'}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] cursor-pointer"
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'بطاقة القطعة الأثرية' : 'Artifact Details'}</span>
          </button>
        </div>
      </div>

      {/* Main Viewport Stage (No Side Cards Obstructing 3D Canvas) */}
      <div className="relative h-[68vh] min-h-[460px] w-full rounded-2xl border border-[#D4AF37]/25 bg-[#0A0D14] overflow-hidden">
        {/* Top-Left Minimal Spec Plaque (Solid rgba, NO backdrop-blur over WebGL) */}
        <div className="absolute top-4 start-4 z-10 max-w-sm rounded-xl border border-[#D4AF37]/30 bg-[#0B0E16]/90 px-4 py-3 space-y-1 pointer-events-auto">
          <div className="text-[11px] font-medium text-[#E5C158]">
            {activeArtifact.representationType === '3d-reconstruction'
              ? lang === 'ar'
                ? 'نموذج هندسي تفاعلي ثلاثي الأبعاد (3D)'
                : 'Interactive 3D Geometric Reconstruction'
              : lang === 'ar'
                ? 'عرض لوحة موثقة ثنائية الأبعاد (2D)'
                : 'Documented 2D Archival Plate'}
          </div>
          <div className="text-sm font-bold text-[#F5EFE2]">{activeArtifact.name[lang]}</div>
          <div className="text-xs text-[#BCAE93]">
            {activeArtifact.approxDate[lang]} · {activeArtifact.material[lang]}
          </div>
        </div>

        {/* Center 3D Scene or Honest 2D Plate / Lightweight Fallback */}
        {!lightweightMode && activeArtifact.representationType === '3d-reconstruction' && activeArtifact.modelType ? (
          <Museum3DViewport
            hall={activeHall}
            modelType={activeArtifact.modelType}
            lightingPreset={lightingPreset}
            resetTrigger={resetTrigger}
            onArtifactClick={() => setDrawerOpen(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 sm:p-12 bg-gradient-to-b from-[#0E121B] to-[#080A0E]">
            <div className="max-w-2xl w-full flex flex-col items-center gap-4">
              <div className="w-full max-h-[46vh] aspect-[4/3] rounded-xl overflow-hidden border border-[#D4AF37]/30">
                <SafeImage
                  src={activeArtifact.image}
                  alt={activeArtifact.name[lang]}
                  fallbackLabel={activeArtifact.name[lang]}
                  className="w-full h-full object-contain bg-[#090B0F]"
                />
              </div>
              <p className="text-xs text-[#BCAE93] text-center max-w-lg">
                {activeArtifact.significance[lang]}
              </p>
            </div>
          </div>
        )}

        {/* Unified Collapsible Bottom Control Dock (Solid rgba, zero WebGL backdrop-blur) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[min(940px,94%)] flex flex-col items-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-[#D4AF37]/30 bg-[#0D1119]/95 px-3 py-1 text-[11px] font-medium text-[#E5C158] cursor-pointer"
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>
              {dockCollapsed
                ? lang === 'ar'
                  ? 'إظهار أدوات المتحف'
                  : 'Show Museum Controls'
                : lang === 'ar'
                  ? 'إخفاء الأدوات'
                  : 'Hide Controls'}
            </span>
          </button>

          {!dockCollapsed && (
            <div className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#0D1119]/95 p-3 space-y-2.5 shadow-2xl">
              {/* 7 Halls Selector */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {MUSEUM_HALLS.map((hall) => {
                  const active = hall.id === activeHallId;
                  return (
                    <button
                      key={hall.id}
                      type="button"
                      onClick={() => handleHallChange(hall.id)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37] text-[#090B0F] font-bold'
                          : 'bg-white/5 text-[#D9CEB8] hover:bg-white/10'
                      }`}
                    >
                      {hall.name[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Exhibits in Hall + Lighting & Camera Reset */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-1.5">
                  {hallArtifacts.map((art) => {
                    const active = art.id === activeArtifact.id;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => setSelectedArtifactId(art.id)}
                        className={`rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#E5C158] bg-[#D4AF37]/20 text-[#F5EFE2] font-semibold'
                            : 'border-white/10 text-[#BCAE93] hover:border-white/30'
                        }`}
                      >
                        {art.name[lang]}
                      </button>
                    );
                  })}
                </div>

                {!lightweightMode && activeArtifact.representationType === '3d-reconstruction' && (
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#8E826D] me-1">
                      <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    {(['gallery', 'golden', 'dramatic'] as const).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setLightingPreset(preset)}
                        className={`rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer ${
                          lightingPreset === preset
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-white/5 text-[#BCAE93] hover:bg-white/10'
                        }`}
                      >
                        {preset === 'gallery'
                          ? lang === 'ar'
                            ? 'متحفي'
                            : 'Gallery'
                          : preset === 'golden'
                            ? lang === 'ar'
                              ? 'ذهبي'
                              : 'Golden'
                            : lang === 'ar'
                              ? 'درامي'
                              : 'Dramatic'}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setResetTrigger((n) => n + 1)}
                      aria-label={lang === 'ar' ? 'إعادة ضبط الكاميرا' : 'Reset camera'}
                      className="rounded-md border border-white/15 px-2 py-1 text-[11px] text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer inline-flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{lang === 'ar' ? 'إعادة' : 'Reset'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Curatorial Artifact Card Modal */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#10141D] p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="text-xs text-[#E5C158]">{activeHall.name[lang]}</div>
                <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
                  {activeArtifact.name[lang]}
                </h2>
              </div>
              <button
                type="button"
                aria-label={lang === 'ar' ? 'إغلاق البطاقة' : 'Close card'}
                onClick={() => setDrawerOpen(false)}
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#D9CEB8] hover:border-[#D4AF37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeArtifact.image && (
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
                <SafeImage
                  src={activeArtifact.image}
                  alt={activeArtifact.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <dl className="divide-y divide-white/10 text-sm">
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{lang === 'ar' ? 'التاريخ التقريبي' : 'Approximate Date'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{activeArtifact.approxDate[lang]}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{lang === 'ar' ? 'المادة' : 'Material'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{activeArtifact.material[lang]}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{lang === 'ar' ? 'مكان الاكتشاف' : 'Discovery Site'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{activeArtifact.discoveryLocation[lang]}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{lang === 'ar' ? 'مكان العرض الحالي' : 'Current Location'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{activeArtifact.currentLocation[lang]}</dd>
              </div>
            </dl>

            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#E5C158]">
                {lang === 'ar' ? 'الأهمية التاريخية' : 'Historical Significance'}
              </h3>
              <p className="text-sm text-[#D9CEB8] leading-relaxed">
                {activeArtifact.significance[lang]}
              </p>
            </div>

            <div className="border-t border-white/10 pt-3 text-xs text-[#8E826D] space-y-1">
              <div className="inline-flex items-center gap-1.5 font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'المصادر:' : 'Sources:'}</span>
              </div>
              <div>{activeArtifact.sources.join(' · ')}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
