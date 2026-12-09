import React, { useState } from 'react';
import { Award, BookOpen, Check, Copy, Cpu, Layers, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AWARD_SUMMARY_AR = `مشروع EGYPT 360 – بوابتك لاكتشاف الحضارة المصرية
ملخص التقديم لمسابقات الإبداع التكنولوجي وجائزة الدولة للمبدع الصغير:
EGYPT 360 منصة رقمية وتطبيق ويب تقدمي (PWA) ثنائية اللغة (العربية والإنجليزية) تهدف إلى صون وتبسيط التراث الحضاري المصري عبر عشر بوابات معرفية متكاملة:
1. أكاديمية الحضارة المصرية: موسوعة توثّق العصور التاريخية الـ13 بالصور الأثرية الموثقة والمصادر العلمية المعتمدة واختبارات فورية وشهادات رقمية.
2. الخط الزمني التفاعلي الذكي: استعراض زمني متسلسل يربط العصور بالملوك والآثار.
3. موسوعة الملوك والشخصيات التاريخية: 14 سيرة تاريخية موثقة مع خراطيش رمزية ومراجع أكاديمية.
4. المتحف الافتراضي ثلاثي الأبعاد (WebGL / Three.js): 7 قاعات تفاعلية تتيح الدوران والتقريب والفحص مع فصل واضح بين النماذج التفاعلية واللوحات الأرشيفية.
5. خريطة مصر الأثرية التفاعلية: مواقع موثقة بالإحداثيات وروابط التوجيه الرسمية وبيانات الزوار.
6. المؤرخ الذكي (Gemini AI): خادم مؤمن يحلل الأسئلة والصور مع التزام صارم بالتفريق بين الحقائق التاريخية والنظريات العلمية.
7. مغامرات عبر الزمن (EGYPT QUEST): 5 ألعاب تعليمية بنظام XP والشارات والمستويات ومزامنة Firebase السحابية.
8. بوابة اكتشف مصر للسياحة الثقافية: مسارات سياحية ومستعرض بانورامي ودليل المتاحف الكبرى.
الأثر التربوي والثقافي: تعزيز الانتماء الحضاري لدى النشء، دعم التعلم التفاعلي دون إنترنت عبر PWA، وتقديم صورة مشرفة لمصر عالميًا.`;

const AWARD_SUMMARY_EN = `EGYPT 360 – Your Digital Gateway to Egyptian Civilization
Competition & State Award for Young Innovator Summary:
EGYPT 360 is a bilingual (Arabic RTL / English LTR) interactive museum and educational PWA unifying ten verified modules:
1. Civilization Academy: 13 documented eras from Predynastic Egypt to Modern Egypt with verified archaeological photography, academic citations, quizzes, and certificates.
2. Smart Chronological Timeline: Zoomable historical flow linking eras, rulers, and monuments.
3. Kings & Historical Figures Encyclopedia: 14 documented biographies.
4. 3D Virtual Museum (Three.js / WebGL): 7 themed halls with interactive 360° orbit inspection and a transparent distinction between procedural 3D reconstructions and 2D archival plates.
5. Interactive Archaeological Map: Verified coordinates across Egyptian governorates with filtering and visitor notes.
6. Server-Side AI Historian (Gemini API): Bilingual simple/academic research assistant with cautious image analysis and strict fact-vs-theory separation.
7. EGYPT QUEST: 5 educational games awarding XP, levels, badges, and optional Firebase cloud leaderboard sync.
8. Discover Egypt: Cultural tourism itineraries, museum directory, and interactive panoramic viewer.`;

export const AboutPage: React.FC = () => {
  const { lang, navigate } = useApp();
  const [copiedSummary, setCopiedSummary] = useState(false);

  const summaryText = lang === 'ar' ? AWARD_SUMMARY_AR : AWARD_SUMMARY_EN;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-3 border-b border-white/10 pb-6 max-w-3xl">
        <div className="text-xs font-medium text-[#E5C158]">
          {lang === 'ar' ? 'الرؤية والتوثيق المعماري والتاريخي' : 'Project Charter, Architecture & Bibliography'}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
          {lang === 'ar' ? 'من نحن — توثيق منصة EGYPT 360' : 'About & Documentation — EGYPT 360'}
        </h1>
        <p className="text-sm text-[#BCAE93] leading-relaxed">
          {lang === 'ar'
            ? 'منصة تعليمية وثقافية رقمية تدمج التوثيق التاريخي الأكاديمي مع تقنيات العرض ثلاثي الأبعاد والذكاء الاصطناعي وتطبيقات الويب التقدمية (PWA) لتقديم الحضارة المصرية للطلاب والباحثين والزوار من مختلف أنحاء العالم.'
            : 'An interactive digital civilization portal combining academic historical documentation, 3D spatial exhibition, server-side AI research assistance, and offline-capable PWA engineering.'}
        </p>
      </div>

      {/* Vision, Problem, Objectives, Beneficiaries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-[#11151E] p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-[#E5C158]">
            <Target className="w-5 h-5" />
            <span>{lang === 'ar' ? 'المشكلة التي يعالجها المشروع' : 'Problem Statement'}</span>
          </div>
          <p className="text-sm text-[#D9CEB8] leading-relaxed">
            {lang === 'ar'
              ? 'تشتت المصادر التاريخية الموثوقة بين محتوى أكاديمي جاف يصعب على النشء، أو منشورات غير مدققة تخلط الأساطير بالحقائق، إضافةً إلى صعوبة استكشاف المتاحف والمواقع الأثرية المتباعدة جغرافيًا في تجربة رقمية واحدة باللغتين العربية والإنجليزية.'
              : 'Reliable Egyptian history is often split between dense scholarly volumes and unverified online claims, while museums and monuments across Egypt lack a unified bilingual interactive experience combining education, 3D exploration, and cultural planning.'}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#11151E] p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-[#E5C158]">
            <Layers className="w-5 h-5" />
            <span>{lang === 'ar' ? 'الأهداف والفئات المستفيدة' : 'Objectives & Target Beneficiaries'}</span>
          </div>
          <ul className="text-sm text-[#D9CEB8] space-y-2 list-disc ps-5">
            <li>
              {lang === 'ar'
                ? 'طلاب المدارس والجامعات: دراسة العصور الـ13 والخط الزمني وحل الاختبارات التفاعلية.'
                : 'Students & Young Learners: structured study of 13 historical eras, interactive quizzes, and educational games.'}
            </li>
            <li>
              {lang === 'ar'
                ? 'المعلمون والباحثون: مراجع موثقة ومؤرخ ذكي يدعم النمط الأكاديمي والتمييز بين الحقيقة والنظرية.'
                : 'Educators & Researchers: verified academic citations and a rigorous AI Historian assistant.'}
            </li>
            <li>
              {lang === 'ar'
                ? 'الزوار والسياح الثقافيون: خريطة أثرية ثنائية اللغة، مسارات سياحية، ومتحف افتراضي متاح في أي مكان.'
                : 'Cultural Visitors & Tourists: bilingual site coordinates, curated trails, and museum guides.'}
            </li>
          </ul>
        </div>
      </div>

      {/* Technical Stack */}
      <section className="rounded-2xl border border-[#2563EB]/30 bg-[#11151E] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-lg font-bold text-[#60A5FA]">
          <Cpu className="w-5 h-5" />
          <span>{lang === 'ar' ? 'البنية التقنية والابتكار الهندسي' : 'Technical Architecture & Innovation'}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-4 space-y-1.5">
            <div className="font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'الواجهة الأمامية والهوية البصرية' : 'Frontend & Design System'}
            </div>
            <p className="text-[#BCAE93] leading-relaxed">
              {lang === 'ar'
                ? 'React 19 وTypeScript وTailwind CSS مع دعم كامل للاتجاهين RTL وLTR وهوية متحفية ملكية.'
                : 'React 19, TypeScript, Tailwind CSS v4, full RTL/LTR support, and custom museum obsidian & gold palette.'}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-4 space-y-1.5">
            <div className="font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'العرض الافتراضي ثلاثي الأبعاد' : '3D Virtual Exhibition'}
            </div>
            <p className="text-[#BCAE93] leading-relaxed">
              {lang === 'ar'
                ? 'مشاهد Three.js WebGL تفاعلية مع التحكم بالكاميرا والإضاءة ووضع 2D الخفيف للأجهزة المحدودة.'
                : 'Three.js WebGL scenes with orbit controls, raycast artifact focus, and optional 2D lightweight mode.'}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-4 space-y-1.5">
            <div className="font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'الذكاء الاصطناعي والسحابة' : 'Server-Side AI & Cloud'}
            </div>
            <p className="text-[#BCAE93] leading-relaxed">
              {lang === 'ar'
                ? 'خادم Express يحمي مفاتيح Gemini API مع مصادقة Firebase وقواعد أمان Firestore.'
                : 'Express proxy securing Gemini API key on server with Firebase Auth and hardened Firestore rules.'}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-4 space-y-1.5">
            <div className="font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'تطبيق ويب تقدمي PWA' : 'PWA & Offline Support'}
            </div>
            <p className="text-[#BCAE93] leading-relaxed">
              {lang === 'ar'
                ? 'قابل للتثبيت على الهاتف والحاسوب مع تخزين الأقسام التعليمية للعمل دون إنترنت.'
                : 'Installable Web App Manifest with Workbox service worker caching core educational portals offline.'}
            </p>
          </div>
        </div>
      </section>

      {/* Competition Summary (State Award for Young Innovator) */}
      <section className="rounded-2xl border border-[#D4AF37]/35 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-lg font-bold text-[#E5C158]">
            <Award className="w-5 h-5" />
            <span>
              {lang === 'ar'
                ? 'ملخص التقديم — جائزة الدولة للمبدع الصغير والمسابقات'
                : 'Competition Abstract — State Award for Young Innovator'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] cursor-pointer shrink-0"
          >
            {copiedSummary ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>
              {copiedSummary
                ? lang === 'ar'
                  ? 'تم نسخ الملخص'
                  : 'Summary Copied'
                : lang === 'ar'
                  ? 'نسخ ملخص المسابقة'
                  : 'Copy Competition Summary'}
            </span>
          </button>
        </div>

        <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#D9CEB8] leading-relaxed rounded-xl border border-white/10 bg-[#0A0D14] p-5">
          {summaryText}
        </pre>
      </section>

      {/* Authoritative Bibliography */}
      <section className="rounded-2xl border border-white/10 bg-[#11151E] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-[#E5C158]">
          <BookOpen className="w-5 h-5" />
          <span>{lang === 'ar' ? 'المراجع العلمية والمؤسسية المعتمدة' : 'Authoritative Historical Bibliography'}</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-[#D9CEB8]">
          <li>• Ian Shaw (ed.), The Oxford History of Ancient Egypt (Oxford University Press).</li>
          <li>• Toby Wilkinson, Early Dynastic Egypt & The Rise and Fall of Ancient Egypt.</li>
          <li>• Barry Kemp, Ancient Egypt: Anatomy of a Civilization.</li>
          <li>• Mark Lehner, The Complete Pyramids (Thames & Hudson).</li>
          <li>• UNESCO World Heritage Centre — Memphis and its Necropolis, Ancient Thebes, Nubian Monuments, Historic Cairo.</li>
          <li>• وزارة السياحة والآثار المصرية — البوابة الرسمية للآثار والمتاحف (egymonuments.gov.eg).</li>
          <li>• المتحف القومي للحضارة المصرية (NMEC) والمتحف المصري الكبير (GEM).</li>
          <li>• د. سليم حسن — موسوعة مصر القديمة؛ د. جمال حمدان — شخصية مصر.</li>
        </ul>

        <div className="pt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('academy')}
            className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] cursor-pointer"
          >
            {lang === 'ar' ? 'ابدأ التعلم بالأكاديمية' : 'Open Civilization Academy'}
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#F5EFE2] cursor-pointer"
          >
            {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
          </button>
        </div>
      </section>
    </div>
  );
};
