import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Crown,
  Filter,
  Layers,
  Scroll,
  Search,
  ShieldAlert,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { HISTORICAL_FIGURES } from '../data/figures';
import { ERAS } from '../data/eras';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import type { FigureCategory, HistoricalFigure } from '../types';

const CATEGORY_TABS: Array<{ id: FigureCategory | 'all'; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع الشخصيات', en: 'All Figures' },
  { id: 'king', ar: 'الملوك والفراعنة', en: 'Kings & Pharaohs' },
  { id: 'queen', ar: 'الملكات', en: 'Queens' },
  { id: 'statesman', ar: 'رجال الدولة', en: 'Statesmen' },
  { id: 'general', ar: 'القادة العسكريون', en: 'Military Generals' },
  { id: 'scholar', ar: 'العلماء والمفكرون', en: 'Scholars & Sages' },
  { id: 'architect', ar: 'المهندسون والمعماريون', en: 'Architects' },
];

export const KingsPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [eraFilter, setEraFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState<FigureCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'chronological' | 'name'>('chronological');
  const [selectedFigure, setSelectedFigure] = useState<HistoricalFigure | null>(null);

  const filteredFigures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = HISTORICAL_FIGURES.filter((f) => {
      if (eraFilter !== 'all' && f.eraId !== eraFilter) return false;
      if (categoryFilter !== 'all' && f.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        f.name.ar.toLowerCase().includes(q) ||
        f.name.en.toLowerCase().includes(q) ||
        f.dynasty.ar.toLowerCase().includes(q) ||
        f.dynasty.en.toLowerCase().includes(q) ||
        f.title.ar.toLowerCase().includes(q) ||
        f.title.en.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'chronological') {
        return a.chronOrder - b.chronOrder;
      }
      return a.name[lang].localeCompare(b.name[lang]);
    });
  }, [searchQuery, eraFilter, categoryFilter, sortBy, lang]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8 pt-8 sm:pt-10 pb-20">
      {/* Header Banner */}
      <div className="kemet-card-sandstone rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
          <Crown className="w-4 h-4" aria-hidden="true" />
          <span>{isAr ? 'KEMET 360 · الموسوعة التاريخية الشاملة' : 'KEMET 360 · Comprehensive Historical Encyclopedia'}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
          {isAr ? 'موسوعة الملوك والملكات والشخصيات التاريخية' : 'Encyclopedia of Kings, Queens & Historical Figures'}
        </h1>
        <p className="text-sm text-[#D9CEB8] max-w-3xl leading-relaxed">
          {isAr
            ? 'قاعدة بيانات تاريخية منظمة وموثقة تضم الملوك، الحكام، الملكات، القادة العسكريين، العلماء والمعماريين منذ عصور ما قبل الأسرات وحتى العصر الحديث.'
            : 'A meticulously curated historical database documenting Egyptian pharaohs, queens, military leaders, scholars, and architects across seven millennia.'}
        </p>
      </div>

      {/* Search, Era & Category Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8E826D] absolute top-1/2 -translate-y-1/2 start-3.5" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isAr ? 'ابحث بالاسم، اللقب أو الأسرة' : 'Search by name, title, or dynasty'}
              placeholder={isAr ? 'ابحث بالاسم، اللقب أو الأسرة (مثل: خوفو، حتشبسوت، الأسرة 18...)' : 'Search by name, title, or dynasty...'}
              className="w-full rounded-xl border border-white/15 bg-[#11151E] ps-10 pe-4 py-3 text-sm text-[#F5EFE2] placeholder:text-[#8E826D] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={eraFilter}
              onChange={(e) => setEraFilter(e.target.value)}
              aria-label={isAr ? 'تصفية حسب العصر' : 'Filter by era'}
              className="rounded-xl border border-white/15 bg-[#11151E] px-4 py-3 text-sm text-[#F5EFE2] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="all">{isAr ? 'جميع العصور التاريخية' : 'All Historical Eras'}</option>
              {ERAS.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name[lang]}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'chronological' | 'name')}
              aria-label={isAr ? 'ترتيب النتائج' : 'Sort results'}
              className="rounded-xl border border-white/15 bg-[#11151E] px-4 py-3 text-sm text-[#F5EFE2] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="chronological">{isAr ? 'ترتيب زمني (تاريخي)' : 'Chronological Order'}</option>
              <option value="name">{isAr ? 'ترتيب أبجدي بالاسم' : 'Alphabetical Order'}</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2" role="tablist">
          {CATEGORY_TABS.map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D4AF37] text-[#07090F] shadow-[0_4px_16px_rgba(212,175,55,0.35)]'
                    : 'border border-white/15 bg-[#11151E] text-[#D9CEB8] hover:border-[#D4AF37]/50 hover:text-[#F5EFE2]'
                }`}
              >
                {tab[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#8E826D] font-mono-num px-1">
        <span>
          {isAr
            ? `عرض ${filteredFigures.length} شخصية تاريخية موثقة`
            : `Showing ${filteredFigures.length} documented historical figures`}
        </span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-[#E5C158] hover:underline cursor-pointer"
          >
            {isAr ? 'إلغاء البحث' : 'Clear search'}
          </button>
        )}
      </div>

      {/* Figures Grid */}
      {filteredFigures.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#11151E] p-12 text-center space-y-4">
          <ShieldAlert className="w-10 h-10 text-[#E5C158] mx-auto opacity-80" />
          <div className="space-y-1">
            <p className="text-base font-semibold text-[#E8D8B8]">
              {isAr ? 'لا توجد شخصيات مطابقة لمعايير البحث الحالية.' : 'No matching historical figures found.'}
            </p>
            <p className="text-xs text-[#8E826D]">
              {isAr ? 'جرب البحث باسم آخر أو إزالة تصفية العصر والتصنيف.' : 'Try adjusting your search query or filters.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setEraFilter('all');
              setCategoryFilter('all');
            }}
            className="rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2.5 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/20 cursor-pointer"
          >
            {isAr ? 'إعادة ضبط كافة الفلاتر' : 'Reset All Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFigures.map((fig) => {
            const hasVerifiedPhoto = Boolean(fig.image);
            return (
              <button
                key={fig.id}
                type="button"
                onClick={() => setSelectedFigure(fig)}
                className="kemet-card kemet-card-interactive group text-start rounded-2xl overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#D4AF37]/15">
                  <SafeImage
                    src={fig.image}
                    alt={fig.name[lang]}
                    fallbackLabel={fig.cartoucheGlyphs ? `${fig.cartoucheGlyphs}` : fig.name[lang]}
                    fallbackNotice={
                      !hasVerifiedPhoto
                        ? isAr
                          ? 'لا تتوفر صورة أثرية موثقة حاليًا'
                          : 'No verified archival photo available'
                        : undefined
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#9C8F77] font-mono-num">
                      <span className="text-[#E5C158] font-semibold">{fig.dynasty[lang]}</span>
                      <span>{fig.reignPeriod[lang]}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#E5C158] transition-colors">
                      {fig.name[lang]}
                    </h2>
                    <p className="text-xs text-[#D9CEB8] font-medium">{fig.title[lang]}</p>
                    {fig.summary ? (
                      <p className="text-xs text-[#BCAE93] line-clamp-2 leading-relaxed pt-1">
                        {fig.summary[lang]}
                      </p>
                    ) : (
                      <p className="text-xs text-[#BCAE93] line-clamp-2 leading-relaxed pt-1">
                        {fig.achievements[0]?.[lang]}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#8E826D]">
                    <span>{fig.eraLabel[lang]}</span>
                    <span className="text-[#E5C158] group-hover:underline">
                      {isAr ? 'عرض السيرة التفصيلية ←' : 'View Full Chronicle →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Detailed Figure Modal */}
      {selectedFigure && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-[#D4AF37] bg-[#0F131D] p-6 sm:p-8 space-y-6 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/25 pb-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono-num text-[#E5C158]">
                  <Scroll className="w-4 h-4" />
                  <span>{selectedFigure.eraLabel[lang]} · {selectedFigure.dynasty[lang]} · {selectedFigure.reignPeriod[lang]}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                  {selectedFigure.name[lang]}
                </h2>
                <p className="text-sm font-medium text-[#D9CEB8]">{selectedFigure.title[lang]}</p>
                {selectedFigure.cartoucheGlyphs && (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#161B26] px-3 py-1 font-hieroglyph text-lg text-[#E5C158]">
                    <span>{selectedFigure.cartoucheGlyphs}</span>
                  </div>
                )}
              </div>
              <button
                type="button"
                aria-label={isAr ? 'إغلاق' : 'Close'}
                onClick={() => setSelectedFigure(null)}
                className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-[#D9CEB8] hover:border-[#D4AF37] hover:text-[#E5C158] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image / Archival Artifact Box */}
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#07090F]">
              <SafeImage
                src={selectedFigure.image}
                alt={selectedFigure.name[lang]}
                fallbackLabel={selectedFigure.cartoucheGlyphs}
                fallbackNotice={
                  !selectedFigure.image
                    ? isAr
                      ? 'لا تتوفر صورة أثرية موثقة حاليًا لهذه الشخصية'
                      : 'No verified archival photo currently available for this figure'
                    : undefined
                }
                className="w-full h-full object-cover"
              />
            </div>

            {/* Summary / Bio */}
            {selectedFigure.summary && (
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#141A26] p-4 text-sm text-[#F5EFE2] leading-relaxed">
                {selectedFigure.summary[lang]}
              </div>
            )}

            {/* Structured Details */}
            <div className="space-y-5 text-sm text-[#D9CEB8]">
              <div>
                <h3 className="flex items-center gap-2 font-bold text-[#E5C158] mb-2">
                  <Award className="w-4 h-4" />
                  <span>{isAr ? 'أهم الإنجازات والأعمال' : 'Key Achievements'}</span>
                </h3>
                <ul className="list-disc ps-5 space-y-1.5 leading-relaxed">
                  {selectedFigure.achievements.map((a, i) => (
                    <li key={i}>{a[lang]}</li>
                  ))}
                </ul>
              </div>

              {selectedFigure.majorEvents.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 font-bold text-[#E5C158] mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>{isAr ? 'أبرز الأحداث والمعارك التاريخية' : 'Major Battles & Historical Events'}</span>
                  </h3>
                  <ul className="list-disc ps-5 space-y-1.5 leading-relaxed">
                    {selectedFigure.majorEvents.map((e, i) => (
                      <li key={i}>{e[lang]}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedFigure.monuments.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 font-bold text-[#E5C158] mb-2">
                    <Building2 className="w-4 h-4" />
                    <span>{isAr ? 'الآثار والمعابد المرتبطة' : 'Associated Monuments'}</span>
                  </h3>
                  <ul className="list-disc ps-5 space-y-1.5 leading-relaxed">
                    {selectedFigure.monuments.map((m, i) => (
                      <li key={i}>{m[lang]}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Sources & Licensing */}
              <div className="border-t border-white/10 pt-4 text-xs text-[#8E826D] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#D9CEB8]">
                  <BookOpen className="w-4 h-4 text-[#E5C158]" />
                  <span>{isAr ? 'المصادر والمراجع الأكاديمية:' : 'Academic Sources & References:'}</span>
                </div>
                <div>{selectedFigure.sources.join(' · ')}</div>
                {selectedFigure.sourceName && (
                  <div className="flex items-center justify-between pt-1">
                    <span>
                      {isAr ? 'مصدر الصورة:' : 'Image Source:'} {selectedFigure.sourceName[lang]}
                      {selectedFigure.license && ` (${selectedFigure.license})`}
                    </span>
                    {selectedFigure.sourceUrl && (
                      <a
                        href={selectedFigure.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#60A5FA] hover:underline inline-flex items-center gap-1"
                      >
                        <span>{isAr ? 'رابط المصدر' : 'Source Link'}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KingsPage;
