import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Crown,
  Gamepad2,
  Image as ImageIcon,
  Landmark,
  MapPin,
  PenTool,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../i18n/translations';
import { ERAS } from '../data/eras';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { HISTORICAL_FIGURES } from '../data/figures';
import { MUSEUM_ARTIFACTS } from '../data/museum';
import { SafeImage } from '../components/SafeImage';
import { HieroglyphGlyph } from '../components/HieroglyphGlyph';
import {
  PharaonicDivider,
  ScrollReveal,
  TempleCornerAccents,
  WingedSolarEmblem,
} from '../components/PharaonicDecor';
import type { PageId } from '../types';

interface PortalDirectoryCard {
  id: PageId;
  glyph: string;
  accent: 'gold' | 'lapis' | 'turquoise';
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  icon: React.FC<{ className?: string }>;
}

const PLATFORM_PORTALS: PortalDirectoryCard[] = [
  {
    id: 'museum',
    glyph: '𓉟',
    accent: 'gold',
    title: { ar: 'الجولة الافتراضية (Matterport)', en: 'Matterport Virtual Tour' },
    subtitle: {
      ar: 'تجول داخل قاعات المتحف المصري بالتحرير والمتحف الكبير.',
      en: 'Explore Tahrir Museum & GEM halls in interactive 360°.',
    },
    icon: Landmark,
  },
  {
    id: 'academy',
    glyph: '𓏟',
    accent: 'lapis',
    title: { ar: 'أكاديمية الحضارة المصرية', en: 'Civilization Academy' },
    subtitle: {
      ar: '14 عصرًا تاريخيًا موثقًا بالمصادر والصور الأثرية والاختبارات.',
      en: '14 verified historical eras with archival photos & quizzes.',
    },
    icon: BookOpen,
  },
  {
    id: 'hieroglyphs',
    glyph: '𓋹',
    accent: 'turquoise',
    title: { ar: 'أكاديمية الهيروغليفية', en: 'Hieroglyphs Academy' },
    subtitle: {
      ar: 'منهج متدرج، قاموس غاردنر، ومعمل الكتابة والتحويل الصوتي.',
      en: 'Structured lessons, Gardiner sign lexicon & writing lab.',
    },
    icon: PenTool,
  },
  {
    id: 'map',
    glyph: '𓈉',
    accent: 'turquoise',
    title: { ar: 'الخريطة الأثرية بالأقمار', en: 'Satellite Heritage Map' },
    subtitle: {
      ar: 'خريطة حقيقية لإحداثيات المعابد والأهرامات ومساراتها.',
      en: 'Real satellite coordinates linking temples & itineraries.',
    },
    icon: MapPin,
  },
  {
    id: 'historian',
    glyph: '𓂀',
    accent: 'lapis',
    title: { ar: 'المؤرخ الذكي', en: 'AI Historian' },
    subtitle: {
      ar: 'تحليل الصور الأثرية والتمييز بين الحقائق والنظريات العلمية.',
      en: 'Artifact analysis distinguishing facts from scholarly theories.',
    },
    icon: Cpu,
  },
  {
    id: 'timeline',
    glyph: '𓇳',
    accent: 'gold',
    title: { ar: 'الخط الزمني الذكي', en: 'Interactive Timeline' },
    subtitle: {
      ar: '7000 عام من التاريخ المصري في شريط زمني تفاعلي.',
      en: 'Seven millennia of Egyptian history across one track.',
    },
    icon: Clock,
  },
  {
    id: 'kings',
    glyph: '𓇓',
    accent: 'gold',
    title: { ar: 'موسوعة الملوك والشخصيات', en: 'Kings & Figures' },
    subtitle: {
      ar: 'سير الفراعنة والملكات والعلماء مع الخراطيش الملكية.',
      en: 'Monarchs, queens & scholars with royal cartouches.',
    },
    icon: Crown,
  },
  {
    id: 'quest',
    glyph: '𓆣',
    accent: 'gold',
    title: { ar: 'مغامرات عبر الزمن', en: 'Kemet Quest Games' },
    subtitle: {
      ar: '5 ألعاب تعليمية وتحديات أثرية مع شارات ونقاط XP.',
      en: '5 archaeological knowledge games with XP and badges.',
    },
    icon: Gamepad2,
  },
  {
    id: 'galleries',
    glyph: '𓅓',
    accent: 'lapis',
    title: { ar: 'معارض الصور والمقتنيات', en: 'Museum Galleries' },
    subtitle: {
      ar: 'صور أرشيفية حقيقية موثقة لقاعات المتحف والمعالم.',
      en: 'Verified archival photography of halls and monuments.',
    },
    icon: ImageIcon,
  },
  {
    id: 'discover',
    glyph: '𓊹',
    accent: 'turquoise',
    title: { ar: 'السياحة الثقافية', en: 'Cultural Tourism' },
    subtitle: {
      ar: 'مسارات سياحية ثقافية ومستعرض بانورامي تفاعلي.',
      en: 'Curated cultural itineraries & panoramic monument views.',
    },
    icon: Compass,
  },
];

export const HomePage: React.FC = () => {
  const { lang, navigate, progress, reducedMotion, setExplore3D } = useApp();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const featuredSites = ARCHAEOLOGICAL_SITES.slice(0, 4);
  const featuredEras = ERAS.slice(0, 6);

  // Subtle 3D tilt parallax on hero artifact showcase
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 12, y: y * 12 });
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Immersive Pharaonic Gateway Hero over 3D Temple Backdrop */}
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        className="relative min-h-[86vh] flex items-center overflow-hidden border-b border-[#D4AF37]/25"
      >
        {/* Subtle readability scrim preserving full 3D depth of temple & columns */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#07090F]/55 via-[#07090F]/35 to-[#07090F]/85 pointer-events-none"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Primary Gateway Typography & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <WingedSolarEmblem className="w-24 sm:w-28 h-7" />
                  <span className="font-display text-lg sm:text-xl font-bold tracking-[0.22em] bg-gradient-to-r from-[#FFF0B8] via-[#E5C158] to-[#C69B2B] bg-clip-text text-transparent">
                    {UI_COPY.brand}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#E5C158]">
                  {UI_COPY.hero.kicker[lang]}
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.18] text-[#F5EFE2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
                {UI_COPY.hero.title[lang]}
              </h1>

              <p className="text-base sm:text-lg text-[#E4D9C4] leading-relaxed max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                {UI_COPY.hero.subtitle[lang]}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('academy')}
                  className="kemet-btn-gold inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('museum')}
                  className="kemet-btn-outline inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Landmark className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                </button>
                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => setExplore3D(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2DD4BF]/40 bg-[#0D1622]/85 px-5 py-3.5 text-sm font-semibold text-[#2DD4BF] hover:border-[#2DD4BF] hover:bg-[#132234] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'استكشاف المعبد 3D' : 'Explore 3D Temple'}</span>
                  </button>
                )}
              </div>

              {/* Clean unboxed typographic credentials line */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#CBBF9F]">
                <span>{lang === 'ar' ? `${ERAS.length} عصرًا تاريخيًا موثقًا` : `${ERAS.length} Verified Eras`}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'ar' ? 'جولة Matterport الرسمية' : 'Official Matterport Tour'}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'ar' ? 'أكاديمية الهيروغليفية والمؤرخ الذكي' : 'Hieroglyphs & AI Historian'}</span>
              </div>
            </div>

            {/* Museum Vitrine: Real Golden Mask of Tutankhamun */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `perspective(900px) rotateY(${mousePos.x * 0.45}deg) rotateX(${-mousePos.y * 0.45}deg) translate3d(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px, 0)`,
                        transition: 'transform 160ms ease-out',
                      }
                }
                className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.92),0_0_40px_-12px_rgba(212,175,55,0.35)] bg-[#0A0D14] group"
              >
                <SafeImage
                  src="/era-photos/new-kingdom/04-tutankhamun-mask.jpg"
                  alt={
                    lang === 'ar'
                      ? 'قناع الملك توت عنخ آمون الذهبي الأصلي'
                      : 'Original Golden Mask of King Tutankhamun'
                  }
                  priority={true}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <TempleCornerAccents />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090F]/95 via-[#07090F]/25 to-transparent flex items-end p-6">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-[#E5C158] tracking-wide">
                      {lang === 'ar' ? 'درة المتحف المصري بالتحرير' : 'Tahrir Museum Masterpiece'}
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#F5EFE2]">
                      {lang === 'ar' ? 'قناع الملك توت عنخ آمون' : 'Mask of Tutankhamun'}
                    </h2>
                    <p className="text-xs text-[#BCAE93]">
                      {lang === 'ar'
                        ? 'الأسرة الثامنة عشرة · ذهب ولازورد وعقيق · صورة أرشيفية موثقة'
                        : '18th Dynasty · Gold, Lapis Lazuli & Carnelian · Verified Archive'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: 3D Carved Stone & Gold Platform Portals */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {lang === 'ar' ? 'بوابات استكشاف KEMET 360' : 'KEMET 360 Discovery Portals'}
              </h2>
              <p className="text-sm text-[#BCAE93] max-w-2xl">
                {lang === 'ar'
                  ? 'انتقل مباشرة بين متاحف مصر الافتراضية، العصور الموثقة، الخريطة الأثرية، وأكاديمية الهيروغليفية.'
                  : 'Navigate directly across Egypt’s virtual museums, documented eras, satellite map, and hieroglyphs academy.'}
              </p>
            </div>
            <span className="font-hieroglyph text-2xl text-[#E5C158]/80 select-none" aria-hidden="true">
              𓋹 𓇳 𓂀
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PLATFORM_PORTALS.map((portal) => {
              const Icon = portal.icon;
              const accentClass =
                portal.accent === 'lapis'
                  ? 'kemet-card-lapis'
                  : portal.accent === 'turquoise'
                    ? 'kemet-card border-[#14B8A6]/35 hover:border-[#2DD4BF]/70'
                    : 'kemet-card';
              const iconColor =
                portal.accent === 'lapis'
                  ? 'text-[#60A5FA]'
                  : portal.accent === 'turquoise'
                    ? 'text-[#2DD4BF]'
                    : 'text-[#E5C158]';

              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => navigate(portal.id)}
                  className={`${accentClass} kemet-card-interactive group text-start rounded-xl p-5 flex flex-col justify-between gap-4 cursor-pointer`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4AF37]/25 bg-[#090C14]/80 ${iconColor}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-hieroglyph text-2xl text-[#E5C158]/45 group-hover:text-[#E5C158]/90 transition-colors"
                    >
                      {portal.glyph}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-[#F5EFE2] group-hover:text-[#E5C158] transition-colors">
                      {portal.title[lang]}
                    </h3>
                    <p className="text-xs text-[#BCAE93] leading-relaxed line-clamp-2">
                      {portal.subtitle[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <PharaonicDivider glyph="𓂀" className="mx-auto max-w-[1280px] px-4 sm:px-6" />

      {/* Section: Featured Egyptian Landmarks */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D4AF37]/20 pb-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {UI_COPY.homeSections.landmarksTitle[lang]}
              </h2>
              <p className="text-sm text-[#BCAE93] max-w-2xl">
                {UI_COPY.homeSections.landmarksDesc[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('map')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C158] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'عرض خريطة المواقع' : 'Open Archaeological Map'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSites.map((site) => (
              <button
                key={site.id}
                type="button"
                onClick={() => navigate('map', { siteId: site.id })}
                className="kemet-card kemet-card-interactive group text-start rounded-xl overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D4AF37]/15">
                  <SafeImage
                    src={site.image}
                    alt={lang === 'ar' ? site.nameAr : site.nameEn}
                    fallbackLabel={lang === 'ar' ? site.nameAr : site.nameEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="text-xs text-[#9C8F77]">
                      {site.governorate[lang]} · {site.era[lang]}
                    </div>
                    <h3 className="text-base font-bold text-[#F5EFE2] group-hover:text-[#E5C158] transition-colors">
                      {lang === 'ar' ? site.nameAr : site.nameEn}
                    </h3>
                    <p className="text-xs text-[#BCAE93] line-clamp-2 leading-relaxed">
                      {site.summary[lang]}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Section: Civilizations & Historical Eras */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D4AF37]/20 pb-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {UI_COPY.homeSections.erasTitle[lang]}
              </h2>
              <p className="text-sm text-[#BCAE93] max-w-2xl">
                {UI_COPY.homeSections.erasDesc[lang]}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('timeline')}
                className="text-sm font-medium text-[#D9CEB8] hover:text-[#E5C158] whitespace-nowrap cursor-pointer"
              >
                {lang === 'ar' ? 'الخط الزمني الذكي' : 'Smart Timeline'}
              </button>
              <button
                type="button"
                onClick={() => navigate('academy')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C158] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>{lang === 'ar' ? 'الأكاديمية الكاملة' : 'Full Academy'}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredEras.map((era) => {
              const photoCount = (era.gallery?.length ?? 0) + (era.coverPhoto ? 1 : 0);
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => navigate('academy', { eraId: era.id })}
                  className="kemet-card kemet-card-interactive group text-start rounded-xl overflow-hidden flex flex-col cursor-pointer"
                >
                  {(era.coverPhoto?.src || era.image) && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#D4AF37]/15">
                      <SafeImage
                        src={era.coverPhoto?.src || era.image}
                        alt={era.coverPhoto?.title[lang] ?? era.name[lang]}
                        fallbackLabel={era.name[lang]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-5 space-y-2.5 flex-1">
                    <div className="flex items-center justify-between text-xs text-[#9C8F77] font-mono-num">
                      <span>{String(era.order).padStart(2, '0')}</span>
                      <span>{era.dateRange[lang]}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#E5C158] transition-colors">
                      {era.name[lang]}
                    </h3>
                    <p className="text-sm text-[#BCAE93] leading-relaxed line-clamp-2">
                      {era.summary[lang]}
                    </p>
                    {photoCount > 0 && (
                      <div className="pt-1 text-[11px] font-mono-num text-[#E5C158]/90">
                        {lang === 'ar'
                          ? `${photoCount} صور أثرية موثقة`
                          : `${photoCount} verified photos`}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <PharaonicDivider glyph="𓇳" className="mx-auto max-w-[1280px] px-4 sm:px-6" />

      {/* Section: AI Historian & Kemet Quest Two-Column Feature */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="kemet-card-lapis rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'تحليل الصور الأثرية · إجابات موثقة بالمصادر'
                    : 'Artifact Image Analysis · Source-Grounded Answers'}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {UI_COPY.homeSections.historianTitle[lang]}
              </h2>
              <p className="text-sm text-[#BCAE93] leading-relaxed">
                {UI_COPY.homeSections.historianDesc[lang]}
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('historian')}
                className="kemet-btn-lapis inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>{lang === 'ar' ? 'اسأل المؤرخ الذكي' : 'Ask AI Historian'}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="kemet-card-sandstone rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E5C158]">
                <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? `المستوى الحالي: ${progress.level} · النقاط: ${progress.xp} XP`
                    : `Current Level: ${progress.level} · ${progress.xp} XP`}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {UI_COPY.homeSections.questTitle[lang]}
              </h2>
              <p className="text-sm text-[#BCAE93] leading-relaxed">
                {UI_COPY.homeSections.questDesc[lang]}
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('quest')}
                className="kemet-btn-gold inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold cursor-pointer"
              >
                <span>{lang === 'ar' ? 'ابدأ المغامرات التعليمية' : 'Play Kemet Quest'}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section: Discover Egypt & Cultural Tourism */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="kemet-card grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden items-stretch">
            <div className="lg:col-span-5 min-h-[260px]">
              <SafeImage
                src="/era-photos/islamic/06-citadel-of-saladin.jpg"
                alt={
                  lang === 'ar'
                    ? 'قلعة صلاح الدين والقاهرة التاريخية'
                    : 'Cairo Citadel and Historic Cairo skyline'
                }
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {UI_COPY.homeSections.discoverTitle[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#BCAE93] leading-relaxed">
                {UI_COPY.homeSections.discoverDesc[lang]}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('map')}
                  className="kemet-btn-gold inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold cursor-pointer"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'استكشف خريطة مصر' : 'Interactive Map'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('discover')}
                  className="kemet-btn-outline inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'السياحة الثقافية والمسارات' : 'Cultural Itineraries'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section: Learn Ancient Egyptian Hieroglyphs Spotlight */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="kemet-card-sandstone grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden items-stretch border-[#D4AF37]/40">
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
              <div className="text-xs font-semibold text-[#E5C158]">
                {lang === 'ar'
                  ? '«اكتشف لغة المصريين القدماء واقرأ أسرار نقوشهم بنفسك»'
                  : '“Discover the language of the ancient Egyptians and read their inscriptions yourself”'}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                {UI_COPY.homeSections.hieroglyphsTitle[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#BCAE93] leading-relaxed">
                {UI_COPY.homeSections.hieroglyphsDesc[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('hieroglyphs')}
                  className="kemet-btn-gold inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'ابدأ تعلم الهيروغليفية' : 'Open Hieroglyphs Academy'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#090B0F]/80 px-4 py-2 text-[#E5C158]">
                  <HieroglyphGlyph glyph="𓋹𓈖𓐍" size="sm" />
                  <span className="font-mono-num text-xs text-[#D9CEB8]">ꜥnḫ · mdw-nṯr</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 min-h-[240px]">
              <SafeImage
                src="/era-photos/ptolemaic/05-rosetta-stone.jpg"
                alt={
                  lang === 'ar'
                    ? 'حجر رشيد ونقوش الهيروغليفية'
                    : 'The Rosetta Stone hieroglyphic inscription'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section: Verifiable Platform Statistics */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
            {UI_COPY.homeSections.statsTitle[lang]}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { value: ERAS.length, label: { ar: 'عصور تاريخية موثقة', en: 'Verified Historical Eras' } },
              { value: HISTORICAL_FIGURES.length, label: { ar: 'ملوك وشخصيات تاريخية', en: 'Kings & Figures' } },
              { value: MUSEUM_ARTIFACTS.length, label: { ar: 'قطع ومعروضات متحفية', en: 'Museum Exhibits' } },
              { value: ARCHAEOLOGICAL_SITES.length, label: { ar: 'مواقع أثرية بإحداثيات', en: 'Mapped Heritage Sites' } },
              { value: 5, label: { ar: 'ألعاب وتحديات معرفية', en: 'Educational Quests' } },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="kemet-card rounded-xl p-5 space-y-1"
              >
                <div className="font-mono-num text-3xl font-bold text-[#E5C158]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#BCAE93]">{stat.label[lang]}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
export default HomePage;
