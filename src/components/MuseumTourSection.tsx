import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TAHRIR_TOUR_HALLS, TahrirHall, MuseumTourArtifact } from '../data/tahrirTourData';
import { EraPhotoLightbox } from './EraPhotoLightbox';
import { SafeImage } from './SafeImage';
import type { EraPhoto } from '../types';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Compass,
  MapPin,
  ImageIcon,
  Shield,
  Plus,
  Trash2,
  Info,
  CheckCircle,
  RotateCcw,
  BookOpen,
  X,
} from 'lucide-react';
import { db } from '../firebase/config';
import { collection, getDocs, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';

export const MuseumTourSection: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [halls, setHalls] = useState<TahrirHall[]>(TAHRIR_TOUR_HALLS);
  const [activeHallId, setActiveHallId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('kemet_last_tour_hall') || null;
    }
    return null;
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'tour' | 'admin'>('overview');

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<EraPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Selected Artifact Modal
  const [selectedArtifact, setSelectedArtifact] = useState<MuseumTourArtifact | null>(null);

  // Firestore custom halls
  const [customHalls, setCustomHalls] = useState<TahrirHall[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(false);

  // Admin form state
  const [newHallNameAr, setNewHallNameAr] = useState('');
  const [newHallNameEn, setNewHallNameEn] = useState('');
  const [newHallCover, setNewHallCover] = useState('');
  const [newHallDescAr, setNewHallDescAr] = useState('');
  const [adminMsg, setAdminMsg] = useState('');

  useEffect(() => {
    fetchCloudHalls();
  }, []);

  const fetchCloudHalls = async () => {
    try {
      setLoadingCloud(true);
      const snap = await getDocs(collection(db, 'museumTours'));
      const fetched: TahrirHall[] = [];
      snap.forEach((d) => {
        const data = d.data();
        fetched.push({
          id: d.id,
          number: data.number || 99,
          name: data.name || { ar: 'قاعة جديدة', en: 'New Hall' },
          subtitle: data.subtitle || { ar: 'قاعة مضافة سحابياً', en: 'Cloud Hall' },
          era: data.era || { ar: 'عصور متعددة', en: 'Various Eras' },
          coverImage: data.coverImage || 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Egyptian_Museum_Cairo_2015.jpg/1280px-Egyptian_Museum_Cairo_2015.jpg',
          description: data.description || { ar: 'وصف القاعة', en: 'Hall description' },
          photos: data.photos || [],
          artifacts: data.artifacts || [],
        });
      });
      if (fetched.length > 0) {
        setCustomHalls(fetched);
      }
    } catch (err) {
      console.error('Error fetching museum tours:', err);
    } finally {
      setLoadingCloud(false);
    }
  };

  const allHalls = [...halls, ...customHalls];

  const currentHallIndex = allHalls.findIndex((h) => h.id === activeHallId);
  const currentHall = allHalls[currentHallIndex] || allHalls[0];

  const handleSelectHall = (id: string) => {
    setActiveHallId(id);
    setActiveTab('tour');
    if (typeof window !== 'undefined') {
      localStorage.setItem('kemet_last_tour_hall', id);
    }
  };

  const handleNextHall = () => {
    if (currentHallIndex < allHalls.length - 1) {
      handleSelectHall(allHalls[currentHallIndex + 1].id);
    }
  };

  const handlePrevHall = () => {
    if (currentHallIndex > 0) {
      handleSelectHall(allHalls[currentHallIndex - 1].id);
    }
  };

  const handleAddCloudHall = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHallNameAr || !newHallCover) {
      setAdminMsg(isAr ? 'يرجى إدخال اسم القاعة ورابط الصورة.' : 'Please enter hall name and cover URL.');
      return;
    }
    try {
      const id = `hall-${Date.now()}`;
      const payload = {
        number: allHalls.length + 1,
        name: { ar: newHallNameAr, en: newHallNameEn || newHallNameAr },
        subtitle: { ar: 'قاعة إضافية بالمتحف', en: 'Additional Museum Hall' },
        era: { ar: 'الحضارة المصرية القديمة', en: 'Ancient Egyptian Civilization' },
        coverImage: newHallCover,
        description: { ar: newHallDescAr || 'قاعة أثرية موثقة.', en: 'Verified archaeological hall.' },
        photos: [
          {
            id: `p-${id}-1`,
            src: newHallCover,
            title: { ar: newHallNameAr, en: newHallNameEn || newHallNameAr },
            description: { ar: newHallDescAr || 'صورة القاعة', en: 'Hall photo' },
            periodOrDate: { ar: 'مصر القديمة', en: 'Ancient Egypt' },
            sourceName: { ar: 'موسوعة EGYPT 360', en: 'EGYPT 360' },
            sourceUrl: newHallCover,
            license: 'CC BY-SA 4.0',
            licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
            attribution: 'EGYPT 360 Curator',
            isCover: true,
          },
        ],
        artifacts: [],
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'museumTours', id), payload);
      setAdminMsg(isAr ? 'تمت إضافة القاعة بنجاح سحابياً.' : 'Hall added successfully to cloud.');
      setNewHallNameAr('');
      setNewHallNameEn('');
      setNewHallCover('');
      setNewHallDescAr('');
      fetchCloudHalls();
    } catch (err) {
      console.error('Error adding hall:', err);
      setAdminMsg(isAr ? 'حدث خطأ أثناء الحفظ.' : 'Error saving hall.');
    }
  };

  const handleDeleteCloudHall = async (id: string) => {
    if (!confirm(isAr ? 'هل أنت متأكد من حذف هذه القاعة؟' : 'Are you sure you want to delete this hall?')) return;
    try {
      await deleteDoc(doc(db, 'museumTours', id));
      setAdminMsg(isAr ? 'تم حذف القاعة بنجاح.' : 'Hall deleted successfully.');
      fetchCloudHalls();
    } catch (err) {
      console.error('Error deleting hall:', err);
    }
  };

  const progressPercentage = Math.round(((currentHallIndex + 1) / allHalls.length) * 100);

  return (
    <div className="space-y-8">
      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-[#F5EFE2] flex items-center gap-2">
            <Compass className="w-6 h-6 text-[#D4AF37]" />
            {isAr ? 'تجوّل داخل المتحف (Explore the Museum)' : 'Explore the Museum'}
          </h2>
          <p className="text-sm text-[#F5EFE2]/70 mt-1">
            {isAr
              ? 'رحلة تفاعلية استكشافية قاعة وراء قاعة داخل المتحف المصري بالتحرير'
              : 'Interactive room-by-room tour inside the Egyptian Museum Tahrir'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'overview'
                ? 'bg-[#D4AF37] text-[#090B0F]'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
            }`}
          >
            {isAr ? 'نظرة عامة وقاعات المتحف' : 'Museum Halls Overview'}
          </button>
          {activeHallId && (
            <button
              onClick={() => setActiveTab('tour')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'tour'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
              }`}
            >
              {isAr ? 'جولة القاعة الحالية' : 'Current Hall Tour'}
            </button>
          )}
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'admin'
                ? 'bg-[#D4AF37] text-[#090B0F]'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/50'
            }`}
          >
            {isAr ? 'إدارة القاعات (Cloud Admin)' : 'Tour Admin'}
          </button>
        </div>
      </div>

      {/* TAB 1: OVERVIEW & HALL CARDS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#12161F] p-8 md:p-12 shadow-2xl">
            <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url('https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Egyptian_Museum_Cairo_2015.jpg/1280px-Egyptian_Museum_Cairo_2015.jpg')` }} />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090B0F] via-[#090B0F]/90 to-transparent" />
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'تجربة رقمية متحفية فاخرة' : 'Immersive Museum Experience'}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-[#F5EFE2]">
                {isAr ? 'اكتشف قاعات ومقتنيات المتحف المصري' : 'Discover Museum Halls & Artifacts'}
              </h1>
              <p className="text-base text-[#F5EFE2]/80 leading-relaxed">
                {isAr
                  ? `يتيح لك هذا القسم استكشاف ${allHalls.length} قاعات رئيسية موثقة في المتحف المصري بالتحرير، مع معارض صور مستقلة وأهم القطع الأثرية لكل قاعة.`
                  : `Explore ${allHalls.length} verified main halls in the Tahrir Museum with dedicated photo galleries and highlighted artifacts.`}
              </p>
              <button
                onClick={() => handleSelectHall(allHalls[0].id)}
                className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold shadow-lg shadow-[#D4AF37]/20 hover:bg-[#C5A028] transition-all flex items-center gap-2"
              >
                <Compass className="w-5 h-5" />
                <span>{isAr ? 'ابدأ الجولة الافتراضية' : 'Start Virtual Tour'}</span>
              </button>
            </div>
          </div>

          {/* Halls Cards Grid */}
          <div>
            <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#D4AF37]" />
              {isAr ? 'قاعات المتحف المتاحة للاستكشاف' : 'Available Museum Halls'} ({allHalls.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allHalls.map((hall, idx) => (
                <div
                  key={hall.id}
                  onClick={() => handleSelectHall(hall.id)}
                  className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl hover:shadow-2xl"
                >
                  <div className="relative h-52 overflow-hidden bg-black">
                    <SafeImage
                      src={hall.coverImage}
                      alt={hall.name[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151922] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                      {isAr ? `قاعة ${hall.number || idx + 1}` : `Hall ${hall.number || idx + 1}`}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-xs text-[#D4AF37] font-medium">{hall.era[lang]}</span>
                      <h4 className="text-xl font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors mt-1">
                        {hall.name[lang]}
                      </h4>
                      <p className="text-sm text-[#F5EFE2]/70 line-clamp-2 mt-2">
                        {hall.description[lang]}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/60">
                      <span>{hall.photos.length} {isAr ? 'صورة' : 'Photos'} · {hall.artifacts.length} {isAr ? 'قطعة' : 'Artifacts'}</span>
                      <span className="text-[#D4AF37] font-bold group-hover:underline flex items-center gap-1">
                        {isAr ? 'استكشف القاعة' : 'Explore Hall'} →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CURRENT HALL TOUR */}
      {activeTab === 'tour' && currentHall && (
        <div className="space-y-8 animate-fadeIn">
          {/* Tour Progress Bar & Controls */}
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#D4AF37] font-semibold">
                  {isAr ? `قاعة ${currentHallIndex + 1} من ${allHalls.length}` : `Hall ${currentHallIndex + 1} of ${allHalls.length}`}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[#F5EFE2] mt-1">{currentHall.name[lang]}</h2>
                <p className="text-sm text-[#F5EFE2]/70">{currentHall.subtitle[lang]} · {currentHall.era[lang]}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrevHall}
                  disabled={currentHallIndex === 0}
                  className="px-4 py-2 rounded-xl bg-[#1A202C] border border-[#2A3447] text-[#F5EFE2] text-xs font-bold disabled:opacity-40 hover:border-[#D4AF37] transition-all flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>{isAr ? 'القاعة السابقة' : 'Previous Hall'}</span>
                </button>
                <button
                  onClick={handleNextHall}
                  disabled={currentHallIndex === allHalls.length - 1}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#090B0F] text-xs font-bold disabled:opacity-40 hover:bg-[#C5A028] transition-all flex items-center gap-1"
                >
                  <span>{isAr ? 'القاعة التالية' : 'Next Hall'}</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-[#F5EFE2]/60">
                <span>{isAr ? 'تقدم الجولة' : 'Tour Progress'}</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-[#1A202C] rounded-full overflow-hidden border border-[#2A3447]">
                <div className="h-full bg-[#D4AF37] transition-all duration-500" style={{ width: `${progressPercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Hall Cover / Main View */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
            <div className="lg:col-span-2 space-y-4">
              <span className="px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
                {currentHall.era[lang]}
              </span>
              <h3 className="text-3xl font-bold text-[#F5EFE2]">{currentHall.name[lang]}</h3>
              <p className="text-[#F5EFE2]/80 leading-relaxed text-base">{currentHall.description[lang]}</p>
            </div>
            <div
              onClick={() => {
                setLightboxPhotos(currentHall.photos);
                setLightboxIndex(0);
                setLightboxOpen(true);
              }}
              className="relative rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl cursor-pointer group h-64"
            >
              <SafeImage src={currentHall.coverImage} alt={currentHall.name[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-3 py-1.5 rounded-lg bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40">
                  {isAr ? 'تكبير الصورة 🔍' : 'Zoom Image 🔍'}
                </span>
              </div>
            </div>
          </div>

          {/* Hall Photo Gallery */}
          <div>
            <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-[#D4AF37]" />
              {isAr ? 'معرض صور القاعة' : 'Hall Photo Gallery'} ({currentHall.photos.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentHall.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => {
                    setLightboxPhotos(currentHall.photos);
                    setLightboxIndex(idx);
                    setLightboxOpen(true);
                  }}
                  className="bg-[#151922] border border-[#2A3447] rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all cursor-pointer group flex flex-col shadow-lg"
                >
                  <div className="relative h-48 overflow-hidden bg-black">
                    <SafeImage src={photo.src} alt={photo.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h4 className="font-bold text-[#F5EFE2] text-sm line-clamp-1 group-hover:text-[#D4AF37]">{photo.title[lang]}</h4>
                      <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-1">{photo.description[lang]}</p>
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

          {/* Hall Artifacts Showcase */}
          {currentHall.artifacts.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                {isAr ? 'أهم القطع الأثرية في هذه القاعة' : 'Key Artifacts in this Hall'} ({currentHall.artifacts.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentHall.artifacts.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => setSelectedArtifact(art)}
                    className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl"
                  >
                    <div className="relative h-52 overflow-hidden bg-black">
                      <SafeImage src={art.image} alt={art.name[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-xs text-[#D4AF37]">{art.approxDate[lang]} · {art.material[lang]}</span>
                        <h4 className="text-lg font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] mt-1">{art.name[lang]}</h4>
                        <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-2">{art.significance[lang]}</p>
                      </div>
                      <div className="pt-3 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#D4AF37]">
                        <span>{art.discoveryLocation[lang]}</span>
                        <span className="font-bold underline">{isAr ? 'التفاصيل 🔍' : 'Details 🔍'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ADMIN PANEL */}
      {activeTab === 'admin' && (
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-[#D4AF37]" />
              <div>
                <h2 className="text-2xl font-bold text-[#F5EFE2]">
                  {isAr ? 'لوحة إدارة القاعات (Cloud Admin)' : 'Museum Tour Admin Panel'}
                </h2>
                <p className="text-sm text-[#F5EFE2]/70">
                  {isAr ? 'أضف قاعات جديدة للمتحف وستحفظ سحابياً (Firestore) لجميع الزوار.' : 'Add new museum halls saved to cloud Firestore for all visitors.'}
                </p>
              </div>
            </div>

            {adminMsg && (
              <div className="p-4 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] text-sm mb-6 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>{adminMsg}</span>
              </div>
            )}

            <form onSubmit={handleAddCloudHall} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                    {isAr ? 'اسم القاعة بالعربية *' : 'Hall Name (Arabic) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={newHallNameAr}
                    onChange={(e) => setNewHallNameAr(e.target.value)}
                    placeholder="مثال: قاعة المومياوات الملكية"
                    className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                    {isAr ? 'اسم القاعة بالإنجليزية' : 'Hall Name (English)'}
                  </label>
                  <input
                    type="text"
                    value={newHallNameEn}
                    onChange={(e) => setNewHallNameEn(e.target.value)}
                    placeholder="e.g. Royal Mummies Hall"
                    className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                  {isAr ? 'رابط صورة الغلاف المباشر (URL) *' : 'Cover Image URL *'}
                </label>
                <input
                  type="url"
                  required
                  value={newHallCover}
                  onChange={(e) => setNewHallCover(e.target.value)}
                  placeholder="https://upload.wikimedia.org/..."
                  className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5EFE2]/80 mb-1">
                  {isAr ? 'وصف القاعة التاريخي' : 'Hall Description'}
                </label>
                <textarea
                  rows={3}
                  value={newHallDescAr}
                  onChange={(e) => setNewHallDescAr(e.target.value)}
                  placeholder={isAr ? 'اكتب نبذة تاريخية موثقة عن هذه القاعة...' : 'Write verified historical notes...'}
                  className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 text-[#F5EFE2] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#D4AF37] text-[#090B0F] font-bold shadow-lg shadow-[#D4AF37]/20 hover:bg-[#C5A028] transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span>{isAr ? 'حفظ ونشر القاعة سحابياً' : 'Publish Hall to Cloud'}</span>
              </button>
            </form>
          </div>

          {/* Custom Cloud Halls List */}
          <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-bold text-[#F5EFE2] mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              {isAr ? 'القاعات المضافة سحابياً' : 'Cloud Added Halls'} ({customHalls.length})
            </h3>
            {loadingCloud ? (
              <p className="text-sm text-[#F5EFE2]/60">{isAr ? 'جاري التحميل...' : 'Loading...'}</p>
            ) : customHalls.length === 0 ? (
              <p className="text-sm text-[#F5EFE2]/60">
                {isAr ? 'لا توجد قاعات مضافة سحابياً حالياً.' : 'No cloud halls added yet.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customHalls.map((hall) => (
                  <div key={hall.id} className="bg-[#1A202C] border border-[#2A3447] rounded-xl p-4 flex items-center gap-4">
                    <SafeImage src={hall.coverImage} alt={hall.name[lang]} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-[#F5EFE2] text-sm truncate">{hall.name[lang]}</h4>
                      <p className="text-xs text-[#F5EFE2]/60 truncate mt-1">{hall.era[lang]}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteCloudHall(hall.id)}
                      className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                      title={isAr ? 'حذف القاعة' : 'Delete hall'}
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

      {/* Artifact Details Modal */}
      {selectedArtifact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true">
          <div className="max-w-xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#10141D] p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="text-xs text-[#E5C158]">{selectedArtifact.approxDate[lang]}</div>
                <h2 className="text-2xl font-bold text-[#F5EFE2] mt-1">{selectedArtifact.name[lang]}</h2>
              </div>
              <button
                onClick={() => setSelectedArtifact(null)}
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#D9CEB8] hover:border-[#D4AF37]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
              <SafeImage src={selectedArtifact.image} alt={selectedArtifact.name[lang]} className="w-full h-full object-cover" />
            </div>

            <dl className="divide-y divide-white/10 text-sm">
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{isAr ? 'المادة' : 'Material'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{selectedArtifact.material[lang]}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-2">
                <dt className="text-[#8E826D]">{isAr ? 'مكان الاكتشاف' : 'Discovery Site'}</dt>
                <dd className="col-span-2 text-[#F5EFE2]">{selectedArtifact.discoveryLocation[lang]}</dd>
              </div>
            </dl>

            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#E5C158]">{isAr ? 'الأهمية التاريخية' : 'Significance'}</h3>
              <p className="text-sm text-[#D9CEB8] leading-relaxed">{selectedArtifact.significance[lang]}</p>
            </div>

            <div className="border-t border-white/10 pt-3 text-xs text-[#8E826D]">
              <span>{isAr ? 'المصدر:' : 'Source:'} {selectedArtifact.attribution}</span>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && lightboxPhotos.length > 0 && (
        <EraPhotoLightbox
          photos={lightboxPhotos}
          initialIndex={lightboxIndex}
          eraTitle={currentHall.name[lang]}
          onClose={() => setLightboxOpen(false)}
          lang={lang}
        />
      )}
    </div>
  );
};
export default MuseumTourSection;
