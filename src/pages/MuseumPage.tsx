import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Info, RotateCcw, Sun, X, Compass, Layers, Video, ExternalLink, Sparkles } from 'lucide-react';
import { MUSEUM_ARTIFACTS, MUSEUM_HALLS } from '../data/museum';
import { useApp } from '../context/AppContext';
import { Museum3DViewport } from '../components/Museum3DViewport';
import { MuseumTourSection } from '../components/MuseumTourSection';
import { SafeImage } from '../components/SafeImage';
import type { MuseumArtifact, MuseumHallId } from '../types';

export const MuseumPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [museumSubTab, setMuseumSubTab] = useState<'matterport' | 'tour' | '3d'>('tour');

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
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6 pt-20">
      {/* Museum Sub-Tab Navigation Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-[#F5EFE2]">
            {isAr ? 'المتحف المصري — التوثيق والجولة الافتراضية' : 'Egyptian Museum — Virtual Tour & Documentation'}
          </h1>
          <p className="text-sm text-[#F5EFE2]/70">
            {isAr
              ? 'جولات افتراضية رسمية (Matterport)، صور فوتوغرافية حقيقية موثقة من وزارة السياحة والآثار، ونماذج بحثية علمية.'
              : 'Official Matterport virtual tours, verified ministry photography, and scholarly 3D research models.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setMuseumSubTab('tour')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              museumSubTab === 'tour'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{isAr ? 'تجوّل داخل المتحف (معارض القاعات)' : 'Explore the Museum (Room Tour)'}</span>
          </button>

          <button
            onClick={() => setMuseumSubTab('matterport')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              museumSubTab === 'matterport'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>{isAr ? 'الجولة الافتراضية الحقيقية (Matterport)' : 'Real Virtual Tour (Matterport)'}</span>
          </button>

          <button
            onClick={() => setMuseumSubTab('3d')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              museumSubTab === '3d'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isAr ? 'المجسمات والمقارنة البحثية' : 'Scholar 3D Models & Plates'}</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: ROOM-BY-ROOM PHOTO TOUR */}
      {museumSubTab === 'tour' && <MuseumTourSection />}

      {/* SUB-TAB 2: REAL MATTERPORT VIRTUAL TOUR */}
      {museumSubTab === 'matterport' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isAr ? 'الجولة الافتراضية الرسمية — المتحف المصري بالتحرير' : 'Official Tahrir Museum Virtual Tour'}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[#F5EFE2]">
                  {isAr ? 'جولة Matterport الافتراضية التفاعلية' : 'Interactive Matterport Virtual Tour'}
                </h2>
                <p className="text-sm text-[#F5EFE2]/70 max-w-3xl mt-1">
                  {isAr
                    ? 'تجول افتراضياً بالكامل داخل قاعات ومجموعة الملك توت عنخ آمون في المتحف المصري بالتحرير عبر تقنية Matterport العالمية.'
                    : 'Tour immersive exhibition spaces and the Tutankhamun collection inside the Egyptian Museum in Tahrir via Matterport.'}
                </p>
              </div>

              <a
                href="https://my.matterport.com/show/?m=85n8j312Ur4"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold text-xs hover:bg-[#C5A028] transition-colors flex items-center gap-2 whitespace-nowrap self-start"
              >
                <span>{isAr ? 'فتح الجولة في نافذة مستقلة' : 'Open Tour in New Window'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Matterport Iframe Container */}
            <div className="relative w-full aspect-[16/9] min-h-[500px] rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-black shadow-2xl">
              <iframe
                src="https://my.matterport.com/show/?m=85n8j312Ur4"
                title="Tahrir Museum Virtual Tour - Matterport"
                className="w-full h-full border-0"
                allow="fullscreen; xr-spatial-tracking"
                loading="lazy"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#1A202C] border border-[#2A3447] text-xs text-[#F5EFE2]/70 flex items-center justify-between">
              <span>{isAr ? 'المصدر: توثيق Matterport الرسمي للمتحف المصري بالتحرير.' : 'Source: Official Matterport documentation of the Egyptian Museum Tahrir.'}</span>
              <a href="https://egymonuments.gov.eg/ar/" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:underline flex items-center gap-1">
                {isAr ? 'وزارة السياحة والآثار ↗' : 'Ministry Portal ↗'}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SCHOLAR 3D MODELS & PLATES */}
      {museumSubTab === '3d' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Scholarly Notice about 3D Models */}
          <div className="p-4 rounded-xl bg-[#151922] border border-[#D4AF37]/30 text-xs text-[#F5EFE2]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-bold text-[#D4AF37]">{isAr ? 'توضيح أكاديمي بشأن المجسمات: ' : 'Academic Disclaimer: '}</span>
              {isAr
                ? 'النماذج ثلاثية الأبعاد أدناه هي إعادة بناء هندسية وبحثية موثقة (مثل دراسة ضوئية وتصويرية لقناع توت عنخ آمون بالتعاون مع معهد غريفيث بجامعة أكسفورد) وليست مسحاً ضوئياً تجارياً.'
                : 'The 3D models below represent scholarly research reconstructions (such as Griffith Institute Oxford photogrammetry studies) rather than raw commercial scans.'}
            </div>
            <a
              href="https://tutankhamun.griffith.ox.ac.uk/stories/re-creating-tutankhamuns-mask-3d-harry-burtons-photographs-digital-model"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/25 transition-colors whitespace-nowrap"
            >
              {isAr ? 'مقال معهد غريفيث ↗' : 'Griffith Institute Study ↗'}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
                {activeHall.name[lang]}
              </h2>
              <p className="text-xs sm:text-sm text-[#BCAE93]">
                {activeHall.subtitle[lang]}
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

          <div className="relative h-[68vh] min-h-[460px] w-full rounded-2xl border border-[#D4AF37]/25 bg-[#0A0D14] overflow-hidden">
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
      )}
    </div>
  );
};
export default MuseumPage;
