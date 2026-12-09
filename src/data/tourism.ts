import type { CulturalItinerary } from '../types';

export const CULTURAL_ITINERARIES: CulturalItinerary[] = [
  {
    id: 'memphis-trail',
    title: { ar: 'مسار أهرامات منف الكبرى والمتاحف', en: 'Greater Memphis Pyramids & Museums Trail' },
    duration: { ar: '3 أيام', en: '3 Days' },
    region: { ar: 'الجيزة والقاهرة', en: 'Giza & Cairo' },
    description: {
      ar: 'رحلة زمنية متسلسلة تبدأ من أول هرم في التاريخ بسقارة إلى أهرامات الجيزة والمتحف المصري الكبير والمتحف القومي للحضارة.',
      en: 'A chronological journey from the world’s earliest stone pyramid at Saqqara to Giza, the Grand Egyptian Museum, and NMEC.',
    },
    stops: [
      { ar: 'اليوم 1: هضبة أهرامات الجيزة وأبو الهول والمتحف المصري الكبير', en: 'Day 1: Giza Plateau, Great Sphinx & Grand Egyptian Museum' },
      { ar: 'اليوم 2: جبانة سقارة (هرم زوسر المدرج) ومنطقة دهشور الأثرية', en: 'Day 2: Saqqara Step Pyramid Complex & Dahshur' },
      { ar: 'اليوم 3: المتحف المصري بالتحرير والمتحف القومي للحضارة المصرية (NMEC)', en: 'Day 3: Egyptian Museum Tahrir & NMEC (Fustat)' },
    ],
    tips: {
      ar: 'ابدأ الزيارات الصباحية عند الساعة 8:00 لتجنب ذروة الحرارة، وتأكد من حجز التذاكر عبر المنصات الرسمية.',
      en: 'Arrive at 8:00 AM for cooler morning light and book museum tickets via official ministry portals.',
    },
    image: '/src/assets/images/hero_egypt_panorama_1796815644182.jpg',
  },
  {
    id: 'upper-egypt-route',
    title: { ar: 'مسار معابد الصعيد والنوبة الخالدة', en: 'Upper Egypt & Nubian Temples Route' },
    duration: { ar: '5 أيام', en: '5 Days' },
    region: { ar: 'الأقصر وأسوان', en: 'Luxor & Aswan' },
    description: {
      ar: 'استكشاف عاصمة الإمبراطورية المصرية في طيبة (الكرنك والأقصر ووادي الملوك) ثم الإبحار جنوبًا نحو إدفو وفيلة وأبو سمبل.',
      en: 'Explore ancient Thebes (Karnak, Luxor, Valley of the Kings) before continuing south to Edfu, Philae, and Abu Simbel.',
    },
    stops: [
      { ar: 'اليوم 1: معابد الكرنك ومعبد الأقصر وطريق الكباش', en: 'Day 1: Karnak, Luxor Temple & Avenue of Sphinxes' },
      { ar: 'اليوم 2: البر الغربي — وادي الملوك ومعبد حتشبسوت وتمثالا ممنون', en: 'Day 2: West Bank — Valley of the Kings, Hatshepsut Temple & Colossi of Memnon' },
      { ar: 'اليوم 3: معبد حورس بإدفو ومعبد كوم أمبو المزدوج', en: 'Day 3: Temple of Horus at Edfu & Kom Ombo' },
      { ar: 'اليوم 4–5: معبد فيلة ومتحف النوبة بأسوان وزيارة أبو سمبل', en: 'Day 4–5: Philae Temple, Nubian Museum & Abu Simbel' },
    ],
    tips: {
      ar: 'أفضل موسم للزيارة من أكتوبر إلى أبريل، مع اصطحاب مياه وقبعة شمسية وأحذية مريحة للمشي.',
      en: 'Best visited October–April; bring sun protection, water, and comfortable walking footwear.',
    },
    image: '/src/assets/images/abu_simbel_facade_1796815645433.jpg',
  },
  {
    id: 'historic-cairo-walk',
    title: { ar: 'مسار القاهرة الإسلامية والقبطية والتنوير', en: 'Islamic, Coptic & Modern Cairo Heritage Walk' },
    duration: { ar: 'يومان', en: '2 Days' },
    region: { ar: 'القاهرة التاريخية', en: 'Historic Cairo' },
    description: {
      ar: 'جولة ثقافية متكاملة تجمع بين مجمع الأديان بمصر القديمة وقلعة صلاح الدين وشارع المعز والجامع الأزهر.',
      en: 'A living heritage walk bridging Old Cairo’s Coptic landmarks, Saladin’s Citadel, Al-Azhar, and Al-Muizz Street.',
    },
    stops: [
      { ar: 'اليوم 1: مجمع الأديان (الكنيسة المعلقة والمتحف القبطي وجامع عمرو بن العاص)', en: 'Day 1: Old Cairo (Hanging Church, Coptic Museum & Amr ibn al-As Mosque)' },
      { ar: 'اليوم 2: قلعة صلاح الدين الأيوبي، مسجد السلطان حسن، وشارع المعز', en: 'Day 2: Saladin Citadel, Sultan Hassan Mosque & Al-Muizz Street' },
    ],
    tips: {
      ar: 'يُراعى ارتداء ملابس محتشمة عند دخول المساجد والكنائس التاريخية واحترام مواعيد الشعائر.',
      en: 'Dress modestly when entering historic mosques and churches and respect active worship schedules.',
    },
    image: '/src/assets/images/cairo_islamic_citadel_1796815646921.jpg',
  },
];
