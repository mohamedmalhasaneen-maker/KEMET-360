import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { HISTORICAL_FIGURES } from '../data/figures';
import { ERAS } from '../data/eras';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import type { HistoricalFigure } from '../types';

export const KingsPage: React.FC = () => {
  const { lang } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [eraFilter, setEraFilter] = useState('all');
  const [selectedFigure, setSelectedFigure] = useState<HistoricalFigure | null>(null);

  const filteredFigures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HISTORICAL_FIGURES.filter((f) => {
      if (eraFilter !== 'all' && f.eraId !== eraFilter) return false;
      if (!q) return true;
      return (
        f.name.ar.toLowerCase().includes(q) ||
        f.name.en.toLowerCase().includes(q) ||
        f.dynasty.ar.toLowerCase().includes(q) ||
        f.dynasty.en.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, eraFilter]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
          {lang === 'ar' ? 'موسوعة الملوك والملكات والشخصيات التاريخية' : 'Encyclopedia of Kings, Queens & Figures'}
        </h1>
        <p className="text-sm text-[#BCAE93] max-w-2xl">
          {lang === 'ar'
            ? 'قاعدة بيانات موثقة لأبرز الحكام والقادة والعلماء في تاريخ مصر، مع البحث والتصفية حسب العصر والأسرة.'
            : 'A curated directory of Egypt’s monarchs and historical figures with era filtering and academic citations.'}
        </p>
      </div>

      {/* Search & Era Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8E826D] absolute top-1/2 -translate-y-1/2 start-3.5" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={lang === 'ar' ? 'ابحث بالاسم أو الأسرة' : 'Search by name or dynasty'}
            placeholder={lang === 'ar' ? 'ابحث بالاسم أو الأسرة (مثل: خوفو، الأسرة 18...)' : 'Search by name or dynasty...'}
            className="w-full rounded-xl border border-white/15 bg-[#11151E] ps-10 pe-4 py-2.5 text-sm text-[#F5EFE2] placeholder:text-[#8E826D] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <select
          value={eraFilter}
          onChange={(e) => setEraFilter(e.target.value)}
          aria-label={lang === 'ar' ? 'تصفية حسب العصر' : 'Filter by era'}
          className="rounded-xl border border-white/15 bg-[#11151E] px-4 py-2.5 text-sm text-[#F5EFE2] focus:border-[#D4AF37] focus:outline-none"
        >
          <option value="all">{lang === 'ar' ? 'جميع العصور' : 'All Historical Eras'}</option>
          {ERAS.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name[lang]}
            </option>
          ))}
        </select>
      </div>

      {/* Empty State */}
      {filteredFigures.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#11151E] p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#E8D8B8]">
            {lang === 'ar' ? 'لا توجد شخصيات مطابقة لبحثك.' : 'No matching historical figures found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setEraFilter('all');
            }}
            className="rounded-lg border border-[#D4AF37]/40 px-4 py-2 text-xs font-semibold text-[#E5C158] cursor-pointer"
          >
            {lang === 'ar' ? 'إعادة ضبط البحث' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFigures.map((fig) => (
            <button
              key={fig.id}
              type="button"
              onClick={() => setSelectedFigure(fig)}
              className="text-start rounded-xl border border-white/10 bg-[#11151E] overflow-hidden hover:border-[#D4AF37]/60 transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                <SafeImage
                  src={fig.image}
                  alt={fig.name[lang]}
                  fallbackLabel={`${fig.cartoucheGlyphs} · ${fig.name[lang]}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2 flex-1">
                <div className="text-xs text-[#8E826D] font-mono-num">
                  {fig.dynasty[lang]} · {fig.reignPeriod[lang]}
                </div>
                <h2 className="text-lg font-bold text-[#F5EFE2]">{fig.name[lang]}</h2>
                <p className="text-xs text-[#E5C158]">{fig.title[lang]}</p>
                <p className="text-xs text-[#BCAE93] line-clamp-2 leading-relaxed pt-1">
                  {fig.achievements[0]?.[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedFigure && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/35 bg-[#10141D] p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="text-xs font-mono-num text-[#E5C158]">
                  {selectedFigure.eraLabel[lang]} · {selectedFigure.dynasty[lang]} · {selectedFigure.reignPeriod[lang]}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                  {selectedFigure.name[lang]}
                </h2>
                <p className="text-sm text-[#BCAE93]">{selectedFigure.title[lang]}</p>
              </div>
              <button
                type="button"
                aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
                onClick={() => setSelectedFigure(null)}
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#D9CEB8] hover:border-[#D4AF37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedFigure.image && (
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/10">
                <SafeImage
                  src={selectedFigure.image}
                  alt={selectedFigure.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-4 text-sm text-[#D9CEB8]">
              <div>
                <h3 className="font-bold text-[#E5C158] mb-1.5">
                  {lang === 'ar' ? 'أهم الإنجازات' : 'Key Achievements'}
                </h3>
                <ul className="list-disc ps-5 space-y-1">
                  {selectedFigure.achievements.map((a, i) => (
                    <li key={i}>{a[lang]}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-[#E5C158] mb-1.5">
                  {lang === 'ar' ? 'أبرز المعارك والأحداث' : 'Major Battles & Events'}
                </h3>
                <ul className="list-disc ps-5 space-y-1">
                  {selectedFigure.majorEvents.map((e, i) => (
                    <li key={i}>{e[lang]}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-[#E5C158] mb-1.5">
                  {lang === 'ar' ? 'الآثار المرتبطة' : 'Associated Monuments'}
                </h3>
                <ul className="list-disc ps-5 space-y-1">
                  {selectedFigure.monuments.map((m, i) => (
                    <li key={i}>{m[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-white/10 pt-3 text-xs text-[#8E826D] space-y-1">
                <div className="inline-flex items-center gap-1.5 font-semibold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'المصادر التاريخية:' : 'Historical Sources:'}</span>
                </div>
                <div>{selectedFigure.sources.join(' · ')}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
