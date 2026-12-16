import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Route,
  Search,
  X,
} from 'lucide-react';
import { ARCHAEOLOGICAL_SITES, GEOGRAPHIC_ROUTES, GOVERNORATES_LIST } from '../data/sites';
import { ERAS } from '../data/eras';
import { CATEGORY_LABELS } from '../i18n/translations';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { EgyptSatelliteMap } from '../components/EgyptSatelliteMap';
import { filterSites, formatCoordinates, getRouteGeometry } from '../utils/mapLogic';
import type { SiteCategory } from '../types';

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
  const { lang, selectedSiteId, setSelectedSiteId, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | SiteCategory>('all');
  const [governorate, setGovernorate] = useState('all');
  const [eraFilter, setEraFilter] = useState('all');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [focusRequestTick, setFocusRequestTick] = useState(() => (selectedSiteId ? 1 : 0));

  const detailsCardRef = useRef<HTMLDivElement | null>(null);

  const eraOptions = useMemo(() => {
    const represented = new Set(ARCHAEOLOGICAL_SITES.map((s) => s.eraId));
    return ERAS.filter((era) => represented.has(era.id));
  }, []);

  const filteredSites = useMemo(
    () =>
      filterSites(ARCHAEOLOGICAL_SITES, {
        search,
        category,
        governorate,
        eraId: eraFilter,
      }),
    [search, category, governorate, eraFilter],
  );

  const activeSite = useMemo(() => {
    if (selectedSiteId) {
      const found = filteredSites.find((s) => s.id === selectedSiteId);
      if (found) return found;
    }
    return filteredSites[0] ?? null;
  }, [filteredSites, selectedSiteId]);

  const activeRoute = useMemo(
    () => GEOGRAPHIC_ROUTES.find((r) => r.id === selectedRouteId) ?? null,
    [selectedRouteId],
  );

  const activeRouteGeometry = useMemo(
    () => (activeRoute ? getRouteGeometry(activeRoute, ARCHAEOLOGICAL_SITES) : null),
    [activeRoute],
  );

  // Trigger map focus if page opened via deep-link with a selectedSiteId
  useEffect(() => {
    if (selectedSiteId) {
      setFocusRequestTick((t) => t + 1);
    }
  }, [selectedSiteId]);

  const handleSelectFromDirectory = (siteId: string) => {
    setSelectedSiteId(siteId);
    setFocusRequestTick((t) => t + 1);
  };

  const handleInspectDetails = (siteId: string) => {
    setSelectedSiteId(siteId);
    detailsCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const hasActiveFilters =
    search.trim().length > 0 ||
    category !== 'all' ||
    governorate !== 'all' ||
    eraFilter !== 'all';

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="kemet-card rounded-2xl p-6 sm:p-8 space-y-2 border-[#14B8A6]/35">
        <div className="text-xs font-semibold text-[#2DD4BF]">
          KEMET 360 · خريطة مصر الجغرافية بالأقمار الصناعية
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
          {lang === 'ar' ? 'اكتشف مصر والمواقع الأثرية' : 'Explore Egypt – Satellite Archaeological Map'}
        </h1>
        <p className="text-sm text-[#D9CEB8] max-w-3xl">
          {lang === 'ar'
            ? 'خريطة جغرافية حقيقية لمصر بصور الأقمار الصناعية (Esri World Imagery) وطبقة OpenStreetMap للأسماء والطرق، تتيح استكشاف المواقع الأثرية بإحداثياتها الدقيقة ومساراتها الجغرافية وربطها مباشرة بالعصور التاريخية.'
            : 'Real interactive satellite map of Egypt powered by Esri World Imagery and OpenStreetMap overlays, linking verified monument coordinates directly to Historical Eras and Timeline dossiers.'}
        </p>
      </div>

      {/* Filter, Search & Era Controls */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="relative md:col-span-6">
            <Search
              className="w-4 h-4 text-[#8E826D] absolute top-1/2 -translate-y-1/2 start-3.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label={lang === 'ar' ? 'ابحث عن موقع أثري' : 'Search archaeological site'}
              placeholder={
                lang === 'ar'
                  ? 'ابحث عن معلم أثري أو محافظة أو عصر...'
                  : 'Search monument, governorate, or era...'
              }
              className="w-full rounded-xl border border-white/15 bg-[#11151E] ps-10 pe-4 py-2.5 text-sm text-[#F5EFE2] placeholder:text-[#8E826D] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value)}
            aria-label={lang === 'ar' ? 'تصفية حسب العصر التاريخي' : 'Filter by historical era'}
            className="md:col-span-3 rounded-xl border border-white/15 bg-[#11151E] px-3.5 py-2.5 text-sm text-[#F5EFE2] focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="all">
              {lang === 'ar' ? 'جميع العصور التاريخية' : 'All Historical Eras'}
            </option>
            {eraOptions.map((era) => (
              <option key={era.id} value={era.id}>
                {era.name[lang]}
              </option>
            ))}
          </select>

          <select
            value={governorate}
            onChange={(e) => setGovernorate(e.target.value)}
            aria-label={lang === 'ar' ? 'تصفية حسب المحافظة' : 'Filter by governorate'}
            className="md:col-span-3 rounded-xl border border-white/15 bg-[#11151E] px-3.5 py-2.5 text-sm text-[#F5EFE2] focus:border-[#D4AF37] focus:outline-none"
          >
            {GOVERNORATES_LIST.map((g) => (
              <option key={g.id} value={g.id}>
                {g[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Category Segmented Filter Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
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

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('all');
                setGovernorate('all');
                setEraFilter('all');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#E5C158] hover:border-[#D4AF37] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'مسح التصفية' : 'Clear Filters'}</span>
            </button>
          )}
        </div>

        {/* Documented Geographic Corridors / Routes Bar */}
        <div className="rounded-xl border border-white/10 bg-[#11151E] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E5C158]">
              <Route className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'المسارات الأثرية والجغرافية الموثقة'
                  : 'Verified Geographical Heritage Corridors'}
              </span>
            </div>
            {activeRouteGeometry && activeRoute && (
              <span className="text-[11px] font-mono-num text-[#60A5FA]">
                {lang === 'ar'
                  ? `${activeRouteGeometry.resolvedSites.length} محطات · المسافة الجوية ${activeRouteGeometry.totalKm} كم`
                  : `${activeRouteGeometry.resolvedSites.length} stops · ${activeRouteGeometry.totalKm} km corridor`}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedRouteId(null)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedRouteId === null
                  ? 'bg-white/15 text-[#F5EFE2] border border-white/25'
                  : 'bg-black/25 border border-white/10 text-[#BCAE93] hover:border-white/25'
              }`}
            >
              {lang === 'ar' ? 'عرض المواقع فقط' : 'Sites Only'}
            </button>
            {GEOGRAPHIC_ROUTES.map((route) => {
              const active = selectedRouteId === route.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setSelectedRouteId(active ? null : route.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C158] font-semibold'
                      : 'border border-white/10 bg-black/25 text-[#D9CEB8] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: route.color }}
                    aria-hidden="true"
                  />
                  <span>{route.name[lang]}</span>
                </button>
              );
            })}
          </div>

          {activeRoute && (
            <p className="text-xs text-[#BCAE93] leading-relaxed border-t border-white/10 pt-2">
              {activeRoute.description[lang]}
            </p>
          )}
        </div>
      </div>

      {/* Real Satellite Map + Details Card Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Leaflet Real Satellite Map */}
        <div className="lg:col-span-7">
          <EgyptSatelliteMap
            sites={filteredSites}
            allSites={ARCHAEOLOGICAL_SITES}
            activeSiteId={activeSite?.id ?? null}
            focusRequestTick={focusRequestTick}
            activeRoute={activeRoute}
            lang={lang}
            onSelectSite={(id) => setSelectedSiteId(id)}
            onInspectSiteDetails={handleInspectDetails}
            onOpenAcademy={(eraId) => navigate('academy', { eraId })}
            onOpenTimeline={(eraId) => navigate('timeline', { eraId })}
          />
        </div>

        {/* Selected Site Dossier Card + Directory List */}
        <div ref={detailsCardRef} className="lg:col-span-5 space-y-5">
          {activeSite ? (
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#11151E] overflow-hidden">
              {activeSite.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                  <SafeImage
                    src={activeSite.image}
                    alt={lang === 'ar' ? activeSite.nameAr : activeSite.nameEn}
                    fallbackLabel={lang === 'ar' ? activeSite.nameAr : activeSite.nameEn}
                    className="w-full h-full object-cover"
                  />
                  {activeSite.imageSource && (
                    <span className="absolute bottom-2 end-2 rounded bg-black/75 border border-white/10 px-2 py-0.5 text-[10px] text-[#D9CEB8] font-mono-num">
                      {activeSite.imageSource}
                    </span>
                  )}
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs text-[#E5C158] font-semibold">
                    {CATEGORY_LABELS[activeSite.category][lang]} · {activeSite.governorate[lang]}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
                    {lang === 'ar' ? activeSite.nameAr : activeSite.nameEn}
                  </h2>
                  <div className="text-xs text-[#8E826D]">
                    {lang === 'ar' ? activeSite.nameEn : activeSite.nameAr}
                  </div>
                </div>

                <div className="text-xs font-mono-num text-[#BCAE93] border-y border-white/10 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#60A5FA] font-sans font-semibold">{activeSite.era[lang]}</span>
                  <span>{formatCoordinates(activeSite.lat, activeSite.lng, lang)}</span>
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

                {/* Academy, Timeline & Official Portal Actions */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('academy', { eraId: activeSite.eraId })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'ادرس العصر بالأكاديمية' : 'Study in Academy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('timeline', { eraId: activeSite.eraId })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37] cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'الخط الزمني' : 'Timeline'}</span>
                  </button>
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${activeSite.lat}&mlon=${activeSite.lng}#map=16/${activeSite.lat}/${activeSite.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37]"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'عرض على OpenStreetMap' : 'OpenStreetMap'}</span>
                  </a>
                  {activeSite.officialUrl && (
                    <a
                      href={activeSite.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37]"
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
          <div className="rounded-2xl border border-white/10 bg-[#11151E] p-4 space-y-2 max-h-80 overflow-y-auto">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-semibold text-[#8E826D]">
                {lang === 'ar' ? 'دليل المواقع الأثرية' : 'Sites Directory'}
              </h3>
              <span className="text-[11px] font-mono-num text-[#E5C158]">
                {filteredSites.length} / {ARCHAEOLOGICAL_SITES.length}
              </span>
            </div>
            {filteredSites.map((site) => {
              const active = activeSite?.id === site.id;
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => handleSelectFromDirectory(site.id)}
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
