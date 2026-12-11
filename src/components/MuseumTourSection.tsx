import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TAHRIR_TOUR_HALLS, TahrirHall, MuseumTourArtifact } from '../data/tahrirTourData';
import { EraPhotoLightbox } from './EraPhotoLightbox';
import { SafeImage } from './SafeImage';
import type { EraPhoto } from '../types';
import { normalizeBilingualText, normalizeImageRecord, resolveSafeImageUrl } from '../utils/imageRegistry';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Compass,
  MapPin,
  ImageIcon,
  X,
} from 'lucide-react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

export const MuseumTourSection: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [halls] = useState<TahrirHall[]>(TAHRIR_TOUR_HALLS);
  const [activeHallId, setActiveHallId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('kemet_last_tour_hall') || null;
    }
    return null;
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'tour'>('overview');

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<EraPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Selected Artifact Modal
  const [selectedArtifact, setSelectedArtifact] = useState<MuseumTourArtifact | null>(null);

  // Firestore custom halls (read-only public loading with field normalization)
  const [customHalls, setCustomHalls] = useState<TahrirHall[]>([]);

  useEffect(() => {
    fetchCloudHalls();
  }, []);

  const fetchCloudHalls = async () => {
    try {
      const snap = await getDocs(collection(db, 'museumTours'));
      const fetched: TahrirHall[] = [];
      snap.forEach((d) => {
        const data = d.data() as Record<string, unknown>;
        const normalizedCover = normalizeImageRecord(data, {
          fallbackUrl: '/site-photos/egyptian-museum-tahrir.jpg',
        });

        const rawPhotos = Array.isArray(data.photos) ? (data.photos as Record<string, unknown>[]) : [];
        const normalizedPhotos: EraPhoto[] = rawPhotos
          .map((p, idx) => {
            const norm = normalizeImageRecord(p, {
              fallbackUrl: normalizedCover.imageUrl || '/site-photos/egyptian-museum-tahrir.jpg',
            });
            return {
              id: typeof p.id === 'string' ? p.id : `${d.id}-p-${idx}`,
              src: norm.imageUrl,
              title: norm.title,
              description: norm.description,
              periodOrDate: normalizeBilingualText(p.periodOrDate, 'مصر القديمة', 'Ancient Egypt'),
              sourceName: normalizeBilingualText(p.sourceName, 'أرشيف المتحف المصري', 'Egyptian Museum Archive'),
              sourceUrl: norm.sourceUrl,
              license: norm.license,
              licenseUrl: norm.licenseUrl || 'https://creativecommons.org/licenses/by-sa/4.0/',
              attribution: norm.attribution || 'Egyptian Museum Archive',
              isCover: Boolean(p.isCover),
            };
          })
          .filter((p) => Boolean(p.src));

        const rawArtifacts = Array.isArray(data.artifacts)
          ? (data.artifacts as Record<string, unknown>[])
          : [];
        const normalizedArtifacts: MuseumTourArtifact[] = rawArtifacts.map((a, idx) => {
          const norm = normalizeImageRecord(a, {
            fallbackUrl: normalizedCover.imageUrl || '/site-photos/egyptian-museum-tahrir.jpg',
          });
          return {
            id: typeof a.id === 'string' ? a.id : `${d.id}-a-${idx}`,
            name: norm.title,
            approxDate: normalizeBilingualText(a.approxDate, 'مصر القديمة', 'Ancient Egypt'),
            material: normalizeBilingualText(a.material, 'حجر / معدن أثري', 'Archaeological Material'),
            discoveryLocation: normalizeBilingualText(a.discoveryLocation, 'مصر', 'Egypt'),
            significance: norm.description,
            image: norm.imageUrl,
            attribution: norm.attribution || 'Egyptian Museum Archive',
            sourceUrl: norm.sourceUrl,
            license: norm.license,
          };
        });

        fetched.push({
          id: d.id,
          number: typeof data.number === 'number' ? data.number : 99,
          name: normalizeBilingualText(data.name, 'قاعة متحفية', 'Museum Hall'),
          subtitle: normalizeBilingualText(data.subtitle, 'قاعة بالمتحف المصري', 'Egyptian Museum Hall'),
          era: normalizeBilingualText(data.era, 'عصور متعددة', 'Various Eras'),
          coverImage: normalizedCover.imageUrl || '/site-photos/egyptian-museum-tahrir.jpg',
          description: normalizeBilingualText(data.description, 'وصف القاعة', 'Hall description'),
          photos: normalizedPhotos,
          artifacts: normalizedArtifacts,
        });
      });
      if (fetched.length > 0) {
        setCustomHalls(fetched);
      }
    } catch (err) {
      console.error('Error fetching museum tours:', err);
    }
  };

  const allHalls = [...halls, ...customHalls];

  const currentHallIndex = Math.max(
    0,
    allHalls.findIndex((h) => h.id === activeHallId),
  );
  const currentHall = allHalls[currentHallIndex] || allHalls[0];

  const handleSelectHall = (id: string) => {
    setActiveHallId(id);
    setActiveTab('tour');
    if (typeof window !== 'undefined') {
      localStorage.setItem('kemet_last_tour_hall', id);
    }
  };

  const handleNextHall = () => {
    if (currentHallIndex < allHalls.length - 1) {
      handleSelectHall(allHalls[currentHallIndex + 1].id);
    }
  };

  const handlePrevHall = () => {
    if (currentHallIndex > 0) {
      handleSelectHall(allHalls[currentHallIndex - 1].id);
    }
  };

  const progressPercentage = Math.round(((currentHallIndex + 1) / allHalls.length) * 100);

  return (
    <div className="space-y-8">
      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-[#F5EFE2] flex items-center gap-2">
            <Compass className="w-6 h-6 text-[#D4AF37]" />
            {isAr ? 'تجوّل داخل المتحف (Explore the Museum)' : 'Explore the Museum'}
          </h2>
          <p className="text-sm text-[#F5EFE2]/70 mt-1">
            {isAr
              ? 'رحلة تفاعلية استكشافية قاعة وراء قاعة داخل المتحف المصري بالتحرير بصور فوتوغرافية حقيقية موثقة'
              : 'Interactive room-by-room tour inside the Egyptian Museum Tahrir with verified real photography'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#D4AF37] text-[#090B0F]'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
            }`}
          >
            {isAr ? 'نظرة عامة وقاعات المتحف' : 'Museum Halls Overview'}
          </button>
          {activeHallId && (
            <button
              type="button"
              onClick={() => setActiveTab('tour')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'tour'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
              }`}
            >
              {isAr ? 'جولة القاعة الحالية' : 'Current Hall Tour'}
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: OVERVIEW & HALL CARDS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#12161F] p-8 md:p-12 shadow-2xl">
            <div className="absolute inset-0 opacity-25 pointer-events-none">
              <SafeImage
                src="/site-photos/egyptian-museum-tahrir.jpg"
                alt={isAr ? 'المتحف المصري بالتحرير' : 'Egyptian Museum Tahrir'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#090B0F] via-[#090B0F]/90 to-transparent" />
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'تجربة رقمية متحفية حقيقية موثقة' : 'Verified Real Museum Photography'}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-[#F5EFE2]">
                {isAr ? 'اكتشف قاعات ومقتنيات المتحف المصري' : 'Discover Museum Halls & Artifacts'}
              </h1>
              <p className="text-base text-[#F5EFE2]/80 leading-relaxed">
                {isAr
                  ? `يتيح لك هذا القسم استكشاف ${allHalls.length} قاعات رئيسية موثقة في المتحف المصري بالتحرير، مع معارض صور حقيقية وأهم القطع الأثرية لكل قاعة.`
                  : `Explore ${allHalls.length} verified main halls in the Tahrir Museum with dedicated real photo galleries and highlighted artifacts.`}
              </p>
              <button
                type="button"
                onClick={() => handleSelectHall(allHalls[0].id)}
                className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold shadow-lg shadow-[#D4AF37]/20 hover:bg-[#C5A028] transition-all flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-5 h-5" />
                <span>{isAr ? 'ابدأ الجولة الافتراضية' : 'Start Virtual Tour'}</span>
              </button>
            </div>
          </div>

          {/* Halls Cards Grid */}
          <div>
            <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#D4AF37]" />
              {isAr ? 'قاعات المتحف المتاحة للاستكشاف' : 'Available Museum Halls'} ({allHalls.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allHalls.map((hall, idx) => (
                <div
                  key={hall.id}
                  onClick={() => handleSelectHall(hall.id)}
                  className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl hover:shadow-2xl"
                >
                  <div className="relative h-52 overflow-hidden bg-black">
                    <SafeImage
                      src={resolveSafeImageUrl(hall.coverImage, hall.photos[0]?.src) ?? '/site-photos/egyptian-museum-tahrir.jpg'}
                      fallbackSrc="/site-photos/egyptian-museum-tahrir.jpg"
                      alt={hall.name[lang]}
                      contextLabel={`hall:${hall.id}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151922] via-transparent to-transparent opacity-80 pointer-events-none" />
                    <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                      {isAr ? `قاعة ${hall.number || idx + 1}` : `Hall ${hall.number || idx + 1}`}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-xs text-[#D4AF37] font-medium">{hall.era[lang]}</span>
                      <h4 className="text-xl font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors mt-1">
                        {hall.name[lang]}
                      </h4>
                      <p className="text-sm text-[#F5EFE2]/70 line-clamp-2 mt-2">
                        {hall.description[lang]}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/60">
                      <span>{hall.photos.length} {isAr ? 'صورة' : 'Photos'} · {hall.artifacts.length} {isAr ? 'قطعة' : 'Artifacts'}</span>
                      <span className="text-[#D4AF37] font-bold group-hover:underline flex items-center gap-1">
                        {isAr ? 'استكشف القاعة' : 'Explore Hall'} →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CURRENT HALL TOUR */}
      {activeTab === 'tour' && currentHall && (
        <div className="space-y-8 animate-fadeIn">
          {/* Tour Progress Bar & Controls */}
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#D4AF37] font-semibold">
                  {isAr ? `قاعة ${currentHallIndex + 1} من ${allHalls.length}` : `Hall ${currentHallIndex + 1} of ${allHalls.length}`}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[#F5EFE2] mt-1">{currentHall.name[lang]}</h2>
                <p className="text-sm text-[#F5EFE2]/70">{currentHall.subtitle[lang]} · {currentHall.era[lang]}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevHall}
                  disabled={currentHallIndex === 0}
                  className="px-4 py-2 rounded-xl bg-[#1A202C] border border-[#2A3447] text-[#F5EFE2] text-xs font-bold disabled:opacity-40 hover:border-[#D4AF37] transition-all flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>{isAr ? 'القاعة السابقة' : 'Previous Hall'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextHall}
                  disabled={currentHallIndex === allHalls.length - 1}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#090B0F] text-xs font-bold disabled:opacity-40 hover:bg-[#C5A028] transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>{isAr ? 'القاعة التالية' : 'Next Hall'}</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-[#F5EFE2]/60">
                <span>{isAr ? 'تقدم الجولة' : 'Tour Progress'}</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-[#1A202C] rounded-full overflow-hidden border border-[#2A3447]">
                <div className="h-full bg-[#D4AF37] transition-all duration-500" style={{ width: `${progressPercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Hall Cover / Main View */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
            <div className="lg:col-span-2 space-y-4">
              <span className="px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
                {currentHall.era[lang]}
              </span>
              <h3 className="text-3xl font-bold text-[#F5EFE2]">{currentHall.name[lang]}</h3>
              <p className="text-[#F5EFE2]/80 leading-relaxed text-base">{currentHall.description[lang]}</p>
            </div>
            <div
              onClick={() => {
                if (currentHall.photos.length > 0) {
                  setLightboxPhotos(currentHall.photos);
                  setLightboxIndex(0);
                  setLightboxOpen(true);
                }
              }}
              className="relative rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl cursor-pointer group h-64"
            >
              <SafeImage
                src={resolveSafeImageUrl(currentHall.coverImage, currentHall.photos[0]?.src) ?? '/site-photos/egyptian-museum-tahrir.jpg'}
                fallbackSrc="/site-photos/egyptian-museum-tahrir.jpg"
                alt={currentHall.name[lang]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-3 py-1.5 rounded-lg bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40">
                  {isAr ? 'تكبير الصورة' : 'Zoom Image'}
                </span>
              </div>
            </div>
          </div>

          {/* Hall Photo Gallery */}
          {currentHall.photos.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
                <ImageIcon className="w-6 h-6 text-[#D4AF37]" />
                {isAr ? 'معرض صور القاعة' : 'Hall Photo Gallery'} ({currentHall.photos.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {currentHall.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setLightboxPhotos(currentHall.photos);
                      setLightboxIndex(idx);
                      setLightboxOpen(true);
                    }}
                    className="bg-[#151922] border border-[#2A3447] rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all cursor-pointer group flex flex-col shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden bg-black">
                      <SafeImage
                        src={photo.src}
                        fallbackSrc={currentHall.coverImage}
                        alt={photo.title[lang]}
                        contextLabel={`hall-photo:${photo.id}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <h4 className="font-bold text-[#F5EFE2] text-sm line-clamp-1 group-hover:text-[#D4AF37]">{photo.title[lang]}</h4>
                        <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-1">{photo.description[lang]}</p>
                      </div>
                      <div className="pt-2 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/50">
                        <span className="truncate">{photo.attribution}</span>
                        <span className="text-[#D4AF37] shrink-0">{isAr ? 'تكبير' : 'Zoom'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hall Artifacts Showcase */}
          {currentHall.artifacts.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                {isAr ? 'أهم القطع الأثرية في هذه القاعة' : 'Key Artifacts in this Hall'} ({currentHall.artifacts.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentHall.artifacts.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => setSelectedArtifact(art)}
                    className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl"
                  >
                    <div className="relative h-52 overflow-hidden bg-black">
                      <SafeImage
                        src={art.image}
                        fallbackSrc={currentHall.coverImage}
                        alt={art.name[lang]}
                        contextLabel={`tour-artifact:${art.id}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-xs text-[#D4AF37]">{art.approxDate[lang]} · {art.material[lang]}</span>
                        <h4 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] mt-1">{art.name[lang]}</h4>
                        <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-2">{art.significance[lang]}</p>
                      </div>
                      <div className="pt-3 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#D4AF37]">
                        <span>{art.discoveryLocation[lang]}</span>
                        <span className="font-bold underline">{isAr ? 'التفاصيل' : 'Details'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Artifact Details Modal */}
      {selectedArtifact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true">
          <div className="max-w-xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#10141D] p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="text-xs text-[#E5C158]">{selectedArtifact.approxDate[lang]}</div>
                <h2 className="text-2xl font-bold text-[#F5EFE2] mt-1">{selectedArtifact.name[lang]}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArtifact(null)}
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#D9CEB8] hover:border-[#D4AF37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
              <SafeImage
                src={selectedArtifact.image}
                fallbackSrc={currentHall?.coverImage}
                alt={selectedArtifact.name[lang]}
                className="w-full h-full object-contain bg-[#090B0F]"
              />
            </div>

            <dl className="divide-y divide-white/10 text-sm">
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{isAr ? 'المادة' : 'Material'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{selectedArtifact.material[lang]}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{isAr ? 'مكان الاكتشاف' : 'Discovery Site'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{selectedArtifact.discoveryLocation[lang]}</dd>
              </div>
              {selectedArtifact.license && (
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#8E826D]">{isAr ? 'الترخيص' : 'License'}</dt>
                  <dd className="col-span-2 text-[#F5EFE2]">{selectedArtifact.license}</dd>
                </div>
              )}
            </dl>

            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#E5C158]">{isAr ? 'الأهمية التاريخية' : 'Significance'}</h3>
              <p className="text-sm text-[#D9CEB8] leading-relaxed">{selectedArtifact.significance[lang]}</p>
            </div>

            <div className="border-t border-white/10 pt-3 text-xs text-[#8E826D]">
              <span>{isAr ? 'المصدر:' : 'Source:'} {selectedArtifact.attribution}</span>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && lightboxPhotos.length > 0 && (
        <EraPhotoLightbox
          photos={lightboxPhotos}
          initialIndex={lightboxIndex}
          eraTitle={currentHall.name[lang]}
          onClose={() => setLightboxOpen(false)}
          lang={lang}
        />
      )}
    </div>
  );
};
export default MuseumTourSection;
