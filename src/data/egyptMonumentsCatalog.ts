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
    id: 'cat-giza-great-pyramid',
    title: { ar: 'هرم خوفو الأكبر - موقع الآثار المصري', en: 'Great Pyramid of Khufu - Egypt Monuments' },
    era: { ar: 'الدولة القديمة (الأسرة الرابعة)', en: 'Old Kingdom (4th Dynasty)' },
    category: 'old-kingdom',
    subCategory: 'الأهرامات',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry of Tourism and Antiquities Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Kheops-Pyramide.jpg/1280px-Kheops-Pyramide.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 3.0 (Archival Alternative / Open Source)',
    attribution: 'Ricardo Liberato / Ministry Portal Reference',
    description: {
      ar: 'أعظم أهرامات الجيزة لهرم الملك خوفو، موثق ضمن السجل الرسمي للمعالم الأثرية.',
      en: 'The Great Pyramid of Khufu, documented in the official monuments registry.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'الجيزة', en: 'Giza' },
  },
  {
    id: 'cat-sphinx',
    title: { ar: 'تمثال أبو الهول - الجيزة', en: 'The Great Sphinx of Giza' },
    era: { ar: 'الدولة القديمة (الأسرة الرابعة)', en: 'Old Kingdom (4th Dynasty)' },
    category: 'old-kingdom',
    subCategory: 'الآثار الثابتة',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Great_Sphinx_of_Giza_-_20080718a.jpg/1280px-Great_Sphinx_of_Giza_-_20080718a.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 3.0',
    attribution: 'Daniel Mayer / Official Registry',
    description: {
      ar: 'حارس الأضرحة الملكية بهضبة الجيزة، مسجل ضمن التراث العالمي لبيوت الأثر.',
      en: 'Guardian of the Giza royal necropolis, registered World Heritage monument.',
    },
    resolution: '1280 x 960',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'الجيزة', en: 'Giza' },
  },
  {
    id: 'cat-tahrir-museum-facade',
    title: { ar: 'المحفظة المعمارية للمتحف المصري بالتحرير', en: 'Egyptian Museum Tahrir Architectural Facade' },
    era: { ar: 'العصر الحديث (افتتاح 1902)', en: 'Modern Era (Opened 1902)' },
    category: 'museums',
    museumDepartment: 'واجهة ومدخل المتحف',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Egyptian_Museum_Cairo_2015.jpg/1280px-Egyptian_Museum_Cairo_2015.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 4.0',
    attribution: 'Dietmar Giljohann / Ministry Registry',
    description: {
      ar: 'المبنى التاريخي للمتحف المصري بميدان التحرير، يضم أعظم كنوز مصر القديمة.',
      en: 'Historic building of the Egyptian Museum in Tahrir Square housing ancient treasures.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
  {
    id: 'cat-tahrir-khafre',
    title: { ar: 'تمثال خفرع المصنوع من الديوريت - المتحف المصري', en: 'Diorite Statue of Khafre - Egyptian Museum' },
    era: { ar: 'الدولة القديمة', en: 'Old Kingdom' },
    category: 'museums',
    museumDepartment: 'التماثيل الملكية',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Khafre_Egyptian_Museum.jpg/800px-Khafre_Egyptian_Museum.jpg',
    licenseStatus: 'public_domain',
    licenseLabel: 'Public Domain',
    attribution: 'Sailko / Egyptian Museum Tahrir',
    description: {
      ar: 'تحفة فنون الأسرة الرابعة المعروضة في القاعات الرئيسية للمتحف المصري بالتحرير.',
      en: 'Masterpiece of 4th Dynasty art exhibited in the main Tahrir Museum halls.',
    },
    resolution: '800 x 1067',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
  {
    id: 'cat-karnak-hypostyle',
    title: { ar: 'صالة الأعمدة الكبرى بمعابد الكرنك', en: 'Great Hypostyle Hall at Karnak' },
    era: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    category: 'new-kingdom',
    subCategory: 'المعابد',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Karnak_Temple_Hypostyle_Hall.jpg/1280px-Karnak_Temple_Hypostyle_Hall.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 3.0',
    attribution: 'Berthold Werner / Luxor Antiquities Registry',
    description: {
      ar: 'غابة الأعمدة الـ 134 في معبد الكرنك بالأقصر، مسجلة ضمن التراث العالمي.',
      en: 'Forest of 134 columns at Karnak Temple in Luxor, World Heritage site.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'الأقصر', en: 'Luxor' },
  },
  {
    id: 'cat-abu-simbel',
    title: { ar: 'معابد أبو سمبل الكبرى لرمسيس الثاني', en: 'Abu Simbel Temples of Ramesses II' },
    era: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    category: 'new-kingdom',
    subCategory: 'الآثار النوبية',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Abu_Simbel_temple.jpg/1280px-Abu_Simbel_temple.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 3.0',
    attribution: 'Christophe Menebooth / Nubian Monuments Registry',
    description: {
      ar: 'أعظم معابد الصخور المنحوتة في أسوان، ضمن الآثار المسجلة لليونسكو في النوبة.',
      en: 'Colossal rock-cut temples in Aswan, UNESCO Nubian monuments.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'أسوان', en: 'Aswan' },
  },
  {
    id: 'cat-narmer-palette',
    title: { ar: 'لوحة الملك نارمر (مينا) - المتحف المصري', en: 'The Narmer Palette - Egyptian Museum' },
    era: { ar: 'عصر ما قبل الأسرات والعصر العتيق', en: 'Predynastic & Early Dynastic' },
    category: 'early-dynastic',
    museumDepartment: 'القطع الأثرية النادرة والبرديات',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg/800px-Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
    licenseStatus: 'public_domain',
    licenseLabel: 'Public Domain',
    attribution: 'Jean-Pierre Dalbéra / Tahrir Museum',
    description: {
      ar: 'الوثيقة التأسيسية لتاريخ توحيد القطرين في المتحف المصري.',
      en: 'The foundational unification document of Egypt in the Egyptian Museum.',
    },
    resolution: '800 x 1200',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
  {
    id: 'cat-alexandria-citadel',
    title: { ar: 'قلعة قايتباي البحرية - الإسكندرية', en: 'Citadel of Qaitbay - Alexandria' },
    era: { ar: 'العصر الإسلامي والمملوكي', en: 'Islamic & Mamluk Period' },
    category: 'sites',
    subCategory: 'المواقع الإسلامية والساحلية',
    sourceName: { ar: 'الموقع الرسمي لوزارة السياحة والآثار', en: 'Official Ministry Portal' },
    sourcePageUrl: 'https://egymonuments.gov.eg/ar/',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Citadel_of_Qaitbay_Alexandria.jpg/1280px-Citadel_of_Qaitbay_Alexandria.jpg',
    licenseStatus: 'open_licensed',
    licenseLabel: 'CC BY-SA 3.0',
    attribution: 'Marc Ryckaert / Alexandria Antiquities',
    description: {
      ar: 'الحصن المملوكي البارز على ساحل البحر المتوسط في موقع منارة الإسكندرية القديمة.',
      en: 'Prominent Mamluk fortress on the Mediterranean coast at the ancient Lighthouse site.',
    },
    resolution: '1280 x 853',
    lastReviewed: '2026-12-09',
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
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Egyptian_Museum_Cairo_2015.jpg/1280px-Egyptian_Museum_Cairo_2015.jpg',
    licenseStatus: 'authorized',
    licenseLabel: 'Protected / Requires Official Written Permission (Ministry Policy)',
    attribution: 'Ministry of Tourism and Antiquities (egymonuments.gov.eg)',
    description: {
      ar: 'المرجع الرسمي الأساسي لتوثيق جميع الآثار والمعالم والمتاحف المصرية.',
      en: 'The official primary reference for documenting all Egyptian monuments and museums.',
    },
    resolution: 'Portal Index',
    lastReviewed: '2026-12-09',
    governorate: { ar: 'القاهرة', en: 'Cairo' },
  },
];
