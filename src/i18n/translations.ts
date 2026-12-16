import type { Lang, PageId, SiteCategory } from '../types';

export interface NavItem {
  id: PageId;
  label: { ar: string; en: string };
}

export const PRIMARY_NAV: NavItem[] = [
  { id: 'home', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'academy', label: { ar: 'الأكاديمية', en: 'Academy' } },
  { id: 'museum', label: { ar: 'الجولة الافتراضية', en: 'Virtual Tour' } },
  { id: 'map', label: { ar: 'الخريطة', en: 'Map' } },
  { id: 'historian', label: { ar: 'المؤرخ الذكي', en: 'AI Historian' } },
];

export const SECONDARY_NAV: NavItem[] = [
  { id: 'hieroglyphs', label: { ar: 'أكاديمية الهيروغليفية', en: 'Hieroglyphs Academy' } },
  { id: 'timeline', label: { ar: 'الخط الزمني', en: 'Timeline' } },
  { id: 'kings', label: { ar: 'الملوك والشخصيات', en: 'Kings & Figures' } },
  { id: 'galleries', label: { ar: 'معارض الصور', en: 'Galleries' } },
  { id: 'images-library', label: { ar: 'مكتبة الصور والوزارة', en: 'Monuments Catalog' } },
  { id: 'quest', label: { ar: 'مغامرات عبر الزمن', en: 'Egypt Quest' } },
  { id: 'discover', label: { ar: 'السياحة الثقافية', en: 'Discover Egypt' } },
];

export const ALL_NAV: NavItem[] = [...PRIMARY_NAV, ...SECONDARY_NAV];

export const CATEGORY_LABELS: Record<SiteCategory, { ar: string; en: string }> = {
  pyramids: { ar: 'الأهرامات', en: 'Pyramids' },
  temples: { ar: 'المعابد', en: 'Temples' },
  tombs: { ar: 'المقابر', en: 'Tombs' },
  museums: { ar: 'المتاحف', en: 'Museums' },
  islamic: { ar: 'المواقع الإسلامية', en: 'Islamic Heritage' },
  coptic: { ar: 'المواقع القبطية', en: 'Coptic Heritage' },
  modern: { ar: 'المواقع التاريخية الحديثة', en: 'Modern Landmarks' },
};

export const UI_COPY = {
  brand: 'KEMET 360',
  slogan: {
    ar: 'بوابتك لاكتشاف الحضارة المصرية',
    en: 'Your Gateway to Discovering Egyptian Civilization',
  },
  more: { ar: 'المزيد', en: 'Explore' },
  signIn: { ar: 'تسجيل الدخول', en: 'Sign In' },
  signOut: { ar: 'تسجيل الخروج', en: 'Sign Out' },
  guestMode: { ar: 'وضع الزائر', en: 'Guest Mode' },
  installApp: { ar: 'تثبيت التطبيق', en: 'Install App' },
  offlineBanner: {
    ar: 'وضع عدم الاتصال — المحتوى التعليمي المخزن متاح، بينما المؤرخ الذكي والخرائط الخارجية تتطلب إنترنت.',
    en: 'Offline Mode — Cached educational content is available. AI Historian and external map directions require an internet connection.',
  },
  hero: {
    kicker: {
      ar: 'بوابتك لاكتشاف الحضارة المصرية',
      en: 'Your Gateway to Discovering Egyptian Civilization',
    },
    title: {
      ar: 'اكتشف أسرار الحضارة التي أبهرت العالم',
      en: 'Discover the Secrets of the Civilization That Inspired the World',
    },
    subtitle: {
      ar: 'منصة رقمية غامرة تجمع بين أكاديمية التاريخ الموثق، الجولة الافتراضية الحقيقية للمتحف المصري، أكاديمية الهيروغليفية، الخريطة الأثرية، المؤرخ الذكي، والمغامرات التعليمية.',
      en: 'An immersive digital portal uniting a verified historical academy, the official Egyptian Museum virtual tour, Hieroglyphs Academy, an archaeological map, an AI historian, and educational quests.',
    },
    ctaPrimary: { ar: 'ابدأ الاستكشاف', en: 'Start Exploring' },
    ctaSecondary: { ar: 'الجولة الافتراضية (Matterport)', en: 'Virtual Tour (Matterport)' },
  },
  homeSections: {
    landmarksTitle: { ar: 'أبرز المعالم المصرية', en: 'Iconic Egyptian Landmarks' },
    landmarksDesc: {
      ar: 'معالم أثرية وتاريخية موثقة بالإحداثيات الجغرافية والبيانات التاريخية.',
      en: 'Documented archaeological and historical landmarks with verified coordinates.',
    },
    erasTitle: { ar: 'الحضارات والعصور التاريخية', en: 'Historical Civilizations & Eras' },
    erasDesc: {
      ar: 'رحلة متصلة من مصر قبل الأسرات حتى العصور الإسلامية والحديثة.',
      en: 'A continuous journey from Predynastic Egypt to Islamic and Modern eras.',
    },
    museumTitle: { ar: 'الجولة الافتراضية الحقيقية (Matterport)', en: 'Real Virtual Tour (Matterport)' },
    museumDesc: {
      ar: 'تجول افتراضياً بالكامل داخل قاعات ومجموعة الملك توت عنخ آمون في المتحف المصري بالتحرير عبر تقنية Matterport العالمية.',
      en: 'Tour immersive exhibition spaces and the Tutankhamun collection inside the Egyptian Museum in Tahrir via Matterport.',
    },
    historianTitle: { ar: 'المؤرخ الذكي – AI HISTORIAN', en: 'AI Historian' },
    historianDesc: {
      ar: 'مساعد تاريخي متخصص يفرّق بوضوح بين الحقائق التاريخية والنظريات العلمية مع تحليل الصور الأثرية.',
      en: 'A specialized history guide distinguishing verified facts from scholarly theories, with artifact image analysis.',
    },
    questTitle: { ar: 'مغامرات عبر الزمن – KEMET QUEST', en: 'Kemet Quest – Adventures Through Time' },
    questDesc: {
      ar: 'خمس ألعاب معرفية تختبر الفهم التاريخي وتمنحك نقاط XP وشارات وشهادات إتمام.',
      en: 'Five knowledge-driven games testing historical mastery with XP, badges, and certificates.',
    },
    discoverTitle: { ar: 'اكتشف مصر والسياحة الثقافية', en: 'Explore Egypt & Cultural Tourism' },
    discoverDesc: {
      ar: 'خريطة تفاعلية دقيقة للمحافظات والمواقع ومسارات سياحية ثقافية بالعربية والإنجليزية.',
      en: 'Interactive archaeological map and curated cultural itineraries in Arabic and English.',
    },
    hieroglyphsTitle: {
      ar: 'أكاديمية الهيروغليفية',
      en: 'Learn Ancient Egyptian Hieroglyphs',
    },
    hieroglyphsDesc: {
      ar: 'اكتشف لغة المصريين القدماء واقرأ أسرار نقوشهم بنفسك عبر منهج متدرج، قاموس علامات غاردنر، معمل كتابة تفاعلي، واختبارات موثقة.',
      en: 'Learn Ancient Egyptian hieroglyphs from zero to reading real temple inscriptions with a structured curriculum, Gardiner sign dictionary, writing lab, and quizzes.',
    },
    statsTitle: { ar: 'محتوى المنصة بالأرقام', en: 'Platform Scope in Verified Numbers' },
  },
  footer: {
    tagline: {
      ar: 'KEMET 360 — بوابتك لاكتشاف الحضارة المصرية بمحتوى تاريخي موثق.',
      en: 'KEMET 360 — Your gateway to discovering Egyptian civilization with verified heritage.',
    },
    copyright: {
      ar: 'جميع الحقوق محفوظة © KEMET 360',
      en: 'All rights reserved © KEMET 360',
    },
  },
} as const;

export function t(obj: { ar: string; en: string }, lang: Lang): string {
  return obj[lang];
}
