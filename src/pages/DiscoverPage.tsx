import React, { useState } from 'react';
import {
  Compass,
  ExternalLink,
  Landmark,
  MapPin,
  MoveHorizontal,
  Sun,
  Video,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { CULTURAL_ITINERARIES } from '../data/tourism';
import { SafeImage } from '../components/SafeImage';

const PANORAMIC_SCENES = [
  {
    id: 'giza',
    title: { ar: 'بانوراما أهرامات الجيزة وأبو الهول', en: 'Giza Plateau & Great Sphinx Panorama' },
    caption: {
      ar: 'اسحب الشريط أو حرّك المؤشر أفقيًا لاستعراض الهضبة الشرقية والغربية للجيزة.',
      en: 'Adjust the horizon control to pan across the eastern and western Giza vistas.',
    },
    image: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
    siteId: 'giza-pyramids',
  },
  {
    id: 'karnak',
    title: { ar: 'بهو الأعمدة الكبرى بمعابد الكرنك', en: 'Karnak Great Hypostyle Hall' },
    caption: {
      ar: '134 عمودًا حجريًا شاهقًا تتخللها إضاءة الشمس عبر النوافذ الحجرية العليا.',
      en: '134 monumental sandstone columns illuminated through clerestory stone grilles.',
    },
    image: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    siteId: 'karnak-temple',
  },
  {
    id: 'abu-simbel',
    title: { ar: 'واجهة معبد رمسيس الثاني بأبو سمبل', en: 'Abu Simbel Temple Facade' },
    caption: {
      ar: 'تماثيل رمسيس الثاني المنحوتة في صخر النوبة والمنقولة لإنقاذها مع اليونسكو.',
      en: 'Colossal rock-cut statues relocated above Lake Nasser with UNESCO.',
    },
    image: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg',
    siteId: 'abu-simbel',
  },
];

export const DiscoverPage: React.FC = () => {
  const { lang, navigate } = useApp();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [panPercent, setPanPercent] = useState(50);

  const activeScene = PANORAMIC_SCENES[sceneIdx];
  const museums = ARCHAEOLOGICAL_SITES.filter((s) => s.category === 'museums');

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-14">
      {/* Header */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="text-xs font-medium text-[#E5C158]">
          {lang === 'ar' ? 'DISCOVER EGYPT · دليل الزوار الدولي ثنائي اللغة' : 'DISCOVER EGYPT · Bilingual Cultural Tourism Guide'}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
          {lang === 'ar' ? 'اكتشف مصر — السياحة الثقافية والمتاحف' : 'Discover Egypt: Cultural Tourism & Museums'}
        </h1>
        <p className="text-sm text-[#BCAE93] max-w-2xl">
          {lang === 'ar'
            ? 'دليل ثقافي موثوق للسياح والزوار بالعربية والإنجليزية: مسارات مقترحة، دليل المتاحف الكبرى، مستعرض بانورامي تفاعلي، وروابط للجولة الافتراضية بالمتحف والخريطة.'
            : 'Curated multi-day itineraries, national museum directory, interactive panoramic explorer, and direct connections to our Matterport Virtual Tour and Map.'}
        </p>
      </div>

      {/* Interactive Panoramic Explorer */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'المستعرض البانورامي التفاعلي للمعالم' : 'Interactive Monument Panoramic Viewer'}
            </h2>
            <p className="text-xs text-[#BCAE93]">{activeScene.caption[lang]}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PANORAMIC_SCENES.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setSceneIdx(i);
                  setPanPercent(50);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  i === sceneIdx
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090B0F]'
                    : 'border-white/15 bg-[#11151E] text-[#D9CEB8] hover:border-[#D4AF37]/50'
                }`}
              >
                {sc.title[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#11151E] overflow-hidden">
          <div className="relative h-[320px] sm:h-[420px] w-full overflow-hidden">
            <SafeImage
              src={activeScene.image}
              alt={activeScene.title[lang]}
              className="w-full h-full object-cover transition-[object-position] duration-150"
              style={{ objectPosition: `${panPercent}% 50%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F]/90 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#F5EFE2]">{activeScene.title[lang]}</h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('map', { siteId: activeScene.siteId })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] shrink-0 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'عرض الموقع على الخريطة' : 'Open on Archaeological Map'}</span>
              </button>
            </div>
          </div>

          <div className="px-6 py-4 flex items-center gap-4 border-t border-white/10">
            <MoveHorizontal className="w-4 h-4 text-[#E5C158] shrink-0" />
            <label htmlFor="pano-slider" className="text-xs text-[#BCAE93] shrink-0">
              {lang === 'ar' ? 'تحريك زاوية الرؤية' : 'Pan Viewpoint'}
            </label>
            <input
              id="pano-slider"
              type="range"
              min={0}
              max={100}
              value={panPercent}
              onChange={(e) => setPanPercent(Number(e.target.value))}
              className="flex-1 accent-[#D4AF37] cursor-pointer"
            />
            <span className="font-mono-num text-xs text-[#E5C158] w-10 text-end">
              {panPercent}%
            </span>
          </div>
        </div>
      </section>

      {/* Curated Cultural Itineraries */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'مسارات السياحة الثقافية المقترحة' : 'Curated Cultural Heritage Itineraries'}
          </h2>
          <p className="text-sm text-[#BCAE93]">
            {lang === 'ar'
              ? 'خطط رحلتك الثقافية وفق التسلسل التاريخي والجغرافي للمواقع المصرية.'
              : 'Plan chronological multi-day cultural visits across Egypt’s historic regions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CULTURAL_ITINERARIES.map((route) => (
            <article
              key={route.id}
              className="rounded-2xl border border-white/10 bg-[#11151E] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                <SafeImage
                  src={route.image}
                  alt={route.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-num text-[#E5C158]">
                    <span>{route.region[lang]}</span>
                    <span>{route.duration[lang]}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5EFE2]">{route.title[lang]}</h3>
                  <p className="text-xs text-[#BCAE93] leading-relaxed">{route.description[lang]}</p>
                  <ul className="space-y-1.5 text-xs text-[#D9CEB8] list-disc ps-4">
                    {route.stops.map((stop, idx) => (
                      <li key={idx}>{stop[lang]}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#0A0D14] p-3 text-[11px] text-[#BCAE93]">
                  <strong className="text-[#E5C158]">
                    {lang === 'ar' ? 'إرشاد للزائر: ' : 'Visitor Tip: '}
                  </strong>
                  {route.tips[lang]}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Egyptian Museums Directory */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'دليل المتاحف المصرية الكبرى' : 'Directory of Major Egyptian Museums'}
            </h2>
            <p className="text-sm text-[#BCAE93]">
              {lang === 'ar'
                ? 'أبرز المتاحف الوطنية التي تحفظ التراث المصري وتقدم تجارب عرض عالمية.'
                : 'Premier national museums preserving Egypt’s continuous artistic and historical heritage.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('museum')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/20 cursor-pointer"
          >
            <Video className="w-4 h-4" />
            <span>{lang === 'ar' ? 'الجولة الافتراضية الحقيقية (Matterport)' : 'Real Virtual Tour (Matterport)'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {museums.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-white/10 bg-[#11151E] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#60A5FA]">
                  <Landmark className="w-4 h-4" />
                  <span>{m.governorate[lang]}</span>
                </div>
                <h3 className="text-base font-bold text-[#F5EFE2]">
                  {lang === 'ar' ? m.nameAr : m.nameEn}
                </h3>
                <p className="text-xs text-[#BCAE93] leading-relaxed">{m.summary[lang]}</p>
                <p className="text-[11px] text-[#8E826D]">{m.visitorInfo[lang]}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => navigate('map', { siteId: m.id })}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-bold text-[#090B0F] cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'على الخريطة' : 'On Map'}</span>
                </button>
                {m.officialUrl && (
                  <a
                    href={m.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#E8D8B8] hover:border-[#D4AF37]"
                  >
                    <span>{lang === 'ar' ? 'الموقع الرسمي' : 'Official Portal'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visitor Etiquette & Planning */}
      <section className="rounded-2xl border border-[#2563EB]/30 bg-[#11151E] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#E5C158]">
            <Sun className="w-4 h-4" />
            <span>{lang === 'ar' ? 'أفضل مواسم الزيارة' : 'Seasonal Planning'}</span>
          </div>
          <p className="text-xs text-[#D9CEB8] leading-relaxed">
            {lang === 'ar'
              ? 'يعد الخريف والشتاء والربيع (أكتوبر–أبريل) الأنسب لمدن الصعيد مثل الأقصر وأسوان، بينما توفر الزيارات الصباحية طقسًا معتدلًا طوال العام.'
              : 'October through April offers ideal weather for Luxor and Aswan; early morning entry is recommended year-round across plateau monuments.'}
          </p>
        </div>
        <div className="space-y-2">
          <div className="text-sm font-bold text-[#E5C158]">
            {lang === 'ar' ? 'آداب الحفاظ على الآثار' : 'Monument Preservation Etiquette'}
          </div>
          <p className="text-xs text-[#D9CEB8] leading-relaxed">
            {lang === 'ar'
              ? 'الامتناع التام عن لمس النقوش والأحجار الجدارية، وعدم استخدام فلاش الكاميرا داخل المقابر، والالتزام بالمسارات المخصصة.'
              : 'Never touch carved reliefs or stonework, disable camera flash inside tombs, and follow designated preservation walkways.'}
          </p>
        </div>
        <div className="space-y-2">
          <div className="text-sm font-bold text-[#E5C158]">
            {lang === 'ar' ? 'الحجز الرسمي المسبق' : 'Official Ticketing'}
          </div>
          <p className="text-xs text-[#D9CEB8] leading-relaxed">
            {lang === 'ar'
              ? 'تحقق دائمًا من الأسعار الرسمية ومواعيد الإجازات عبر بوابات وزارة السياحة والآثار والمتاحف الوطنية المعتمدة.'
              : 'Verify current ticket fees and seasonal hours directly through the official Ministry of Tourism and Antiquities portals.'}
          </p>
        </div>
      </section>
    </div>
  );
};
