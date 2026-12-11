import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Cpu, Gamepad2, Landmark, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../i18n/translations';
import { ERAS } from '../data/eras';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { HISTORICAL_FIGURES } from '../data/figures';
import { MUSEUM_ARTIFACTS } from '../data/museum';
import { SafeImage } from '../components/SafeImage';
import { HieroglyphGlyph } from '../components/HieroglyphGlyph';

export const HomePage: React.FC = () => {
  const { lang, navigate, progress } = useApp();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const featuredSites = ARCHAEOLOGICAL_SITES.slice(0, 4);
  const featuredEras = ERAS.slice(0, 6);

  // Parallax mouse state for hero mask
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 15, y: y * 15 });
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Cinematic Hero Section with Tutankhamun Mask on Right */}
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        className="relative min-h-[85vh] flex items-center overflow-hidden border-b border-[#D4AF37]/20 pt-16"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#090B0F] via-[#0D1018] to-[#090B0F]"
        />

        {/* Subtle Golden Ambient Glow behind Mask */}
        <div
          aria-hidden="true"
          className="absolute right-10 top-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-gradient-to-br from-[#D4AF37]/20 via-[#C5A028]/10 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Text, Title, CTAs */}
            <div className="lg:col-span-7 space-y-6 animate-fadeIn">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>{UI_COPY.hero.kicker[lang]}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#F5EFE2]">
                {UI_COPY.hero.title[lang]}
              </h1>
              <p className="text-base sm:text-lg text-[#D9CEB8] leading-relaxed max-w-2xl">
                {UI_COPY.hero.subtitle[lang]}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('academy')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#090B0F] shadow-lg shadow-[#D4AF37]/25 hover:bg-[#E5C158] transition-all cursor-pointer"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('museum')}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/50 bg-[#090B0F]/80 px-7 py-3.5 text-sm font-semibold text-[#F5EFE2] hover:border-[#E5C158] hover:text-[#E5C158] transition-all cursor-pointer"
                >
                  <Landmark className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Real Golden Mask of Tutankhamun with Parallax */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div
                style={{
                  transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
                  transition: 'transform 0.1s ease-out',
                }}
                className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl bg-gradient-to-b from-[#151922] to-[#0A0D14] group"
              >
                <SafeImage
                  src="/era-photos/new-kingdom/04-tutankhamun-mask.jpg"
                  alt={lang === 'ar' ? 'قناع الملك توت عنخ آمون الذهبي الأصلي' : 'Original Golden Mask of King Tutankhamun'}
                  priority={true}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-[#D4AF37] uppercase tracking-widest">
                      {lang === 'ar' ? 'درة المتحف المصري بالتحرير' : 'Tahrir Museum Masterpiece'}
                    </span>
                    <h3 className="text-lg font-bold text-[#F5EFE2]">
                      {lang === 'ar' ? 'قناع الملك توت عنخ آمون' : 'Mask of Tutankhamun'}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Featured Egyptian Landmarks */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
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
              className="group text-start rounded-xl border border-white/10 bg-[#11151E] overflow-hidden hover:border-[#D4AF37]/50 transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={site.image}
                  alt={lang === 'ar' ? site.nameAr : site.nameEn}
                  fallbackLabel={lang === 'ar' ? site.nameAr : site.nameEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="text-xs text-[#8E826D]">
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

      {/* Section: Civilizations & Historical Eras */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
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
                className="group text-start rounded-xl border border-white/10 bg-[#11151E] overflow-hidden hover:border-[#D4AF37]/50 transition-colors flex flex-col cursor-pointer"
              >
                {(era.coverPhoto?.src || era.image) && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                    <SafeImage
                      src={era.coverPhoto?.src || era.image}
                      alt={era.coverPhoto?.title[lang] ?? era.name[lang]}
                      fallbackLabel={era.name[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5 space-y-2.5 flex-1">
                  <div className="flex items-center justify-between text-xs text-[#8E826D] font-mono-num">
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


      {/* Section: AI Historian & Egypt Quest Two-Column Feature */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-2xl border border-[#2563EB]/30 bg-[#0E1422] p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
              <Cpu className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'تحليل الصور الأثرية · إجابات موثقة بالمصادر' : 'Artifact Image Analysis · Source-Grounded Answers'}</span>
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'اسأل المؤرخ الذكي' : 'Ask AI Historian'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#14130E] p-8 flex flex-col justify-between space-y-6">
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'ابدأ المغامرات التعليمية' : 'Play Egypt Quest'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section: Discover Egypt & Cultural Tourism */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-white/10 bg-[#11151E] overflow-hidden items-stretch">
          <div className="lg:col-span-5 min-h-[260px]">
            <SafeImage
              src="/era-photos/islamic/06-citadel-of-saladin.jpg"
              alt={lang === 'ar' ? 'قلعة صلاح الدين والقاهرة التاريخية' : 'Cairo Citadel and Historic Cairo skyline'}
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'استكشف خريطة مصر' : 'Interactive Map'}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('discover')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-[#F5EFE2] hover:border-[#D4AF37] hover:text-[#E5C158] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'السياحة الثقافية والمسارات' : 'Cultural Itineraries'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Learn Ancient Egyptian Hieroglyphs Spotlight */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#14130E] via-[#11151E] to-[#0B0E16] overflow-hidden items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? '«اكتشف لغة المصريين القدماء واقرأ أسرار نقوشهم بنفسك»'
                  : '“Discover the language of the ancient Egyptians and read their inscriptions yourself”'}
              </span>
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
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'ابدأ تعلم الهيروغليفية' : 'Open Hieroglyphs Academy'}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#090B0F]/70 px-4 py-2 text-[#E5C158]">
                <HieroglyphGlyph glyph="𓋹𓈖𓐍" size="sm" />
                <span className="font-mono-num text-xs text-[#D9CEB8]">ꜥnḫ · mdw-nṯr</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[240px]">
            <SafeImage
              src="/era-photos/ptolemaic/05-rosetta-stone.jpg"
              alt={lang === 'ar' ? 'حجر رشيد ونقوش الهيروغليفية' : 'The Rosetta Stone hieroglyphic inscription'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section: Verifiable Platform Statistics */}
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
              className="rounded-xl border border-white/10 bg-[#11151E] p-5 space-y-1"
            >
              <div className="font-mono-num text-3xl font-bold text-[#E5C158]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-[#BCAE93]">{stat.label[lang]}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default HomePage;
