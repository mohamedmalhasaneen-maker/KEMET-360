import type { BilingualText, EraPhoto } from '../types';

export interface MuseumTourArtifact {
  id: string;
  name: BilingualText;
  approxDate: BilingualText;
  material: BilingualText;
  discoveryLocation: BilingualText;
  significance: BilingualText;
  image: string;
  attribution: string;
  sourceUrl: string;
}

export interface TahrirHall {
  id: string;
  number: number;
  name: BilingualText;
  subtitle: BilingualText;
  era: BilingualText;
  coverImage: string;
  description: BilingualText;
  photos: EraPhoto[];
  artifacts: MuseumTourArtifact[];
}

export const TAHRIR_TOUR_HALLS: TahrirHall[] = [
  {
    id: 'hall-atrium',
    number: 1,
    name: { ar: 'البهو الرئيسي وتماثيل الدولة الحديثة', en: 'Main Atrium & New Kingdom Statues' },
    subtitle: { ar: 'الطابق الأرضي - البهو المركزي', en: 'Ground Floor - Central Atrium' },
    era: { ar: 'الدولة الحديثة (الأسرة 18 - 20)', en: 'New Kingdom (18th - 20th Dynasties)' },
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Atrium_of_the_Egyptian_Museum_in_Cairo.jpg/1024px-Atrium_of_the_Egyptian_Museum_in_Cairo.jpg',
    description: {
      ar: 'يستقبل الزائر فور دخوله المتحف بهو عملاق تصطف فيه التماثيل الملكية الضخمة المصنوعة من الجرانيت والحجر الجيري لملوك الدولة الحديثة، أبرزهم أمنحتب الثالث وحتشبسوت ورمسيس الثاني.',
      en: 'Welcoming visitors upon entry with colossal granite and limestone statues of New Kingdom pharaohs, prominently featuring Amenhotep III, Hatshepsut, and Ramesses II.',
    },
    photos: [
      {
        id: 'atrium-p1',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Atrium_of_the_Egyptian_Museum_in_Cairo.jpg/1024px-Atrium_of_the_Egyptian_Museum_in_Cairo.jpg',
        title: { ar: 'البهو الرئيسي للمتحف', en: 'Main Museum Atrium' },
        description: { ar: 'التماثيل الضخمة تصطف في الممرات المركزية.', en: 'Colossal statues lining the central corridors.' },
        periodOrDate: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
        sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Atrium_of_the_Egyptian_Museum_in_Cairo.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        attribution: 'By Roland Unger',
        isCover: true,
      },
      {
        id: 'atrium-p2',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg/800px-Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg',
        title: { ar: 'أبو الهول للملكة حتشبسوت', en: 'Sphinx of Queen Hatshepsut' },
        description: { ar: 'تمثال من الجرانيت الأحمر للملكة حتشبسوت بصيغة أبو الهول.', en: 'Red granite sphinx depicting Queen Hatshepsut.' },
        periodOrDate: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
        sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        attribution: 'By Roland Unger',
      },
    ],
    artifacts: [
      {
        id: 'art-sphinx-hatshepsut',
        name: { ar: 'تمثال أبو الهول لحتشبسوت', en: 'Sphinx of Hatshepsut' },
        approxDate: { ar: 'حوالي 1473 - 1458 ق.م', en: 'c. 1473 - 1458 BCE' },
        material: { ar: 'جرانيت أحمر', en: 'Red Granite' },
        discoveryLocation: { ar: 'معبد الدير البحري، الأقصر', en: 'Deir el-Bahari, Luxor' },
        significance: { ar: 'يجسد قوة الملكة حتشبسوت السياسية والدينية بصفتها ملكاً فرعونياً كاملاً.', en: 'Embodies Queen Hatshepsut’s political and religious authority as full pharaoh.' },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg/800px-Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg',
        attribution: 'Roland Unger (Wikimedia)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg',
      },
    ],
  },
  {
    id: 'hall-old-kingdom',
    number: 2,
    name: { ar: 'قاعة الدولة القديمة وعصر الأهرامات', en: 'Old Kingdom & Pyramid Age Hall' },
    subtitle: { ar: 'الطابق الأرضي - الجناح الشمالي', en: 'Ground Floor - North Wing' },
    era: { ar: 'الدولة القديمة (الأسرات 3 - 6)', en: 'Old Kingdom (3rd - 6th Dynasties)' },
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Khafre_Egyptian_Museum.jpg/800px-Khafre_Egyptian_Museum.jpg',
    description: {
      ar: 'تضم هذه القاعة روائع فن العمارة والنحت من عصر بناء الأهرامات، وعلى رأسها تمثال الملك خفرع من الديوريت وكتبة الدولة القديمة وتماثيل الأفراد.',
      en: 'Showcasing masterpieces of sculpture and portraiture from the pyramid-building era, led by the diorite statue of King Khafre and iconic Old Kingdom scribes.',
    },
    photos: [
      {
        id: 'ok-p1',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Khafre_Egyptian_Museum.jpg/800px-Khafre_Egyptian_Museum.jpg',
        title: { ar: 'تمثال خفرع الجلوسي', en: 'Statue of King Khafre' },
        description: { ar: 'تمثال من حجر الديوريت الصلب يصور الملك يحميه الصقر حورس.', en: 'Hard diorite statue depicting the king protected by falcon Horus.' },
        periodOrDate: { ar: 'الأسرة الرابعة', en: '4th Dynasty' },
        sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Khafre_Egyptian_Museum.jpg',
        license: 'Public Domain',
        licenseUrl: 'https://en.wikipedia.org/wiki/Public_domain',
        attribution: 'Public Domain / Sailko',
        isCover: true,
      },
    ],
    artifacts: [
      {
        id: 'art-khafre',
        name: { ar: 'تمثال الملك خفرع', en: 'Statue of King Khafre' },
        approxDate: { ar: 'حوالي 2570 ق.م', en: 'c. 2570 BCE' },
        material: { ar: 'ديوريت أسود', en: 'Black Diorite' },
        discoveryLocation: { ar: 'معبد الوادي لهرم خفرع، الجيزة', en: 'Valley Temple of Khafre, Giza' },
        significance: { ar: 'رمز الخلود والسيادة الإلهية لملوك الأسرة الرابعة.', en: 'Symbol of eternity and divine sovereignty for 4th Dynasty pharaohs.' },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Khafre_Egyptian_Museum.jpg/800px-Khafre_Egyptian_Museum.jpg',
        attribution: 'Sailko (Wikimedia)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Khafre_Egyptian_Museum.jpg',
      },
    ],
  },
  {
    id: 'hall-amarna',
    number: 3,
    name: { ar: 'قاعة العمارنة وفن أمنحتب الرابع', en: 'Amarna Period Hall' },
    subtitle: { ar: 'الطابق الأرضي - الجناح الشرقي', en: 'Ground Floor - East Wing' },
    era: { ar: 'الأسرة الثامنة عشرة (عصر العمارنة)', en: '18th Dynasty (Amarna Period)' },
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Akhenaten_Egyptian_Museum_Cairo_01.jpg/800px-Akhenaten_Egyptian_Museum_Cairo_01.jpg',
    description: {
      ar: 'تعرض هذه القاعة الفن الثوري الفريد الذي ظهر في عهد الملك إخناتون والملكة نفرتيتي، والذي تميز بالواقعية التعبيرية والتركيز على عبادة الإله آتون.',
      en: 'Displaying the revolutionary artistic style of Akhenaten and Nefertiti, characterized by expressive realism and Atenism.',
    },
    photos: [
      {
        id: 'amarna-p1',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Akhenaten_Egyptian_Museum_Cairo_01.jpg/800px-Akhenaten_Egyptian_Museum_Cairo_01.jpg',
        title: { ar: 'تمثال عملاق للملك إخناتون', en: 'Colossal Statue of Akhenaten' },
        description: { ar: 'تمثال ضخم لإخناتون من معبد الكرنك.', en: 'Colossal statue of Akhenaten from Karnak.' },
        periodOrDate: { ar: 'حوالي 1350 ق.م', en: 'c. 1350 BCE' },
        sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Akhenaten_Egyptian_Museum_Cairo_01.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        attribution: 'By Roland Unger',
        isCover: true,
      },
    ],
    artifacts: [
      {
        id: 'art-akhenaten',
        name: { ar: 'تمثال عملاق لإخناتون', en: 'Colossal Statue of Akhenaten' },
        approxDate: { ar: 'حوالي 1353 - 1336 ق.م', en: 'c. 1353 - 1336 BCE' },
        material: { ar: 'حجر رملي ملون', en: 'Painted Sandstone' },
        discoveryLocation: { ar: 'معبد الكرنك، الأقصر', en: 'Karnak Temple, Luxor' },
        significance: { ar: 'يعكس التمرد الفني والعقائدي في عهد الملك الفيلسوف إخناتون.', en: 'Reflects the artistic and theological revolution under Akhenaten.' },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Akhenaten_Egyptian_Museum_Cairo_01.jpg/800px-Akhenaten_Egyptian_Museum_Cairo_01.jpg',
        attribution: 'Roland Unger (Wikimedia)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Akhenaten_Egyptian_Museum_Cairo_01.jpg',
      },
    ],
  },
  {
    id: 'hall-gold-jewelry',
    number: 4,
    name: { ar: 'قاعة الذهب والحلي الملكية', en: 'Royal Gold & Jewelry Hall' },
    subtitle: { ar: 'الطابق العلوي - القاعات الملكية', en: 'Upper Floor - Royal Galleries' },
    era: { ar: 'الدولة الحديثة وعصور مختلفة', en: 'New Kingdom & Multi-Era' },
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg/800px-Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
    description: {
      ar: 'تضم هذه القاعة الآمنة أروع ما أنتجه صائغو الفراعنة من مجوهرات ذهبية، تمائم ملكية، وأحجار كريمية تعكس دقة الفنون الزخرفية.',
      en: 'Housing exquisite gold jewelry, royal amulets, and precious gemstones crafted by ancient Egyptian master goldsmiths.',
    },
    photos: [
      {
        id: 'gold-p1',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg/800px-Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
        title: { ar: 'لوحة نارمر التاريخية', en: 'The Narmer Palette' },
        description: { ar: 'أقدم وثيقة توحيد مصر.', en: 'Earliest historical document of Egypt’s unification.' },
        periodOrDate: { ar: 'عصر الأسرات المبكرة', en: 'Early Dynastic' },
        sourceName: { ar: 'ويكيميديا كومنز', en: 'Wikimedia Commons' },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
        license: 'Public Domain',
        licenseUrl: 'https://en.wikipedia.org/wiki/Public_domain',
        attribution: 'Public Domain / Jean-Pierre Dalbéra',
        isCover: true,
      },
    ],
    artifacts: [
      {
        id: 'art-narmer',
        name: { ar: 'لوحة الملك نارمر (مينا)', en: 'The Narmer Palette' },
        approxDate: { ar: 'حوالي 3100 ق.م', en: 'c. 3100 BCE' },
        material: { ar: 'شيست أخضر (سلت)', en: 'Green Siltstone' },
        discoveryLocation: { ar: 'معبد حورس، نخلة (هيراكونپوليس)', en: 'Hierakonpolis' },
        significance: { ar: 'الوثيقة التأسيسية لتاريخ مصر الموحدة تحت تاج الشمال والجنوب.', en: 'Foundational document of unified Egypt under Upper and Lower crowns.' },
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg/800px-Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
        attribution: 'Jean-Pierre Dalbéra (Wikimedia)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
      },
    ],
  },
];
