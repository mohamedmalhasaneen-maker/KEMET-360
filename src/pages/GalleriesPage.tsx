import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TAHRIR_MUSEUM_HALLS, MONUMENTS_ENCYCLOPEDIA, MonumentEncyclopediaEntry } from '../data/galleriesData';
import type { EraPhoto, BilingualText } from '../types';
import { EraPhotoLightbox } from '../components/EraPhotoLightbox';
import {
  Image as ImageIcon,
  Search,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Shield,
  Layers,
  MapPin,
  Sparkles,
  Info,
  CheckCircle,
} from 'lucide-react';
import { db } from '../firebase/config';
import { collection, getDocs, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';

export const GalleriesPage: React.FC = () => {
  const { lang, user } = useApp();
  const isAr = lang === 'ar';

  const [activeTab, setActiveTab] = useState<'tahrir' | 'monuments' | 'admin'>('tahrir');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeMonument, setActiveMonument] = useState<MonumentEncyclopediaEntry | null>(null);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentPhotosList, setCurrentPhotosList] = useState<EraPhoto[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number>(0);

  // Firestore dynamic custom photos
  const [customPhotos, setCustomPhotos] = useState<EraPhoto[]>([]);
  const [loadingCustom, setLoadingCustom] = useState<boolean>(false);

  // Admin Form state
  const [newTitleAr, setNewTitleAr] = useState('');
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newDescAr, setNewDescAr] = useState('');
  const [newDescEn, setNewDescEn] = useState('');
  const [newSrcUrl, setNewSrcUrl] = useState('');
  const [newAttribution, setNewAttribution] = useState('');
  const [targetMonumentId, setTargetMonumentId] = useState('giza-pyramids');
  const [adminMsg, setAdminMsg] = useState('');

  useEffect(() => {
    fetchCustomGalleries();
  }, []);

  const fetchCustomGalleries = async () => {
    try {
      setLoadingCustom(true);
      const snap = await getDocs(collection(db, 'galleries'));
      const items: EraPhoto[] = [];
      snap.forEach((d) => {
        const data = d.data();
        items.push({
          id: d.id,
          src: data.src,
          title: data.title,
          description: data.description,
          periodOrDate: data.periodOrDate || { ar: 'صورة مضافة حديثاً', en: 'Newly added photo' },
          sourceName: data.sourceName || { ar: 'موسوعة EGYPT 360', en: 'EGYPT 360 Encyclopedia' },
          sourceUrl: data.sourceUrl || data.src,
          license: data.license || 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          attribution: data.attribution || 'EGYPT 360 Contributor',
        });
      });
      setCustomPhotos(items);
    } catch (err) {
      console.error('Error fetching galleries from Firestore:', err);
    } finally {
      setLoadingCustom(false);
    }
  };

  const handleAddCustomPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitleAr || !newSrcUrl) {
      setAdminMsg(isAr ? 'يرجى إدخال العنوان ورابط الصورة على الأقل.' : 'Please enter title and image URL.');
      return;
    }
    try {
      const id = `custom-${Date.now()}`;
      const payload = {
        src: newSrcUrl,
        title: { ar: newTitleAr, en: newTitleEn || newTitleAr },
        description: { ar: newDescAr || 'صورة أثرية موثقة', en: newDescEn || 'Verified archaeological photo' },
        periodOrDate: { ar: 'أرشيف EGYPT 360', en: 'EGYPT 360 Archive' },
        sourceName: { ar: 'موسوعة EGYPT 360', en: 'EGYPT 360 Encyclopedia' },
        sourceUrl: newSrcUrl,
        license: 'CC BY-SA 4.0',
        attribution: newAttribution || 'EGYPT 360 Community',
        targetMonument: targetMonumentId,
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'galleries', id), payload);
      setAdminMsg(isAr ? 'تمت إضافة الصورة بنجاح وستظهر لجميع الزوار.' : 'Photo added successfully and will display globally.');
      setNewTitleAr('');
      setNewTitleEn('');
      setNewDescAr('');
      setNewDescEn('');
      setNewSrcUrl('');
      setNewAttribution('');
      fetchCustomGalleries();
    } catch (err) {
      console.error('Error adding photo:', err);
      setAdminMsg(isAr ? 'حدث خطأ أثناء حفظ الصورة.' : 'Error saving photo.');
    }
  };

  const handleDeleteCustomPhoto = async (id: string) => {
    if (!confirm(isAr ? 'هل أنت متأكد من حذف هذه الصورة؟' : 'Are you sure you want to delete this photo?')) return;
    try {
      await deleteDoc(doc(db, 'galleries', id));
      setAdminMsg(isAr ? 'تم حذف الصورة بنجاح.' : 'Photo deleted successfully.');
      fetchCustomGalleries();
    } catch (err) {
      console.error('Error deleting photo:', err);
    }
  };

  const openLightbox = (photos: EraPhoto[], index: number) => {
    setCurrentPhotosList(photos);
    setCurrentPhotoIndex(index);
    setLightboxOpen(true);
  };

  // Filter monuments
  const filteredMonuments = MONUMENTS_ENCYCLOPEDIA.filter((m) => {
    const matchesCat = selectedCategory === 'all' || m.category === selectedCategory;
    const matchesQuery =
      !searchQuery ||
      m.title.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.location.ar.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#090B0F] text-[#F5EFE2] pb-24 pt-20 px-4 md:px-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm mb-4">
          <Sparkles className="w-4 h-4" />
          <span>{isAr ? 'الموسوعة البصرية ومعارض الآثار الكبرى' : 'Visual Encyclopedia & Monument Galleries'}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#F5EFE2] mb-4">
          {isAr ? 'EGYPT 360 — معرض الصور والموسوعة الأثرية' : 'EGYPT 360 — Photo Galleries & Encyclopedia'}
        </h1>
        <p className="text-lg text-[#F5EFE2]/70 max-w-3xl mx-auto">
          {isAr
            ? 'موسوعة بصرية شاملة تضم أكثر من 15 معلماً أثرياً رئيسياً بأرشيف فوتوغرافي حقيقي، وقاعات المتحف المصري بالتحرير، مع لوحة إدارة متقدمة لحفظ الصور.'
            : 'A comprehensive visual encyclopedia featuring 15+ major monuments with authentic photography, Tahrir Museum halls, and an advanced image management panel.'}
        </p>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button
            onClick={() => setActiveTab('tahrir')}
            className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'tahrir'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20 font-bold'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#D4AF37]/20 hover:bg-[#1C212D]'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span>{isAr ? 'المتحف المصري بالتحرير (القاعات)' : 'Egyptian Museum Tahrir'}</span>
          </button>
          <button
            onClick={() => setActiveTab('monuments')}
            className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'monuments'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20 font-bold'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#D4AF37]/20 hover:bg-[#1C212D]'
            }`}
          >
            <MapPin className="w-5 h-5" />
            <span>{isAr ? 'موسوعة المعالم الأثرية (15+ معلم)' : 'Monuments Encyclopedia'}</span>
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'admin'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20 font-bold'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#D4AF37]/20 hover:bg-[#1C212D]'
            }`}
          >
            <Shield className="w-5 h-5" />
            <span>{isAr ? 'لوحة إدارة الصور (Cloud Admin)' : 'Image Management Admin'}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto">
        {/* TAB 1: TAHRIR MUSEUM INTERIOR HALLS */}
        {activeTab === 'tahrir' && (
          <div className="space-y-8">
            <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
                    {isAr ? 'المتحف التاريخي الأم في التحرير' : 'The Historic Mother Museum'}
                  </div>
                  <h2 className="text-3xl font-bold text-[#F5EFE2]">
                    {TAHRIR_MUSEUM_HALLS.title[lang]}
                  </h2>
                  <p className="text-[#F5EFE2]/80 leading-relaxed">
                    {TAHRIR_MUSEUM_HALLS.description[lang]}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-[#D4AF37] pt-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {TAHRIR_MUSEUM_HALLS.location[lang]}
                    </span>
                    <span className="flex items-center gap-1">
                      <ImageIcon className="w-4 h-4" /> {TAHRIR_MUSEUM_HALLS.photos.length} {isAr ? 'صورة أثرية موثقة' : 'Verified Photos'}
                    </span>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl group cursor-pointer" onClick={() => openLightbox(TAHRIR_MUSEUM_HALLS.photos, 0)}>
                  <img
                    src={TAHRIR_MUSEUM_HALLS.coverImage}
                    alt="Tahrir Museum"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-sm font-medium text-[#F5EFE2] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" /> {isAr ? 'انقر لعرض الموسوعة البصرية' : 'Click to View Gallery'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Photos Grid for Tahrir Museum */}
            <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-[#D4AF37]" />
              {isAr ? 'مقتنيات وقاعات المتحف المصري بالتحرير' : 'Collections & Halls of Tahrir Museum'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TAHRIR_MUSEUM_HALLS.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(TAHRIR_MUSEUM_HALLS.photos, idx)}
                  className="bg-[#151922] border border-[#2A3447] rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all cursor-pointer group flex flex-col shadow-lg hover:shadow-xl"
                >
                  <div className="relative h-48 overflow-hidden bg-black">
                    <img
                      src={photo.src}
                      alt={photo.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-[#D4AF37] border border-[#D4AF37]/30">
                      {photo.license}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h4 className="font-bold text-[#F5EFE2] text-base line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                        {photo.title[lang]}
                      </h4>
                      <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-1">
                        {photo.description[lang]}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/50">
                      <span>{photo.periodOrDate[lang]}</span>
                      <span className="text-[#D4AF37] font-medium">{isAr ? 'تكبير' : 'Zoom'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MONUMENTS ENCYCLOPEDIA */}
        {activeTab === 'monuments' && (
          <div className="space-y-8">
            {/* Search and Category Filter */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#12161F] p-4 rounded-2xl border border-[#D4AF37]/20">
              <div className="relative w-full md:w-96">
                <Search className="absolute right-3 top-3.5 w-5 h-5 text-[#F5EFE2]/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAr ? 'ابحث في المعالم والآثار...' : 'Search monuments and antiquities...'}
                  className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 pr-10 text-[#F5EFE2] placeholder-[#F5EFE2]/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                {[
                  { id: 'all', label: { ar: 'الكل', en: 'All' } },
                  { id: 'pyramids', label: { ar: 'الأهرامات', en: 'Pyramids' } },
                  { id: 'temples', label: { ar: 'المعابد', en: 'Temples' } },
                  { id: 'tombs', label: { ar: 'المقابر', en: 'Tombs' } },
                  { id: 'museums', label: { ar: 'المتاحف', en: 'Museums' } },
                  { id: 'islamic', label: { ar: 'إسلامي', en: 'Islamic' } },
                  { id: 'modern', label: { ar: 'تاريخي وحديث', en: 'Modern' } },
                ].map((cat) => (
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

            {/* Monument Details View or Grid */}
            {activeMonument ? (
              <div className="space-y-6">
                <button
                  onClick={() => setActiveMonument(null)}
                  className="px-4 py-2 rounded-xl bg-[#151922] border border-[#D4AF37]/30 text-[#D4AF37] text-sm hover:bg-[#1C212D] transition-colors"
                >
                  ← {isAr ? 'العودة إلى قائمة المعالم' : 'Back to Monuments List'}
                </button>

                <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 space-y-4">
                      <span className="px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
                        {activeMonument.era[lang]}
                      </span>
                      <h2 className="text-3xl font-bold text-[#F5EFE2]">{activeMonument.title[lang]}</h2>
                      <p className="text-lg text-[#D4AF37] font-medium">{activeMonument.subtitle[lang]}</p>
                      <p className="text-[#F5EFE2]/80 leading-relaxed">{activeMonument.description[lang]}</p>
                      <div className="flex items-center gap-2 text-sm text-[#F5EFE2]/60">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        <span>{activeMonument.location[lang]}</span>
                      </div>
                    </div>
                    <div className="relative rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
                      <img
                        src={activeMonument.coverImage}
                        alt={activeMonument.title[lang]}
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[#F5EFE2] mt-8 mb-4">
                  {isAr ? 'معرض الصور الفوتوغرافية الحقيقية' : 'Authentic Photographic Gallery'} ({activeMonument.photos.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {activeMonument.photos.map((photo, idx) => (
                    <div
                      key={photo.id}
                      onClick={() => openLightbox(activeMonument.photos, idx)}
                      className="bg-[#151922] border border-[#2A3447] rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all cursor-pointer group flex flex-col shadow-lg"
                    >
                      <div className="relative h-48 overflow-hidden bg-black">
                        <img
                          src={photo.src}
                          alt={photo.title[lang]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-[#D4AF37]">
                          {photo.license}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <h4 className="font-bold text-[#F5EFE2] text-sm line-clamp-1 group-hover:text-[#D4AF37]">
                            {photo.title[lang]}
                          </h4>
                          <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-1">
                            {photo.description[lang]}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/50">
                          <span>{photo.attribution}</span>
                          <span className="text-[#D4AF37]">{isAr ? 'تكبير' : 'Zoom'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMonuments.map((monument) => (
                  <div
                    key={monument.id}
                    onClick={() => setActiveMonument(monument)}
                    className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl hover:shadow-2xl"
                  >
                    <div className="relative h-56 overflow-hidden bg-black">
                      <img
                        src={monument.coverImage}
                        alt={monument.title[lang]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151922] via-transparent to-transparent opacity-80" />
                      <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                        {monument.era[lang]}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                          {monument.title[lang]}
                        </h3>
                        <p className="text-sm text-[#F5EFE2]/70 line-clamp-2 mt-2">
                          {monument.description[lang]}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/60">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {monument.location[lang]}
                        </span>
                        <span className="text-[#D4AF37] font-bold group-hover:underline">
                          {monument.photos.length} {isAr ? 'صورة ↗' : 'Photos ↗'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ADMIN PANEL (FIREBASE PERSISTENCE) */}
        {activeTab === 'admin' && (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-8 h-8 text-[#D4AF37]" />
                <div>
                  <h2 className="text-2xl font-bold text-[#F5EFE2]">
                    {isAr ? 'لوحة إدارة ومشاركة الصور الأثرية (Cloud Admin)' : 'Image Management Admin Panel'}
                  </h2>
                  <p className="text-sm text-[#F5EFE2]/70">
                    {isAr
                      ? 'أضف صوراً جديدة للمعالم الأثرية أو المتحف، وستحفظ مباشرة في قاعدة بيانات سحابية (Firestore) لتظهر لجميع الزوار.'
                      : 'Add new monument or museum photos persistently stored in cloud Firestore for all global visitors.'}
                  </p>
                </div>
              </div>

              {adminMsg && (
                <div className="p-4 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] text-sm mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{adminMsg}</span>
                </div>
              )}

              <form onSubmit={handleAddCustomPhoto} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                      {isAr ? 'عنوان الصورة بالعربية *' : 'Photo Title (Arabic) *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={newTitleAr}
                      onChange={(e) => setNewTitleAr(e.target.value)}
                      placeholder="مثال: تفاصيل نقش تمثال الملك رمسيس"
                      className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                      {isAr ? 'عنوان الصورة بالإنجليزية' : 'Photo Title (English)'}
                    </label>
                    <input
                      type="text"
                      value={newTitleEn}
                      onChange={(e) => setNewTitleEn(e.target.value)}
                      placeholder="e.g. Relief details of Ramesses"
                      className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                    {isAr ? 'رابط الصورة المباشر (URL) *' : 'Direct Image URL *'}
                  </label>
                  <input
                    type="url"
                    required
                    value={newSrcUrl}
                    onChange={(e) => setNewSrcUrl(e.target.value)}
                    placeholder="https://upload.wikimedia.org/..."
                    className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                      {isAr ? 'اختر المعلم المستهدف' : 'Target Monument'}
                    </label>
                    <select
                      value={targetMonumentId}
                      onChange={(e) => setTargetMonumentId(e.target.value)}
                      className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="egyptian-museum-tahrir">المتحف المصري بالتحرير</option>
                      {MONUMENTS_ENCYCLOPEDIA.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.title.ar}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                      {isAr ? 'المصدر أو اسم المصور' : 'Attribution / Photographer'}
                    </label>
                    <input
                      type="text"
                      value={newAttribution}
                      onChange={(e) => setNewAttribution(e.target.value)}
                      placeholder="By Museum Archive / Wikimedia"
                      className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                    {isAr ? 'وصف تفصيلي للأثر' : 'Detailed Description'}
                  </label>
                  <textarea
                    rows={3}
                    value={newDescAr}
                    onChange={(e) => setNewDescAr(e.target.value)}
                    placeholder={isAr ? 'اكتب نبذة تاريخية موثقة عن هذه الصورة...' : 'Write verified historical notes...'}
                    className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold shadow-lg shadow-[#D4AF37]/20 hover:bg-[#C5A028] transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>{isAr ? 'حفظ ونشر الصورة سحابياً' : 'Publish & Save Photo to Cloud'}</span>
                </button>
              </form>
            </div>

            {/* Custom Published Photos List */}
            <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
              <h3 className="text-xl font-bold text-[#F5EFE2] mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#D4AF37]" />
                {isAr ? 'الصور المضافة سحابياً بواسطة المجتمع والمشرفين' : 'Community & Admin Cloud Photos'} ({customPhotos.length})
              </h3>
              {loadingCustom ? (
                <p className="text-sm text-[#F5EFE2]/60">{isAr ? 'جاري تحميل الصور...' : 'Loading photos...'}</p>
              ) : customPhotos.length === 0 ? (
                <p className="text-sm text-[#F5EFE2]/60">
                  {isAr ? 'لا توجد صور مضافة سحابياً حتى الآن. استخدم النموذج أعلاه للإضافة.' : 'No cloud photos added yet. Use the form above.'}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {customPhotos.map((photo) => (
                    <div key={photo.id} className="bg-[#1A202C] border border-[#2A3447] rounded-xl p-4 flex items-center gap-4">
                      <img src={photo.src} alt={photo.title[lang]} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#F5EFE2] text-sm truncate">{photo.title[lang]}</h4>
                        <p className="text-xs text-[#F5EFE2]/60 truncate mt-1">{photo.attribution}</p>
                        <span className="inline-block mt-2 px-2 py-0.5 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-[10px]">
                          {photo.license}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeleteCustomPhoto(photo.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                        title={isAr ? 'حذف الصورة' : 'Delete photo'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && currentPhotosList.length > 0 && (
        <EraPhotoLightbox
          photos={currentPhotosList}
          initialIndex={currentPhotoIndex}
          eraTitle={activeMonument ? activeMonument.title[lang] : (isAr ? 'المتحف المصري بالتحرير' : 'Egyptian Museum Tahrir')}
          onClose={() => setLightboxOpen(false)}
          lang={lang}
        />
      )}
    </div>
  );
};
export default GalleriesPage;
