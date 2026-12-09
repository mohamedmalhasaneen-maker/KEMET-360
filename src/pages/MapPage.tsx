import React, { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Navigation, RotateCcw, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { ARCHAEOLOGICAL_SITES, GOVERNORATES_LIST } from '../data/sites';
import { CATEGORY_LABELS } from '../i18n/translations';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import type { SiteCategory } from '../types';

// Project geographic lat/lng within Egypt (21.5N..31.8N, 24.8E..36.9E) onto 500x540 SVG canvas
function projectEgypt(lat: number, lng: number): { x: number; y: number } {
  const minLng = 24.8;
  const maxLng = 36.8;
  const minLat = 21.5;
  const maxLat = 31.8;
  const x = ((lng - minLng) / (maxLng - minLng)) * 440 + 30;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 480 + 30;
  return { x, y };
}

const CATEGORIES: Array<'all' | SiteCategory> = [
  'all',
  'pyramids',
  'temples',
  'tombs',
  'museums',
  'islamic',
  'coptic',
  'modern',
];

export const MapPage: React.FC = () => {
  const { lang, selectedSiteId, setSelectedSiteId } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | SiteCategory>('all');
  const [governorate, setGovernorate] = useState('all');
  const [zoom, setZoom] = useState(1);

  const filteredSites = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ARCHAEOLOGICAL_SITES.filter((site) => {
      if (category !== 'all' && site.category !== category) return false;
      if (governorate !== 'all' && site.governorateId !== governorate) return false;
      if (!q) return true;
      return (
        site.nameAr.toLowerCase().includes(q) ||
        site.nameEn.toLowerCase().includes(q) ||
        site.governorate.ar.toLowerCase().includes(q) ||
        site.governorate.en.toLowerCase().includes(q)
      );
    });
  }, [search, category, governorate]);

  const activeSite = useMemo(() => {
    if (selectedSiteId) {
      const found = filteredSites.find((s) => s.id === selectedSiteId);
      if (found) return found;
    }
    return filteredSites[0] ?? null;
  }, [filteredSites, selectedSiteId]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="text-xs font-medium text-[#E5C158]">EXPLORE EGYPT · خريطة مصر التفاعلية</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
          {lang === 'ar' ? 'اكتشف مصر والمواقع الأثرية' : 'Explore Egypt – Archaeological Map'}
        </h1>
        <p className="text-sm text-[#BCAE93] max-w-2xl">
          {lang === 'ar'
            ? 'خريطة تفاعلية دقيقة بالإحداثيات الحقيقية لاستكشاف الأهرامات والمعابد والمقابر والمتاحف والتراث الإسلامي والقبطي والحديث.'
            : 'Interactive map with verified coordinates to explore pyramids, temples, tombs, museums, Islamic, Coptic, and modern landmarks.'}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8E826D] absolute top-1/2 -translate-y-1/2 start-3.5" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label={lang === 'ar' ? 'ابحث عن موقع أثري' : 'Search archaeological site'}
              placeholder={lang === 'ar' ? 'ابحث عن معلم أو محافظة...' : 'Search site or governorate...'}
              className="w-full rounded-xl border border-white/15 bg-[#11151E] ps-10 pe-4 py-2.5 text-sm text-[#F5EFE2] placeholder:text-[#8E826D] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <select
            value={governorate}
            onChange={(e) => setGovernorate(e.target.value)}
            aria-label={lang === 'ar' ? 'تصفية حسب المحافظة' : 'Filter by governorate'}
            className="rounded-xl border border-white/15 bg-[#11151E] px-4 py-2.5 text-sm text-[#F5EFE2] focus:border-[#D4AF37] focus:outline-none"
          >
            {GOVERNORATES_LIST.map((g) => (
              <option key={g.id} value={g.id}>
                {g[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Category Segmented Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const label =
              cat === 'all'
                ? lang === 'ar'
                  ? 'جميع التصنيفات'
                  : 'All Categories'
                : CATEGORY_LABELS[cat][lang];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#D4AF37] text-[#090B0F] font-bold'
                    : 'bg-[#11151E] border border-white/10 text-[#D9CEB8] hover:border-[#D4AF37]/50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Vector Egypt Map Canvas */}
        <div className="lg:col-span-7 rounded-2xl border border-[#D4AF37]/25 bg-[#0C1018] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#8E826D] font-mono-num">
              {lang === 'ar'
                ? `المواقع المعروضة: ${filteredSites.length}`
                : `Displayed sites: ${filteredSites.length}`}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.2).toFixed(2))))}
                aria-label={lang === 'ar' ? 'تصغير الخريطة' : 'Zoom out map'}
                className="p-1.5 rounded-lg border border-white/15 bg-[#11151E] text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label={lang === 'ar' ? 'إعادة ضبط الخريطة' : 'Reset zoom'}
                className="p-1.5 rounded-lg border border-white/15 bg-[#11151E] text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, Number((z + 0.2).toFixed(2))))}
                aria-label={lang === 'ar' ? 'تكبير الخريطة' : 'Zoom in map'}
                className="p-1.5 rounded-lg border border-white/15 bg-[#11151E] text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative aspect-[5/5.4] w-full overflow-auto rounded-xl border border-white/10 bg-[#080B12]">
            <svg
              viewBox="0 0 500 540"
              className="w-full h-full transition-transform duration-200 origin-center"
              style={{ transform: `scale(${zoom})` }}
              role="img"
              aria-label={lang === 'ar' ? 'خريطة مصر الأثرية' : 'Archaeological Map of Egypt'}
            >
              {/* Subtle Coordinate Graticule */}
              <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
                {[100, 200, 300, 400].map((v) => (
                  <React.Fragment key={v}>
                    <line x1={v} y1="0" x2={v} y2="540" />
                    <line x1="0" y1={v} x2="500" y2={v} />
                  </React.Fragment>
                ))}
              </g>

              {/* Egypt Mainland & Sinai Silhouette (Schematic Geographic Borders) */}
              <path
                d="M 42 54 L 185 68 L 222 52 L 265 44 L 308 58 L 352 62 L 368 78 L 350 112 L 362 155 L 330 198 L 318 145 L 298 115 L 314 176 L 360 278 L 412 405 L 442 508 L 38 508 Z"
                fill="#141923"
                stroke="#D4AF37"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />
              {/* Sinai Peninsula */}
              <path
                d="M 306 58 L 368 72 L 392 128 L 368 188 L 348 164 L 328 116 L 306 96 Z"
                fill="#171D2A"
                stroke="#D4AF37"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />

              {/* Nile River & Delta */}
              <path
                d="M 275 508 C 266 445, 298 400, 315 352 C 330 308, 300 265, 265 220 C 254 185, 268 148, 266 112"
                fill="none"
                stroke="#2563EB"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Rosetta & Damietta Delta Branches */}
              <path
                d="M 266 112 C 248 84, 232 68, 224 54 M 266 112 C 284 82, 296 64, 304 54"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Fayoum Basin */}
              <circle cx="246" cy="148" r="8" fill="#1E3A8A" opacity="0.65" />

              {/* Sea Labels */}
              <text x="155" y="34" fill="#64748B" fontSize="11" textAnchor="middle">
                {lang === 'ar' ? 'البحر المتوسط' : 'Mediterranean Sea'}
              </text>
              <text x="415" y="320" fill="#64748B" fontSize="11" textAnchor="middle" transform="rotate(62 415 320)">
                {lang === 'ar' ? 'البحر الأحمر' : 'Red Sea'}
              </text>

              {/* Archaeological Site Pins */}
              {filteredSites.map((site) => {
                const { x, y } = projectEgypt(site.lat, site.lng);
                const isSelected = activeSite?.id === site.id;
                return (
                  <g
                    key={site.id}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setSelectedSiteId(site.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={lang === 'ar' ? site.nameAr : site.nameEn}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSiteId(site.id);
                      }
                    }}
                  >
                    <circle
                      r={isSelected ? 11 : 6.5}
                      fill={isSelected ? '#E5C158' : '#2563EB'}
                      stroke="#090B0F"
                      strokeWidth="2"
                    />
                    {isSelected && (
                      <circle
                        r="16"
                        fill="none"
                        stroke="#E5C158"
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Site Card + Directory List */}
        <div className="lg:col-span-5 space-y-5">
          {activeSite ? (
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#11151E] overflow-hidden">
              {activeSite.image && (
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                  <SafeImage
                    src={activeSite.image}
                    alt={lang === 'ar' ? activeSite.nameAr : activeSite.nameEn}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs text-[#E5C158]">
                    {CATEGORY_LABELS[activeSite.category][lang]} · {activeSite.governorate[lang]}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
                    {lang === 'ar' ? activeSite.nameAr : activeSite.nameEn}
                  </h2>
                  <div className="text-xs text-[#8E826D]">
                    {lang === 'ar' ? activeSite.nameEn : activeSite.nameAr}
                  </div>
                </div>

                <div className="text-xs font-mono-num text-[#BCAE93] border-y border-white/10 py-2.5 flex items-center justify-between">
                  <span>{activeSite.era[lang]}</span>
                  <span>
                    {activeSite.lat.toFixed(4)}° N, {activeSite.lng.toFixed(4)}° E
                  </span>
                </div>

                <p className="text-sm text-[#D9CEB8] leading-relaxed">
                  {activeSite.summary[lang]}
                </p>

                <div className="rounded-xl border border-white/10 bg-black/25 p-3.5 text-xs text-[#BCAE93] leading-relaxed">
                  <strong className="text-[#E5C158]">
                    {lang === 'ar' ? 'معلومات الزيارة: ' : 'Visitor Notes: '}
                  </strong>
                  {activeSite.visitorInfo[lang]}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activeSite.lat},${activeSite.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'فتح الاتجاهات على الخرائط' : 'Open Directions'}</span>
                  </a>
                  {activeSite.officialUrl && (
                    <a
                      href={activeSite.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'الموقع الرسمي' : 'Official Portal'}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#11151E] p-8 text-center text-sm text-[#BCAE93]">
              {lang === 'ar' ? 'لا توجد مواقع مطابقة للتصفية الحالية.' : 'No sites match the current filters.'}
            </div>
          )}

          {/* Scrollable Directory of Filtered Sites */}
          <div className="rounded-2xl border border-white/10 bg-[#11151E] p-4 space-y-2 max-h-72 overflow-y-auto">
            <h3 className="text-xs font-semibold text-[#8E826D] px-2">
              {lang === 'ar' ? 'قائمة المواقع' : 'Sites Directory'}
            </h3>
            {filteredSites.map((site) => {
              const active = activeSite?.id === site.id;
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setSelectedSiteId(site.id)}
                  className={`w-full text-start rounded-lg px-3 py-2 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37]/15 text-[#E5C158] font-semibold'
                      : 'text-[#D9CEB8] hover:bg-white/5'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{lang === 'ar' ? site.nameAr : site.nameEn}</span>
                  </span>
                  <span className="text-[11px] text-[#8E826D] shrink-0">
                    {site.governorate[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
