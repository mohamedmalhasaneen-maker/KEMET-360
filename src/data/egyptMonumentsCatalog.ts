import type { BilingualText } from '../types';

export type LicenseStatus = 'public_domain' | 'open_licensed' | 'authorized' | 'pending_permission';

export interface MonumentCatalogItem {
  id: string;
  title: BilingualText;
  era: BilingualText;
  category:
    | 'predynastic'
    | 'early-dynastic'
    | 'old-kingdom'
    | 'middle-kingdom'
    | 'new-kingdom'
    | 'intermediate'
    | 'late-period'
    | 'greco-roman'
    | 'sites'
    | 'museums'
    | 'artifacts'
    | 'underwater'
    | 'unesco';
  subCategory?: string;
  museumDepartment?: string;
  sourceName: BilingualText;
  sourcePageUrl: string;
  imageUrl: string;
  thumbnailUrl: string;
  licenseStatus: LicenseStatus;
  licenseLabel: string;
  attribution: string;
  description: BilingualText;
  resolution: string;
  lastReviewed: string;
  governorate?: BilingualText;
}

export const EGYPT_MONUMENTS_CATALOG: MonumentCatalogItem[] = [
  {
    id: 'cat-tut-mask',
    title: { ar: 'قناع الملك توت عنخ آمون الذهبي الأصلي', en: 'Original Golden Mask of Tutankhamun' },
    era: { ar: 'الدولة الحديثة (الأسرة الثامنة عشرة)', en: 'New Kingdom (18th Dynasty)' },
    category: 'museums',
    museumDepartment: 'كنوز الملك توت عنخ آمون',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار + أرشيف مفتوح', en: 'Ministry Portal Reference + Open Archive' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
    thumbnailUrl: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0 (Open Archival Alternative)',
    attribution: 'Roland Unger / Wikimedia Commons',
    description: {
      ar: 'صورة فوتوغرافية حقيقية للقناع الجنائزي الذهبي لتوت عنخ آمون المحفوظ بمجموعة المتحف المصري.',
      en: 'Authentic archival photograph of Tutankhamun’s solid gold funerary mask.',
    },
    resolution: '1280 x 1600',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'القاهرة / الجيزة', en: 'Cairo / Giza' },
  },
  {
    id: 'cat-tut-throne',
    title: { ar: 'العرش الذهبي للملك توت عنخ آمون', en: 'The Golden Throne of Tutankhamun' },
    era: { ar: 'الدولة الحديثة (الأسرة الثامنة عشرة)', en: 'New Kingdom (18th Dynasty)' },
    category: 'museums',
    museumDepartment: 'كنوز الملك توت عنخ آمون',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار + أرشيف مفتوح', en: 'Ministry Portal Reference + Open Archive' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/museum-photos/tut-throne.jpg',
    thumbnailUrl: '/museum-photos/tut-throne.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Wikimedia Commons Archive',
    description: {
      ar: 'العرش الملكي المذهب والمطعم بالأحجار الكريمة والزجاج الملون من مقبرة KV62.',
      en: 'Gold-clad throne inlaid with semi-precious stones from Tomb KV62.',
    },
    resolution: '1280 x 960',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'القاهرة / الجيزة', en: 'Cairo / Giza' },
  },
  {
    id: 'cat-giza-great-pyramid',
    title: { ar: 'هرم خوفو الأكبر — هضبة الجيزة', en: 'Great Pyramid of Khufu — Giza Plateau' },
    era: { ar: 'الدولة القديمة (الأسرة الرابعة)', en: 'Old Kingdom (4th Dynasty)' },
    category: 'old-kingdom',
    subCategory: 'الأهرامات',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
    thumbnailUrl: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 2.0 (Open Archival Alternative)',
    attribution: 'Ricardo Liberato / Ministry Portal Reference',
    description: {
      ar: 'أعظم أهرامات الجيزة للملك خوفو، موثق ضمن السجل الرسمي للمعالم الأثرية المصرية.',
      en: 'The Great Pyramid of Khufu, documented in the official Egyptian monuments registry.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'الجيزة', en: 'Giza' },
  },
  {
    id: 'cat-sphinx',
    title: { ar: 'تمثال أبو الهول العظيم — الجيزة', en: 'The Great Sphinx of Giza' },
    era: { ar: 'الدولة القديمة (الأسرة الرابعة)', en: 'Old Kingdom (4th Dynasty)' },
    category: 'old-kingdom',
    subCategory: 'الآثار الثابتة',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/old-kingdom/03-great-sphinx-giza.jpg',
    thumbnailUrl: '/era-photos/old-kingdom/03-great-sphinx-giza.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Wikimedia Commons / Official Registry',
    description: {
      ar: 'حارس الأضرحة الملكية بهضبة الجيزة، مسجل ضمن التراث العالمي.',
      en: 'Guardian of the Giza royal necropolis, UNESCO World Heritage monument.',
    },
    resolution: '1280 x 960',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'الجيزة', en: 'Giza' },
  },
  {
    id: 'cat-tahrir-museum-facade',
    title: { ar: 'المبنى التاريخي للمتحف المصري بالتحرير', en: 'Egyptian Museum Tahrir Historic Facade' },
    era: { ar: 'العصر الحديث (افتتاح 1902)', en: 'Modern Era (Opened 1902)' },
    category: 'museums',
    museumDepartment: 'واجهة ومدخل المتحف',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/site-photos/egyptian-museum-tahrir.jpg',
    thumbnailUrl: '/site-photos/egyptian-museum-tahrir.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 3.0',
    attribution: 'Wikimedia Commons / Ministry Registry',
    description: {
      ar: 'المبنى التاريخي للمتحف المصري بميدان التحرير، يضم أعظم كنوز مصر القديمة.',
      en: 'Historic building of the Egyptian Museum in Tahrir Square housing ancient treasures.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
  {
    id: 'cat-tahrir-khafre',
    title: { ar: 'تمثال خفرع المصنوع من الديوريت — المتحف المصري', en: 'Diorite Statue of Khafre — Egyptian Museum' },
    era: { ar: 'الدولة القديمة', en: 'Old Kingdom' },
    category: 'museums',
    museumDepartment: 'التماثيل الملكية',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/old-kingdom/05-khafre-enthroned.jpg',
    thumbnailUrl: '/era-photos/old-kingdom/05-khafre-enthroned.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Wikimedia Commons / Egyptian Museum Tahrir',
    description: {
      ar: 'تحفة فنون الأسرة الرابعة المعروضة في القاعات الرئيسية للمتحف المصري بالتحرير.',
      en: 'Masterpiece of 4th Dynasty art exhibited in the main Tahrir Museum halls.',
    },
    resolution: '800 x 1067',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
  {
    id: 'cat-karnak-hypostyle',
    title: { ar: 'صالة الأعمدة الكبرى بمعابد الكرنك', en: 'Great Hypostyle Hall at Karnak' },
    era: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    category: 'new-kingdom',
    subCategory: 'المعابد',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    thumbnailUrl: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Wikimedia Commons / Luxor Antiquities Registry',
    description: {
      ar: 'غابة الأعمدة الـ 134 في معبد الكرنك بالأقصر، مسجلة ضمن التراث العالمي.',
      en: 'Forest of 134 columns at Karnak Temple in Luxor, UNESCO World Heritage site.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'الأقصر', en: 'Luxor' },
  },
  {
    id: 'cat-abu-simbel',
    title: { ar: 'معبدا أبو سمبل الكبرى لرمسيس الثاني', en: 'Abu Simbel Temples of Ramesses II' },
    era: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    category: 'new-kingdom',
    subCategory: 'الآثار النوبية',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg',
    thumbnailUrl: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Wikimedia Commons / Nubian Monuments Registry',
    description: {
      ar: 'أعظم معابد الصخور المنحوتة في أسوان، ضمن آثار النوبة المسجلة باليونسكو.',
      en: 'Colossal rock-cut temples in Aswan, UNESCO Nubian monuments.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'أسوان', en: 'Aswan' },
  },
  {
    id: 'cat-narmer-palette',
    title: { ar: 'صلاية الملك نعرمر (مينا) — المتحف المصري', en: 'The Narmer Palette — Egyptian Museum' },
    era: { ar: 'عصر ما قبل الأسرات والعصر العتيق', en: 'Predynastic & Early Dynastic' },
    category: 'early-dynastic',
    museumDepartment: 'القطع الأثرية النادرة',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/early-dynastic/01-narmer-palette-front.jpg',
    thumbnailUrl: '/era-photos/early-dynastic/01-narmer-palette-front.jpg',
    licenseStatus: 'public_domain',
    licenseLabel: 'Public Domain',
    attribution: 'Wikimedia Commons / Tahrir Museum',
    description: {
      ar: 'الوثيقة التأسيسية لتاريخ توحيد القطرين في المتحف المصري.',
      en: 'The foundational unification document of Egypt in the Egyptian Museum.',
    },
    resolution: '800 x 1200',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
  {
    id: 'cat-alexandria-citadel',
    title: { ar: 'قلعة قايتباي البحرية — الإسكندرية', en: 'Citadel of Qaitbay — Alexandria' },
    era: { ar: 'العصر الإسلامي والمملوكي', en: 'Islamic & Mamluk Period' },
    category: 'sites',
    subCategory: 'المواقع الإسلامية والساحلية',
    sourceName: { ar: 'مرجع وزارة السياحة والآثار', en: 'Official Ministry Portal Reference' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/museum-photos/qaitbay-alexandria.jpg',
    thumbnailUrl: '/museum-photos/qaitbay-alexandria.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Wikimedia Commons / Alexandria Antiquities',
    description: {
      ar: 'الحصن المملوكي البارز على ساحل البحر المتوسط في موقع منارة الإسكندرية القديمة.',
      en: 'Prominent Mamluk fortress on the Mediterranean coast at the ancient Lighthouse site.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'الإسكندرية', en: 'Alexandria' },
  },
  {
    id: 'cat-ministry-official-portal',
    title: { ar: 'مرجع البوابة الرسمية لوزارة السياحة والآثار المصرية', en: 'Official Portal Reference of Ministry of Tourism and Antiquities' },
    era: { ar: 'جميع العصور التاريخية', en: 'All Historical Eras' },
    category: 'sites',
    subCategory: 'المصدر الرسمي المعتمد',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry of Tourism and Antiquities Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: '/era-photos/modern/07-grand-egyptian-museum.jpg',
    thumbnailUrl: '/era-photos/modern/07-grand-egyptian-museum.jpg',
    licenseStatus: 'authorized',
    licenseLabel: 'Protected / Requires Written Permission (Ministry Policy)',
    attribution: 'Ministry of Tourism and Antiquities (egymonuments.gov.eg)',
    description: {
      ar: 'المرجع الرسمي الأساسي لتوثيق جميع الآثار والمعالم والمتاحف المصرية.',
      en: 'The official primary reference for documenting all Egyptian monuments and museums.',
    },
    resolution: 'Portal Index',
    lastReviewed: '2026-12-10',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
];
