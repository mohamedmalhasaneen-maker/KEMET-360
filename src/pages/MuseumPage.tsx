import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Compass,
  ExternalLink,
  Home,
  Info,
  Layers,
  Loader2,
  MapPin,
  Maximize2,
  Minimize2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Video,
  ZoomIn,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { EraPhotoLightbox } from '../components/EraPhotoLightbox';
import { MuseumTourSection } from '../components/MuseumTourSection';
import type { EraPhoto } from '../types';

export const MATTERPORT_TOUR_URL = 'https://my.matterport.com/show/?m=85n8j312Ur4';

type TourZoneId = 'matterport' | 'tahrir-halls' | 'gem-ext' | 'gem-int';
type EmbedStatus = 'loading' | 'loaded' | 'delayed' | 'error';

interface TourZoneDef {
  id: TourZoneId;
  badge: { ar: string; en: string };
  label: { ar: string; en: string };
  location: { ar: string; en: string };
  description: { ar: string; en: string };
}

const TOUR_ZONES: TourZoneDef[] = [
  {
    id: 'matterport',
    badge: { ar: 'جولة 360° تفاعلية', en: '360° Interactive' },
    label: { ar: 'جولة Matterport (التحرير)', en: 'Matterport Tour (Tahrir)' },
    location: { ar: 'المتحف المصري بالتحرير — قاعة توت عنخ آمون', en: 'Egyptian Museum Tahrir — Tutankhamun Hall' },
    description: {
      ar: 'الجولة الافتراضية الرسمية بتقنية Matterport لمجموعة الملك توت عنخ آمون داخل المتحف المصري بالتحرير (وزارة السياحة والآثار).',
      en: 'Official Matterport 3D walkthrough of the Tutankhamun collection at the Egyptian Museum in Tahrir (Ministry of Tourism & Antiquities).',
    },
  },
  {
    id: 'tahrir-halls',
    badge: { ar: 'جولة القاعات الموثقة', en: 'Hall Walkthrough' },
    label: { ar: 'تجوّل داخل القاعات (التحرير)', en: 'Explore Museum Halls' },
    location: { ar: 'الطابق الأرضي والعلوي — المتحف المصري بالتحرير', en: 'Ground & Upper Floors — Tahrir Museum' },
    description: {
      ar: 'جولة تفصيلية قاعة بقاعة تشمل البهو الرئيسي، صلاية نعرمر، الدولة القديمة والوسطى والحديثة، ومقتنيات يويا وتويا.',
      en: 'Room-by-room guided tour covering the Main Atrium, Narmer Palette, Old/Middle/New Kingdoms, and Yuya & Thuya.',
    },
  },
  {
    id: 'gem-ext',
    badge: { ar: 'الخارج والمحيط', en: 'GEM Exterior' },
    label: { ar: 'المتحف الكبير: الخارج', en: 'GEM: Exterior Plaza' },
    location: { ar: 'هضبة الجيزة — الواجهة والساحة الخارجية للمتحف الكبير', en: 'Giza Plateau — GEM Facade & Plaza' },
    description: {
      ar: 'استعراض موثق للواجهة المعمارية المثلثية للمتحف المصري الكبير (GEM) وإطلالته المباشرة على هضبة أهرامات الجيزة.',
      en: 'Documented views of the Grand Egyptian Museum architectural facade and direct vista toward the Giza Pyramids plateau.',
    },
  },
  {
    id: 'gem-int',
    badge: { ar: 'الداخل والكنوز', en: 'GEM Interior' },
    label: { ar: 'المتحف الكبير: الداخل', en: 'GEM: Interior Galleries' },
    location: { ar: 'البهو العظيم والدرج العظيم وقاعات الملك توت عنخ آمون', en: 'Great Atrium, Grand Staircase & Royal Galleries' },
    description: {
      ar: 'تغطية أرشيفية موثقة للمعروضات الرئيسية والكنوز الملكية المحفوظة والمخصصة للعرض في القاعات الكبرى.',
      en: 'Verified archival photography of major royal treasures and monumental sculptures showcased across the grand museum halls.',
    },
  },
];

const GEM_EXTERIOR_PHOTOS: EraPhoto[] = [
  {
    id: 'gem-ext-1',
    src: '/era-photos/modern/07-grand-egyptian-museum.jpg',
    title: { ar: 'الواجهة المعمارية للمتحف المصري الكبير (GEM)', en: 'Grand Egyptian Museum Architectural Facade' },
    description: {
      ar: 'صورة حقيقية موثقة لواجهة المتحف المصري الكبير بالرماية – الجيزة، بتصميمها المستوحى من أشعة الشمس والأهرامات.',
      en: 'Verified photograph of the Grand Egyptian Museum facade in Al-Remaya, Giza, framed by monumental triangular stone geometry.',
    },
    periodOrDate: { ar: 'القرن الحادي والعشرون', en: '21st Century' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Grand_Egyptian_Museum.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Archive',
    isCover: true,
  },
  {
    id: 'gem-ext-2',
    src: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
    title: { ar: 'المحيط الجغرافي: هضبة أهرامات الجيزة المواجهة للمتحف', en: 'Surrounding Vista: Giza Pyramids Plateau Facing GEM' },
    description: {
      ar: 'المشهد الجغرافي المباشر لهضبة أهرامات الجيزة التي صُممت المحاور البصرية للمتحف المصري الكبير للتوجه نحوها.',
      en: 'The Giza Plateau horizon aligned directly with the sightlines of the Grand Egyptian Museum.',
    },
    periodOrDate: { ar: 'الدولة القديمة — الأسرة الرابعة', en: 'Old Kingdom — 4th Dynasty' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    attribution: 'Ricardo Liberato / Wikimedia Commons',
  },
];

const GEM_INTERIOR_PHOTOS: EraPhoto[] = [
  {
    id: 'gem-int-mask',
    src: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
    title: { ar: 'قناع الملك توت عنخ آمون الذهبي (المجموعة الكاملة بالمتحف الكبير)', en: 'Golden Mask of Tutankhamun (GEM Collection)' },
    description: {
      ar: 'درة مقتنيات الملك توت عنخ آمون المصنوع من 11 كيلوجرامًا من الذهب الخالص واللازورد.',
      en: 'Centerpiece of Tutankhamun’s royal funerary collection crafted from solid gold and semi-precious inlays.',
    },
    periodOrDate: { ar: 'الأسرة الثامنة عشرة (حوالي 1323 ق.م)', en: '18th Dynasty (c. 1323 BCE)' },
    sourceName: { ar: 'أرشيف المتحف المصري ومعهد غريفيث', en: 'Egyptian Museum Archive & Griffith Institute' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tutankhamun_mask.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Open Archive',
    isCover: true,
  },
  {
    id: 'gem-int-throne',
    src: '/museum-photos/tut-throne.jpg',
    title: { ar: 'العرش الذهبي للملك توت عنخ آمون', en: 'Golden Throne of Tutankhamun' },
    description: {
      ar: 'العرش الملكي المكسو بصفائح الذهب والمطعم بالزجاج الملون والأحجار الكريمة، يظهر الملك وعنخ إسن آمون.',
      en: 'Ceremonial wooden throne overlaid with gold sheet and polychrome inlays depicting Tutankhamun and Ankhesenamun.',
    },
    periodOrDate: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Throne_of_Tutankhamun.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Archive',
  },
  {
    id: 'gem-int-coffin',
    src: '/museum-photos/tut-golden-coffin.jpg',
    title: { ar: 'التابوت الذهبي الخالص للملك توت عنخ آمون', en: 'Solid Gold Inner Coffin of Tutankhamun' },
    description: {
      ar: 'التابوت الداخلي المصنوع من الذهب الخالص بوزن يتجاوز 110 كيلوجرامات، من أبرز روائع القاعات الملكية.',
      en: 'Innermost funerary coffin fashioned from over 110 kg of solid gold.',
    },
    periodOrDate: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Innermost_gold_coffin_of_Tutankhamun.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Archive',
  },
  {
    id: 'gem-int-menkaure',
    src: '/museum-photos/menkaure-triad.jpg',
    title: { ar: 'ثالوث الملك منكاورع (روائع الدولة القديمة والدرج العظيم)', en: 'Triad of King Menkaure (Monumental Sculpture)' },
    description: {
      ar: 'تحفة نحتية من حجر الجريواكي تبرز دقة النحت الملكي في الأسرة الرابعة.',
      en: 'Greywacke royal sculpture masterpiece from the 4th Dynasty Giza pyramid temple.',
    },
    periodOrDate: { ar: 'الدولة القديمة — الأسرة الرابعة', en: 'Old Kingdom — 4th Dynasty' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Menkaure_Triad.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Archive',
  },
  {
    id: 'gem-int-amenhotep',
    src: '/museum-photos/amenhotep-iii-tiye.jpg',
    title: { ar: 'التمثال الضخم لأمنحتب الثالث والملكة تي', en: 'Colossal Pair Statue of Amenhotep III & Queen Tiye' },
    description: {
      ar: 'أحد أضخم التماثيل الملكية المزدوجة في الحضارة المصرية بارتفاع يتجاوز 7 أمتار.',
      en: 'Monumental 7-meter limestone pair statue representing royal statuary scale.',
    },
    periodOrDate: { ar: 'الدولة الحديثة — الأسرة الثامنة عشرة', en: 'New Kingdom — 18th Dynasty' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Colossal_statue_of_Amenhotep_III_and_Tiye.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Archive',
  },
  {
    id: 'gem-int-hatshepsut',
    src: '/museum-photos/hatshepsut-cairo.jpg',
    title: { ar: 'تمثال الملكة حتشبسوت في هيئة أبي الهول', en: 'Granite Sphinx of Queen Hatshepsut' },
    description: {
      ar: 'تمثال من الجرانيت الأحمر من معبد الدير البحري يوثق فنون النحت الملكي في الأسرة الثامنة عشرة.',
      en: 'Red granite sphinx from Deir el-Bahari exemplifying 18th Dynasty royal artistry.',
    },
    periodOrDate: { ar: 'الأسرة الثامنة عشرة (حوالي 1470 ق.م)', en: '18th Dynasty (c. 1470 BCE)' },
    sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sphinx_of_Hatshepsut_in_Cairo_Museum.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    attribution: 'Wikimedia Commons Archive',
  },
];

export const MuseumPage: React.FC = () => {
  const { lang, setPauseBackground3D } = useApp();
  const isAr = lang === 'ar';

  const [activeTab, setActiveTab] = useState<TourZoneId>('matterport');

  // Matterport Viewer state
  const [embedStatus, setEmbedStatus] = useState<EmbedStatus>('loading');
  const [iframeKey, setIframeKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState<string | null>(null);
  const viewerContainerRef = useRef<HTMLDivElement>(null);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<EraPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const activeZoneIndex = TOUR_ZONES.findIndex((z) => z.id === activeTab);
  const activeZone = TOUR_ZONES[activeZoneIndex] ?? TOUR_ZONES[0];

  // Pause background WebGL render loop while Matterport 3D tour is active for peak Matterport FPS
  useEffect(() => {
    setPauseBackground3D(activeTab === 'matterport');
    return () => setPauseBackground3D(false);
  }, [activeTab, setPauseBackground3D]);

  const handleRetryMatterport = useCallback(() => {
    setEmbedStatus('loading');
    setFullscreenError(null);
    setIframeKey((prev) => prev + 1);
  }, []);

  // Detect slow or externally blocked Matterport embed (e.g. Cloudflare challenge / X-Frame restriction)
  useEffect(() => {
    if (activeTab !== 'matterport' || embedStatus !== 'loading') return;
    const timer = window.setTimeout(() => {
      setEmbedStatus((curr) => (curr === 'loading' ? 'delayed' : curr));
    }, 8500);
    return () => window.clearTimeout(timer);
  }, [activeTab, embedStatus, iframeKey]);

  // Track Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    setFullscreenError(null);
    const target = viewerContainerRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        if (typeof target.requestFullscreen === 'function') {
          await target.requestFullscreen();
        } else {
          setFullscreenError(
            isAr
              ? 'المتصفح الحالي لا يدعم ملء الشاشة المضمن؛ يمكنك فتح الجولة في نافذة مستقلة.'
              : 'Inline fullscreen is unavailable on this browser; please open the tour in a new window.',
          );
        }
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setFullscreenError(
        isAr
          ? 'تعذر تفعيل ملء الشاشة داخل الإطار الحالي؛ استخدم زر «فتح الجولة في نافذة مستقلة» لتجربة ملء الشاشة الكاملة.'
          : 'Fullscreen is restricted by the host frame; use "Open Tour in New Window" for full-screen exploration.',
      );
    }
  };

  const openLightbox = (photos: EraPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handlePrevZone = () => {
    if (activeZoneIndex > 0) {
      setActiveTab(TOUR_ZONES[activeZoneIndex - 1].id);
    }
  };

  const handleNextZone = () => {
    if (activeZoneIndex < TOUR_ZONES.length - 1) {
      setActiveTab(TOUR_ZONES[activeZoneIndex + 1].id);
    }
  };

  const handleResetToStart = () => {
    setActiveTab('matterport');
    handleRetryMatterport();
  };

  const PrevIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6 pt-8 sm:pt-10 pb-20">
      {/* Virtual Tour Dashboard Header */}
      <div className="kemet-card rounded-2xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[#E5C158] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'لوحة الجولة الافتراضية الحقيقية · KEMET 360' : 'Virtual Tour Dashboard · KEMET 360'}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#F5EFE2]">
              {isAr ? 'الجولة الافتراضية والمعارض المتحفية' : 'Virtual Tours & Museum Galleries'}
            </h1>
            <p className="text-xs sm:text-sm text-[#BCAE93] max-w-3xl leading-relaxed">
              {activeZone.description[lang]}
            </p>
          </div>

          {/* Dashboard Quick Controls: Prev / Next / Reset */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrevZone}
              disabled={activeZoneIndex <= 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151922] px-3.5 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37]/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <PrevIcon className="w-3.5 h-3.5" />
              <span>{isAr ? 'السابق' : 'Previous'}</span>
            </button>

            <button
              type="button"
              onClick={handleNextZone}
              disabled={activeZoneIndex >= TOUR_ZONES.length - 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151922] px-3.5 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37]/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>{isAr ? 'التالي' : 'Next'}</span>
              <NextIcon className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleResetToStart}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-2 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/20 transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isAr ? 'نقطة البداية' : 'Reset Tour'}</span>
            </button>
          </div>
        </div>

        {/* Active Location Breadcrumb & Zone Switcher Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#D9CEB8]">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="font-semibold text-[#E5C158]">
              {isAr ? `المحطة ${activeZoneIndex + 1} من ${TOUR_ZONES.length}:` : `Stop ${activeZoneIndex + 1} of ${TOUR_ZONES.length}:`}
            </span>
            <span>{activeZone.location[lang]}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={isAr ? 'مناطق الجولة الافتراضية' : 'Virtual Tour Zones'}>
            {TOUR_ZONES.map((zone) => {
              const isSelected = activeTab === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(zone.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/25'
                      : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
                  }`}
                >
                  {zone.id === 'matterport' && <Video className="w-4 h-4" />}
                  {zone.id === 'tahrir-halls' && <Compass className="w-4 h-4" />}
                  {zone.id === 'gem-ext' && <Compass className="w-4 h-4" />}
                  {zone.id === 'gem-int' && <Layers className="w-4 h-4" />}
                  <span>{zone.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ZONE 1: TAHRIR MATTERPORT VIRTUAL TOUR */}
      {activeTab === 'matterport' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="kemet-card rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[#E5C158] text-xs font-semibold mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'الجولة الافتراضية الرسمية — المتحف المصري بالتحرير (توت عنخ آمون)' : 'Official Tahrir Museum Virtual Tour (Tutankhamun)'}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#F5EFE2]">
                  {isAr ? 'جولة Matterport الافتراضية التفاعلية 360°' : 'Interactive Matterport 360° Virtual Tour'}
                </h2>
                <p className="text-xs sm:text-sm text-[#F5EFE2]/75 max-w-3xl mt-1 leading-relaxed">
                  {isAr
                    ? 'تجول افتراضياً داخل قاعات ومجموعة الملك توت عنخ آمون في المتحف المصري بالتحرير عبر الرابط الرسمي لوزارة السياحة والآثار على Matterport.'
                    : 'Walk through the Tutankhamun galleries inside the Egyptian Museum in Tahrir via the official Ministry Matterport tour.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleRetryMatterport}
                  className="px-4 py-2.5 rounded-xl border border-white/15 bg-[#151922] text-[#F5EFE2] font-semibold text-xs hover:border-[#D4AF37]/60 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${embedStatus === 'loading' ? 'animate-spin' : ''}`} />
                  <span>{isAr ? 'إعادة تحميل الجولة' : 'Reload Tour'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="px-4 py-2.5 rounded-xl border border-white/15 bg-[#151922] text-[#F5EFE2] font-semibold text-xs hover:border-[#D4AF37]/60 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  <span>{isFullscreen ? (isAr ? 'إنهاء ملء الشاشة' : 'Exit Fullscreen') : (isAr ? 'ملء الشاشة' : 'Fullscreen')}</span>
                </button>

                <a
                  href={MATTERPORT_TOUR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold text-xs hover:bg-[#E5C158] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-lg"
                >
                  <span>{isAr ? 'فتح الجولة في نافذة مستقلة' : 'Open Tour in New Window'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {fullscreenError && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 flex items-center gap-2">
                <Info className="w-4 h-4 shrink-0" />
                <span>{fullscreenError}</span>
              </div>
            )}

            {/* Status Banners when delayed or blocked */}
            {embedStatus === 'delayed' && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-100">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold">
                      {isAr
                        ? 'يستغرق خادم Matterport وقتًا أطول أو قد يمنع التضمين داخل الإطار الحالي'
                        : 'Matterport is taking longer than usual or may restrict embedded frames'}
                    </div>
                    <p className="text-xs text-amber-100/80">
                      {isAr
                        ? 'تطبق منصة Matterport أحيانًا حماية Cloudflare أو قيود ملفات تعريف الارتباط داخل الإطارات المضمنة. يمكنك فتح الجولة مباشرة في نافذة مستقلة أو استكشاف القاعات بالصور الموثقة.'
                        : 'Matterport sometimes enforces Cloudflare verification or third-party cookie checks inside embedded frames. You can open the tour directly in a new tab or explore the verified hall walkthrough.'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleRetryMatterport}
                    className="px-3 py-2 rounded-lg border border-amber-400/40 text-xs font-semibold text-amber-100 hover:bg-amber-500/20 cursor-pointer"
                  >
                    {isAr ? 'إعادة المحاولة' : 'Retry'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tahrir-halls')}
                    className="px-3 py-2 rounded-lg bg-[#2563EB] text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    {isAr ? 'جولة القاعات الموثقة' : 'Verified Hall Tour'}
                  </button>
                </div>
              </div>
            )}

            {/* Matterport Iframe Container with Robust 360 Touch & Mouse Drag Control */}
            <div
              ref={viewerContainerRef}
              className="relative w-full aspect-[4/3] sm:aspect-[16/9] min-h-[340px] sm:min-h-[480px] lg:min-h-[560px] rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#07090E] shadow-2xl select-none"
              style={{ touchAction: 'none' }}
            >
              {/* Interactive Engagement / Touch Activation Overlay */}
              <div
                className="absolute inset-0 z-20 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300 pointer-events-auto cursor-grab active:cursor-grabbing"
                onClick={(e) => {
                  const target = e.currentTarget;
                  target.style.opacity = '0';
                  target.style.pointerEvents = 'none';
                }}
                onTouchStart={(e) => {
                  const target = e.currentTarget;
                  target.style.opacity = '0';
                  target.style.pointerEvents = 'none';
                }}
              >
                <div className="rounded-2xl border border-[#D4AF37]/60 bg-[#090B0F]/90 px-6 py-4 shadow-2xl space-y-2 max-w-sm">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E5C158]">
                    <Sparkles className="w-4 h-4" />
                    <span>{isAr ? 'الجولة الافتراضية التفاعلية 360°' : 'Interactive 360° Virtual Tour'}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F5EFE2]">
                    {isAr ? 'انقر أو اسحب هنا لبدء الجولة' : 'Click or Tap to Interact'}
                  </h3>
                  <p className="text-xs text-[#D9CEB8] leading-relaxed">
                    {isAr
                      ? 'اسحب بإصبعك أو الماوس يمينًا ويسارًا للدوران الكامل 360 درجة، ولأعلى وأسفل لتغيير زاوية الرؤية.'
                      : 'Drag with mouse or touch left/right for 360° rotation and up/down to look around.'}
                  </p>
                  <span className="inline-block mt-1 text-[11px] font-semibold text-[#60A5FA] underline">
                    {isAr ? 'اضغط للبدء' : 'Tap to Start'}
                  </span>
                </div>
              </div>

              {/* Clear Loading State */}
              {embedStatus === 'loading' && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#090B0F]/90 p-6 text-center pointer-events-none">
                  <Loader2 className="w-9 h-9 text-[#D4AF37] animate-spin" />
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#F5EFE2]">
                      {isAr ? 'جاري تحميل الجولة الافتراضية من Matterport...' : 'Loading Matterport 360° Virtual Tour...'}
                    </div>
                    <p className="text-xs text-[#BCAE93] max-w-md">
                      {isAr
                        ? 'يرجى الانتظار بضع ثوانٍ لتحميل المشهد التفاعلي ثلاثي الأبعاد من الخادم الرسمي.'
                        : 'Connecting to the official Matterport tour server.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Explicit Error State (never leave blank screen) */}
              {embedStatus === 'error' ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-[#0D111A] p-6 text-center">
                  <AlertTriangle className="w-10 h-10 text-amber-400" />
                  <div className="space-y-1.5 max-w-lg">
                    <h3 className="text-lg font-bold text-[#F5EFE2]">
                      {isAr ? 'تعذر عرض جولة Matterport داخل الإطار المضمن' : 'Unable to Render Matterport Inside Embedded Frame'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#BCAE93] leading-relaxed">
                      {isAr
                        ? 'قد يفرض مزود الخدمة الخارجي قيودًا على التضمين أو اتصال الشبكة. افتح الجولة في نافذة مستقلة لتشغيلها مباشرة على موقع Matterport، أو انتقل إلى جولة القاعات الموثقة.'
                        : 'The external provider or network policy may prevent inline iframe playback. Open the tour directly in a new tab or explore the verified hall tour.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleRetryMatterport}
                      className="px-4 py-2.5 rounded-xl border border-white/20 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37] cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
                    </button>
                    <a
                      href={MATTERPORT_TOUR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#090B0F] text-xs font-bold hover:bg-[#E5C158] inline-flex items-center gap-2"
                    >
                      <span>{isAr ? 'فتح الجولة في نافذة مستقلة' : 'Open Tour in New Window'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('tahrir-halls')}
                      className="px-4 py-2.5 rounded-xl bg-[#2563EB] text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      {isAr ? 'استكشاف القاعات بالصور الموثقة' : 'Verified Hall Walkthrough'}
                    </button>
                  </div>
                </div>
              ) : (
                <iframe
                  key={iframeKey}
                  src={MATTERPORT_TOUR_URL}
                  title="Tahrir Museum Virtual Tour - Matterport"
                  className="w-full h-full border-0 pointer-events-auto"
                  allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope; autoplay; pointer-lock"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setEmbedStatus('loaded')}
                  onError={() => setEmbedStatus('error')}
                />
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#1A202C] border border-[#2A3447] text-xs text-[#F5EFE2]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block w-2 h-2 rounded-full ${
                    embedStatus === 'loaded'
                      ? 'bg-emerald-400'
                      : embedStatus === 'error'
                        ? 'bg-red-400'
                        : 'bg-amber-400'
                  }`}
                />
                <span>
                  {embedStatus === 'loaded'
                    ? isAr
                      ? 'تم الاتصال بإطار Matterport الرسمي للمتحف المصري بالتحرير (الرابط: my.matterport.com/show/?m=85n8j312Ur4).'
                      : 'Connected to official Matterport frame for the Egyptian Museum Tahrir.'
                    : isAr
                      ? 'المصدر: توثيق Matterport الرسمي للمتحف المصري بالتحرير (وزارة السياحة والآثار).'
                      : 'Source: Official Matterport documentation of the Egyptian Museum Tahrir.'}
                </span>
              </div>
              <a
                href="https://egymonuments.gov.eg/ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline flex items-center gap-1 shrink-0"
              >
                {isAr ? 'بوابة الآثار المصرية الرسمية ↗' : 'Official Egyptian Monuments Portal ↗'}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ZONE 2: VERIFIED HALL-BY-HALL MUSEUM WALKTHROUGH (TAHRIR + FIRESTORE) */}
      {activeTab === 'tahrir-halls' && (
        <div className="animate-fadeIn">
          <MuseumTourSection />
        </div>
      )}

      {/* ZONE 3: GEM EXTERIOR EXPLORATION */}
      {activeTab === 'gem-ext' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold mb-2">
                  <Compass className="w-3.5 h-3.5" />
                  {isAr ? 'المتحف المصري الكبير (GEM) — الاستكشاف الخارجي' : 'Grand Egyptian Museum — Exterior Exploration'}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[#F5EFE2]">
                  {isAr ? 'الواجهة المعمارية والمحيط الجغرافي لهضبة الجيزة' : 'Architectural Facade & Giza Plateau Surroundings'}
                </h2>
                <p className="text-sm text-[#F5EFE2]/75 max-w-3xl mt-1">
                  {isAr
                    ? 'صور فوتوغرافية حقيقية موثقة للواجهة المعمارية للمتحف المصري الكبير بالرماية وإطلالته على هضبة الجيزة.'
                    : 'Verified photography of the Grand Egyptian Museum architectural facade and adjacent Giza Pyramids plateau.'}
                </p>
              </div>

              <a
                href="https://www.gem.gov.eg"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold text-xs hover:bg-[#E5C158] transition-colors flex items-center gap-2 whitespace-nowrap self-start cursor-pointer shadow-lg"
              >
                <span>{isAr ? 'الموقع الرسمي للمتحف الكبير' : 'GEM Official Portal'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-4 text-xs text-[#D9CEB8] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'توضيح توثيقي: لا تتوفر حاليًا جولة Matterport عامة شاملة للمبنى الخارجي أو الساحات المفتوحة للمتحف المصري الكبير؛ لذا نعرض صورًا فوتوغرافية حقيقية موثقة المصدر مع رابط البوابة الرسمية للمتحف.'
                  : 'Transparency Note: A complete public Matterport tour for the Grand Egyptian Museum exterior is not currently published; verified real photographs and the official museum portal are provided below.'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GEM_EXTERIOR_PHOTOS.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(GEM_EXTERIOR_PHOTOS, idx)}
                  className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <SafeImage
                      src={photo.src}
                      alt={photo.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40 shadow-lg">
                        <ZoomIn className="w-4 h-4" />
                        {isAr ? 'تكبير المشهد' : 'Zoom View'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs text-[#D4AF37] font-medium">{photo.periodOrDate[lang]}</span>
                      <h3 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors mt-1">
                        {photo.title[lang]}
                      </h3>
                      <p className="text-xs text-[#F5EFE2]/70 leading-relaxed mt-2">
                        {photo.description[lang]}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#2A3447] flex items-center justify-between text-[11px] text-[#F5EFE2]/60">
                      <span>{photo.attribution} · {photo.license}</span>
                      <span className="text-[#D4AF37] font-semibold">{isAr ? 'معاينة كاملة' : 'Full View'} →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ZONE 4: GEM INTERIOR GALLERIES & ROYAL COLLECTIONS */}
      {activeTab === 'gem-int' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold mb-2">
                  <Layers className="w-3.5 h-3.5" />
                  {isAr ? 'المتحف المصري الكبير (GEM) — المعارض الداخلية والمقتنيات الملكية' : 'Grand Egyptian Museum — Interior Collections & Royal Treasures'}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[#F5EFE2]">
                  {isAr ? 'مجموعات توت عنخ آمون وروائع النحت الملكي' : 'Tutankhamun Collection & Royal Sculpture Masterpieces'}
                </h2>
                <p className="text-sm text-[#F5EFE2]/75 max-w-3xl mt-1">
                  {isAr
                    ? 'صور حقيقية موثقة لأهم المقتنيات الملكية والقطع الأثرية البارزة المعروضة في المتحفين الكبير والتحرير.'
                    : 'Verified photographs of flagship royal treasures and monumental sculptures across the Grand Egyptian Museum and Tahrir.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('matterport')}
                className="px-4 py-2.5 rounded-xl bg-[#D4AF37] text-[#090B0F] text-xs font-bold hover:bg-[#E5C158] transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span>{isAr ? 'انتقل لجولة Matterport 360°' : 'Open Matterport 360° Tour'}</span>
              </button>
            </div>

            <div className="rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-4 text-xs text-[#D9CEB8] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'توضيح توثيقي: لا تتوفر جولة Matterport كاملة لجميع القاعات الداخلية للمتحف المصري الكبير؛ وللحفاظ على الدقة المكانية نعرض صورًا حقيقية موثقة المصدر للقطع والمعروضات الرئيسية، مع إتاحة الجولة التفاعلية 360° لمجموعة توت عنخ آمون عبر Matterport.'
                  : 'Transparency Note: A complete public Matterport walkthrough for all GEM interior galleries is not yet available; verified artifact photographs are presented here alongside the official Tutankhamun Matterport tour.'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GEM_INTERIOR_PHOTOS.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(GEM_INTERIOR_PHOTOS, idx)}
                  className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <SafeImage
                      src={photo.src}
                      alt={photo.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40 shadow-lg">
                        <ZoomIn className="w-4 h-4" />
                        {isAr ? 'تكبير المعروضة' : 'Zoom Exhibit'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs text-[#D4AF37] font-medium">{photo.periodOrDate[lang]}</span>
                      <h3 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors mt-1">
                        {photo.title[lang]}
                      </h3>
                      <p className="text-xs text-[#F5EFE2]/70 leading-relaxed mt-2">
                        {photo.description[lang]}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#2A3447] flex items-center justify-between text-[11px] text-[#F5EFE2]/60">
                      <span className="truncate">{photo.attribution}</span>
                      <span className="text-[#D4AF37] font-semibold shrink-0">{isAr ? 'عرض مفصل' : 'Details'} →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && lightboxPhotos.length > 0 && (
        <EraPhotoLightbox
          photos={lightboxPhotos}
          initialIndex={lightboxIndex}
          eraTitle={activeZone.label[lang]}
          onClose={() => setLightboxOpen(false)}
          lang={lang}
        />
      )}
    </div>
  );
};
export default MuseumPage;
