import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EGYPT_MONUMENTS_CATALOG, MonumentCatalogItem, LicenseStatus } from '../data/egyptMonumentsCatalog';
import { EraPhotoLightbox } from '../components/EraPhotoLightbox';
import { SafeImage } from '../components/SafeImage';
import type { EraPhoto, BilingualText } from '../types';
import {
  BookOpen,
  Search,
  ExternalLink,
  ShieldAlert,
  CheckCircle,
  Filter,
  ImageIcon,
  Sparkles,
  Building2,
  Calendar,
  Layers,
  MapPin,
} from 'lucide-react';

export const ImagesLibraryPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLicense, setSelectedLicense] = useState<string>('all');

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<EraPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = [
    { id: 'all', label: { ar: 'جميع الأقسام والفهارس', en: 'All Categories' } },
    { id: 'old-kingdom', label: { ar: 'الدولة القديمة والأهرامات', en: 'Old Kingdom & Pyramids' } },
    { id: 'new-kingdom', label: { ar: 'الدولة الحديثة والمعابد', en: 'New Kingdom & Temples' } },
    { id: 'early-dynastic', label: { ar: 'عصر ما قبل الأسرات والعتيق', en: 'Predynastic & Early Dynastic' } },
    { id: 'museums', label: { ar: 'المتحف المصري ومقتنياته', en: 'Egyptian Museum & Collections' } },
    { id: 'sites', label: { ar: 'المواقع الأثرية والتراث', en: 'Archaeological Sites & Heritage' } },
  ];

  const licenses: { id: string; label: BilingualText }[] = [
    { id: 'all', label: { ar: 'جميع حالات الحقوق', en: 'All License Statuses' } },
    { id: 'open_licensed', label: { ar: 'مرخصة مفتوحة (Open Licensed)', en: 'Open Licensed' } },
    { id: 'public_domain', label: { ar: 'ملكية عامة (Public Domain)', en: 'Public Domain' } },
    { id: 'authorized', label: { ar: 'تصريح رسمي مطلوب (Ministry Policy)', en: 'Ministry Protected' } },
  ];

  const filteredItems = EGYPT_MONUMENTS_CATALOG.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesLic = selectedLicense === 'all' || item.licenseStatus === selectedLicense;
    const matchesQuery =
      !searchQuery ||
      item.title.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.era.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.governorate && item.governorate.ar.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesLic && matchesQuery;
  });

  const openLightboxForCatalog = (item: MonumentCatalogItem) => {
    const photo: EraPhoto = {
      id: item.id,
      src: item.imageUrl,
      title: item.title,
      description: item.description,
      periodOrDate: item.era,
      sourceName: item.sourceName,
      sourceUrl: item.sourcePageUrl,
      license: item.licenseLabel,
      licenseUrl: item.sourcePageUrl,
      attribution: item.attribution,
    };
    setLightboxPhotos([photo]);
    setLightboxIndex(0);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090B0F] text-[#F5EFE2] pb-24 pt-24 px-4 md:px-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm mb-4">
          <Building2 className="w-4 h-4" />
          <span>{isAr ? 'مرجع الموقع الرسمي لوزارة السياحة والآثار المصرية' : 'Official Ministry of Tourism & Antiquities Reference'}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#F5EFE2] mb-4">
          {isAr ? 'مكتبة الصور والفهرس الأثري الموثق' : 'Official Monument & Image Library Catalog'}
        </h1>
        <p className="text-lg text-[#F5EFE2]/70 max-w-3xl mx-auto leading-relaxed">
          {isAr
            ? 'فهرس رقمي شامل يربط الآثار والمتاحف والمعالم المصرية بالبوابة الرسمية للوزارة (egymonuments.gov.eg) مع الالتزام التام بسياسات حقوق الملكية الفكرية وتراخيص الاستخدام.'
            : 'Comprehensive digital catalog referencing the official Egyptian Ministry portal with strict compliance to copyright and licensing policies.'}
        </p>
      </div>

      {/* Copyright Notice Banner */}
      <div className="max-w-7xl mx-auto mb-10 bg-[#151922] border border-[#D4AF37]/40 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center gap-6">
        <div className="p-4 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37]">
          <ShieldAlert className="w-8 h-8 flex-shrink-0" />
        </div>
        <div className="flex-1 space-y-2">
          <h3 className="font-bold text-[#F5EFE2] text-lg">
            {isAr ? 'تنبيه قانوني وحقوق الملكية الفكرية (وزارة السياحة والآثار)' : 'Legal & Copyright Notice (Ministry Policy)'}
          </h3>
          <p className="text-sm text-[#F5EFE2]/70 leading-relaxed">
            {isAr
              ? 'تشير سياسة موقع وزارة السياحة والآثار المصرية إلى أن المحتوى والصور محميان بحقوق الملكية. يعتمد هذا الفهرس على توثيق المصادر والروابط الرسمية وتراخيص الاستخدام المفتوحة (مثل المعرفة العامة و Wikimedia Commons) مع إتاحة روابط البوابة الأصلية للمراجعة الرسمية.'
              : 'Ministry policies protect official imagery. This catalog documents official source URLs and open-licensed archival alternatives while pointing to the primary portal.'}
          </p>
        </div>
        <a
          href="https://egymonuments.gov.eg/ar/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold text-xs hover:bg-[#C5A028] transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <span>{isAr ? 'زيارة موقع الوزارة الرسمي' : 'Visit Official Portal'}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Search & Filters */}
      <div className="max-w-7xl mx-auto space-y-6 mb-12">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#12161F] p-4 rounded-2xl border border-[#D4AF37]/20">
          <div className="relative w-full md:w-96">
            <Search className="absolute right-3 top-3.5 w-5 h-5 text-[#F5EFE2]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث في الفهرس والمعالم...' : 'Search catalog and monuments...'}
              className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 pr-10 text-[#F5EFE2] placeholder-[#F5EFE2]/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#D4AF37] text-[#090B0F] font-bold'
                    : 'bg-[#1A202C] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/40'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* License Filter */}
        <div className="flex flex-wrap items-center gap-3 bg-[#12161F] p-4 rounded-xl border border-[#2A3447]">
          <span className="text-xs font-semibold text-[#D4AF37] flex items-center gap-1.5">
            <Filter className="w-4 h-4" />
            {isAr ? 'تصفية حسب حالة الترخيص:' : 'Filter by License Status:'}
          </span>
          {licenses.map((lic) => (
            <button
              key={lic.id}
              onClick={() => setSelectedLicense(lic.id)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                selectedLicense === lic.id
                  ? 'bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] font-bold'
                  : 'bg-[#1A202C] text-[#F5EFE2]/70 border border-[#2A3447] hover:border-[#D4AF37]/30'
              }`}
            >
              {lic.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all group flex flex-col shadow-xl"
            >
              <div
                onClick={() => openLightboxForCatalog(item)}
                className="relative h-56 overflow-hidden bg-black cursor-pointer"
              >
                <SafeImage
                  src={item.imageUrl}
                  fallbackSrc={item.thumbnailUrl}
                  alt={item.title[lang]}
                  contextLabel={`catalog:${item.id}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151922] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                  {item.era[lang]}
                </span>
                <span className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-white border border-white/20">
                  {item.resolution}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                    <span>{item.sourceName[lang]}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      item.licenseStatus === 'open_licensed' ? 'bg-green-500/10 text-green-400 border border-green-500/30' :
                      item.licenseStatus === 'public_domain' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {item.licenseLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-[#F5EFE2]/70 line-clamp-2">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2A3447] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#F5EFE2]/60">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {item.governorate ? item.governorate[lang] : 'مصر'}
                    </span>
                    <span>{item.attribution}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <a
                      href={item.sourcePageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-xl bg-[#1A202C] border border-[#2A3447] text-[#D4AF37] text-xs font-bold text-center hover:border-[#D4AF37] transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>{isAr ? 'مصدر الوزارة الرسمي' : 'Official Portal'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => openLightboxForCatalog(item)}
                      className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#090B0F] text-xs font-bold hover:bg-[#C5A028] transition-all flex items-center gap-1"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{isAr ? 'عرض' : 'View'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && lightboxPhotos.length > 0 && (
        <EraPhotoLightbox
          photos={lightboxPhotos}
          initialIndex={lightboxIndex}
          eraTitle={isAr ? 'مكتبة الصور والفهرس الأثري' : 'Monument & Image Library Catalog'}
          onClose={() => setLightboxOpen(false)}
          lang={lang}
        />
      )}
    </div>
  );
};
export default ImagesLibraryPage;
