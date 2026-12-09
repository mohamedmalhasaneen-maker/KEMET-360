import type { HistoricalFigure } from '../types';

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: 'narmer',
    name: { ar: 'الملك نعرمر (مينا)', en: 'King Narmer (Menes)' },
    title: { ar: 'موحد القطرين ومؤسس الأسرة الأولى', en: 'Unifier of the Two Lands' },
    eraId: 'early-dynastic',
    eraLabel: { ar: 'عصر الأسرات المبكرة', en: 'Early Dynastic Period' },
    dynasty: { ar: 'الأسرة الأولى', en: '1st Dynasty' },
    reignPeriod: { ar: 'حوالي 3100 ق.م', en: 'c. 3100 BCE' },
    achievements: [
      { ar: 'توحيد مصر العليا والسفلى في دولة مركزية واحدة', en: 'Unified Upper and Lower Egypt into a single state' },
      { ar: 'تأسيس نظام الإدارة الملكية المبكر وتثبيت العاصمة عند منف', en: 'Established early royal administration centered near Memphis' },
    ],
    majorEvents: [
      { ar: 'تخليد انتصار التوحيد على صلاية نعرمر المكتشفة في نخن (هيراكونبوليس)', en: 'Victory and unification commemorated on the Narmer Palette from Hierakonpolis' },
    ],
    monuments: [
      { ar: 'صلاية نعرمر ومقبرة B17-B18 بأم القعاب في أبيدوس', en: 'Narmer Palette & Tomb B17-B18 at Umm el-Qaab, Abydos' },
    ],
    sources: ['Toby Wilkinson, Early Dynastic Egypt', 'Egyptian Museum Cairo'],
    cartoucheGlyphs: '𓆢𓌳',
  },
  {
    id: 'djoser',
    name: { ar: 'الملك زوسر (نتجري خت)', en: 'King Djoser (Netjerikhet)' },
    title: { ar: 'صاحب أول صرح حجري هرمي في التاريخ', en: 'Builder of the First Monumental Stone Pyramid' },
    eraId: 'old-kingdom',
    eraLabel: { ar: 'الدولة القديمة', en: 'Old Kingdom' },
    dynasty: { ar: 'الأسرة الثالثة', en: '3rd Dynasty' },
    reignPeriod: { ar: 'حوالي 2667 – 2648 ق.م', en: 'c. 2667 – 2648 BCE' },
    achievements: [
      { ar: 'تشييد المجموعة الهرمية المدرجة بسقارة بإشراف إمحوتب', en: 'Commissioned the Step Pyramid complex at Saqqara under Imhotep' },
      { ar: 'ترسيخ بعثات التعدين في سيناء (وادي مغارة)', en: 'Organized turquoise and copper mining expeditions in Sinai' },
    ],
    majorEvents: [
      { ar: 'الانتقال الثوري في العمارة المصرية من الطوب اللبن إلى الحجر الجيري المنحوت', en: 'Architectural revolution transitioning from mudbrick mastabas to cut limestone' },
    ],
    monuments: [
      { ar: 'هرم زوسر المدرج ومجمع حب سد بسقارة', en: 'Step Pyramid & Heb-Sed Court at Saqqara' },
    ],
    sources: ['Mark Lehner, The Complete Pyramids', 'Ian Shaw, Oxford History'],
    cartoucheGlyphs: '𓊹𓄡𓏏',
  },
  {
    id: 'khufu',
    name: { ar: 'الملك خوفو', en: 'King Khufu' },
    title: { ar: 'باني الهرم الأكبر بالجيزة', en: 'Builder of the Great Pyramid of Giza' },
    eraId: 'old-kingdom',
    eraLabel: { ar: 'الدولة القديمة', en: 'Old Kingdom' },
    dynasty: { ar: 'الأسرة الرابعة', en: '4th Dynasty' },
    reignPeriod: { ar: 'حوالي 2589 – 2566 ق.م', en: 'c. 2589 – 2566 BCE' },
    achievements: [
      { ar: 'بناء الهرم الأكبر الذي ظل أطول مبنى شيده الإنسان لأكثر من 3800 عام', en: 'Built the Great Pyramid, the tallest human structure for over 3,800 years' },
      { ar: 'تنظيم الدولة وإدارة موانئ البحر الأحمر مثل ميناء وادي الجرف', en: 'Managed Red Sea harbors such as Wadi el-Jarf (documented in the Merer Papyri)' },
    ],
    majorEvents: [
      { ar: 'تدوين يوميات المفتش مرر على برديات وادي الجرف حول نقل الحجر الجيري من طرة للجيزة', en: 'Recording of the Diary of Merer detailing limestone transport from Tura to Giza' },
    ],
    monuments: [
      { ar: 'الهرم الأكبر بالجيزة ومراكب خوفو الشمسية (بالمتحف المصري الكبير)', en: 'Great Pyramid of Giza & Khufu Solar Boats (GEM)' },
    ],
    sources: ['Pierre Tallet, Les Papyrus de la Mer Rouge', 'Mark Lehner, Giza Plateau Mapping Project'],
    image: '/src/assets/images/hero_egypt_panorama_1796815644182.jpg',
    cartoucheGlyphs: '𓐍𓅱𓆑𓅱',
  },
  {
    id: 'mentuhotep-ii',
    name: { ar: 'الملك منتوحتب الثاني', en: 'King Mentuhotep II' },
    title: { ar: 'موحد مصر ومؤسس الدولة الوسطى', en: 'Reunifier of Egypt & Founder of the Middle Kingdom' },
    eraId: 'middle-kingdom',
    eraLabel: { ar: 'الدولة الوسطى', en: 'Middle Kingdom' },
    dynasty: { ar: 'الأسرة الحادية عشرة', en: '11th Dynasty' },
    reignPeriod: { ar: 'حوالي 2055 – 2004 ق.م', en: 'c. 2055 – 2004 BCE' },
    achievements: [
      { ar: 'إنهاء الانقسام وإعادة توحيد القطرين تحت حكم طيبة', en: 'Ended the First Intermediate Period division and reunited Egypt' },
      { ar: 'ابتكار طراز المعابد الجنائزية ذات المدرجات في الدير البحري', en: 'Created the innovative terraced mortuary complex at Deir el-Bahari' },
    ],
    majorEvents: [
      { ar: 'انتصار طيبة على حكام إهناسيا وإعادة تأمين الحدود الجنوبية والشرقية', en: 'Theban unification victory and restoration of frontier security' },
    ],
    monuments: [
      { ar: 'معبد منتوحتب الثاني بالدير البحري بالأقصر', en: 'Temple of Mentuhotep II at Deir el-Bahari' },
    ],
    sources: ['Wolfram Grajetzki, The Middle Kingdom', 'Metropolitan Museum of Art Archive'],
    cartoucheGlyphs: '𓏠𓈖𓍿𓅱𓊵𓏏𓊪',
  },
  {
    id: 'senusret-iii',
    name: { ar: 'الملك سنوسرت الثالث', en: 'King Senusret III' },
    title: { ar: 'مصلح الإدارة وباني حصون النوبة', en: 'Administrative Reformer & Nubian Fortress Builder' },
    eraId: 'middle-kingdom',
    eraLabel: { ar: 'الدولة الوسطى', en: 'Middle Kingdom' },
    dynasty: { ar: 'الأسرة الثانية عشرة', en: '12th Dynasty' },
    reignPeriod: { ar: 'حوالي 1870 – 1831 ق.م', en: 'c. 1870 – 1831 BCE' },
    achievements: [
      { ar: 'تطوير الإدارة المركزية وتقسيم البلاد إلى إدارات واضحة (الوعرت)', en: 'Reorganized provincial governance into centralized administrative districts' },
      { ar: 'تشييد سلسلة حصون عسكرية على الجندل الثاني بالنوبة (سمنة وقمنة)', en: 'Built monumental mudbrick fortresses along the Second Cataract' },
    ],
    majorEvents: [
      { ar: 'إطلاق فن البورتريه الملكي الواقعي المعبر عن مسؤولية الحكم', en: 'Introduction of deeply expressive, realistic royal portraiture' },
    ],
    monuments: [
      { ar: 'مجموعة سنوسرت الثالث بدهشور ومقبرته في أبيدوس', en: 'Pyramid Complex at Dahshur & Abydos funerary complex' },
    ],
    sources: ['Ian Shaw, Oxford History', 'British Museum Collection'],
    cartoucheGlyphs: '𓋴𓈖𓄊𓋴𓂋𓏏',
  },
  {
    id: 'hatshepsut',
    name: { ar: 'الملكة حتشبسوت', en: 'Queen Hatshepsut' },
    title: { ar: 'من أعظم ملكات مصر والعصر الذهبي للتجارة والعمارة', en: 'Sovereign Pharaoh of Trade & Monumental Architecture' },
    eraId: 'new-kingdom',
    eraLabel: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    dynasty: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
    reignPeriod: { ar: 'حوالي 1473 – 1458 ق.م', en: 'c. 1473 – 1458 BCE' },
    achievements: [
      { ar: 'تنظيم البعثة البحرية الشهيرة إلى بلاد بونت وجلب اللبان والبخور والأخشاب النادرة', en: 'Dispatched the celebrated maritime expedition to Punt' },
      { ar: 'بناء معبد جسر جسرو في الدير البحري وإقامة مسلات جرانيتية شاهقة بالكرنك', en: 'Built Djeser-Djeseru at Deir el-Bahari and towering granite obelisks at Karnak' },
    ],
    majorEvents: [
      { ar: 'توليها كامل الألقاب الملكية الفرعونية لتحكم في فترة سلام وازدهار اقتصادي', en: 'Assumed full pharaonic regalia during two decades of prosperity and building' },
    ],
    monuments: [
      { ar: 'معبد الدير البحري ومسلات الكرنك والمقصورة الحمراء', en: 'Temple of Hatshepsut at Deir el-Bahari & Red Chapel at Karnak' },
    ],
    sources: ['Kara Cooney, The Woman Who Would Be King', 'Egyptian Ministry of Tourism and Antiquities'],
    cartoucheGlyphs: '𓄂𓏏𓀼𓋴𓅱𓏏',
  },
  {
    id: 'thutmose-iii',
    name: { ar: 'الملك تحتمس الثالث', en: 'King Thutmose III' },
    title: { ar: 'أبرز القادة العسكريين وباني الإمبراطورية المصرية', en: 'Master Strategist of the New Kingdom Empire' },
    eraId: 'new-kingdom',
    eraLabel: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    dynasty: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
    reignPeriod: { ar: 'حوالي 1479 – 1425 ق.م', en: 'c. 1479 – 1425 BCE' },
    achievements: [
      { ar: 'قيادة 17 حملة عسكرية ناجحة دون خسارة معركة واحدة، أبرزها معركة مجدو', en: 'Led 17 military campaigns without defeat, notably the Battle of Megiddo' },
      { ar: 'إنشاء الحديقة النباتية المنقوشة في معبد الكرنك لتوثيق نباتات وطيور الشام', en: 'Commissioned the Botanical Room reliefs at Karnak documenting Levantine flora' },
    ],
    majorEvents: [
      { ar: 'عبور طريق عرونة الجريء ومفاجأة التحالف في معركة مجدو (حوالي 1457 ق.م)', en: 'Daring Aruna Pass march leading to victory at Megiddo (c. 1457 BCE)' },
    ],
    monuments: [
      { ar: 'صالة الاحتفالات (أخ منو) بالكرنك ومقبرة KV34 بوادي الملوك', en: 'Akh-Menu Festival Hall at Karnak & Tomb KV34' },
    ],
    sources: ['Eric Cline, The Battles of Armageddon', 'Donald Redford, The Wars in Syria and Palestine of Thutmose III'],
    cartoucheGlyphs: '𓇳𓏠𓈖𓆣',
  },
  {
    id: 'akhenaten',
    name: { ar: 'الملك أخناتون (أمنحتب الرابع)', en: 'King Akhenaten (Amenhotep IV)' },
    title: { ar: 'مؤسس أخيتاتون وصاحب التحول الديني والفني في العمارنة', en: 'Founder of Akhetaten & the Amarna Period' },
    eraId: 'new-kingdom',
    eraLabel: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    dynasty: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
    reignPeriod: { ar: 'حوالي 1352 – 1336 ق.م', en: 'c. 1352 – 1336 BCE' },
    achievements: [
      { ar: 'بناء العاصمة الجديدة أخيتاتون (تل العمارنة حاليًا) لعبادة قرص الشمس آتون', en: 'Built the new capital Akhetaten (Tell el-Amarna) dedicated to the Aten' },
      { ar: 'إحداث ثورة في الفن المصري القديم عبر الأسلوب العمارني الطبيعي والتعبيري', en: 'Transformed royal art with naturalistic and intimate Amarna family scenes' },
    ],
    majorEvents: [
      { ar: 'مراسلات رسائل تل العمارنة الدبلوماسية المكتوبة بالخط المسماري بين مصر وملوك الشرق الأدنى', en: 'The Amarna Letters diplomatic archive between Egypt and Near Eastern kingdoms' },
    ],
    monuments: [
      { ar: 'موقع تل العمارنة بالمنيا وتمثال أخناتون بالمتحف المصري', en: 'Tell el-Amarna in Minya & Colossi from East Karnak' },
    ],
    sources: ['Barry Kemp, The City of Akhenaten and Nefertiti', 'William Moran, The Amarna Letters'],
    cartoucheGlyphs: '𓇋𓏏𓈖𓅜𓐍',
  },
  {
    id: 'tutankhamun',
    name: { ar: 'الملك توت عنخ آمون', en: 'King Tutankhamun' },
    title: { ar: 'الفرعون الذهبي وصاحب المقبرة المكتملة في وادي الملوك', en: 'The Boy King of Tomb KV62' },
    eraId: 'new-kingdom',
    eraLabel: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    dynasty: { ar: 'الأسرة الثامنة عشرة', en: '18th Dynasty' },
    reignPeriod: { ar: 'حوالي 1336 – 1327 ق.م', en: 'c. 1336 – 1327 BCE' },
    achievements: [
      { ar: 'إصدار لوحة الاستعادة وإرجاع العاصمة إلى منف والمركز الديني إلى طيبة', en: 'Issued the Restoration Stele re-establishing Memphis and traditional temples' },
      { ar: 'حفظ أكبر مجموعة جنائزية ملكية كاملة من العصر الذهبي للأسرة الثامنة عشرة', en: 'Preserved over 5,000 funerary artifacts discovered in Tomb KV62 in 1922' },
    ],
    majorEvents: [
      { ar: 'اكتشاف مقبرته شبه كاملة على يد هوارد كارتر وفريق العمل المصري عام 1922', en: 'Discovery of KV62 by Howard Carter and the Egyptian excavation team in 1922' },
    ],
    monuments: [
      { ar: 'مقبرة KV62 بوادي الملوك ومجموعته الكاملة بالمتحف المصري الكبير', en: 'Tomb KV62 & full collection at the Grand Egyptian Museum' },
    ],
    sources: ['Nicholas Reeves, The Complete Tutankhamun', 'Grand Egyptian Museum'],
    image: '/src/assets/images/museum_tut_mask_1796815644812.jpg',
    cartoucheGlyphs: '𓇋𓏠𓈖𓏏𓅱𓏏𓋹𓋴',
  },
  {
    id: 'ramesses-ii',
    name: { ar: 'الملك رمسيس الثاني', en: 'King Ramesses II' },
    title: { ar: 'رمسيس الأعظم وصاحب أطول عهود البناء والسلام', en: 'Ramesses the Great' },
    eraId: 'new-kingdom',
    eraLabel: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    dynasty: { ar: 'الأسرة التاسعة عشرة', en: '19th Dynasty' },
    reignPeriod: { ar: '1279 – 1213 ق.م (66 عامًا)', en: '1279 – 1213 BCE (66 years)' },
    achievements: [
      { ar: 'بناء عاصمة الدلتا بر-رمسيس ومعبدي أبو سمبل والرامسيوم وإكمال بهو الأعمدة بالكرنك', en: 'Built Pi-Ramesses, Abu Simbel, the Ramesseum, and completed Karnak’s Hypostyle Hall' },
      { ar: 'إبرام أول معاهدة سلام دولية مكتوبة في التاريخ مع الحيثيين', en: 'Signed the landmark Egyptian-Hittite Peace Treaty' },
    ],
    majorEvents: [
      { ar: 'معركة قادش (1274 ق.م) وتأسيس عصر دبلوماسي مستقر دام عقودًا', en: 'Battle of Kadesh (1274 BCE) followed by decades of diplomatic stability' },
    ],
    monuments: [
      { ar: 'معبدا أبو سمبل والرامسيوم ومعبد الأقصر (الصرح الأول)', en: 'Abu Simbel Temples, Ramesseum, and Luxor Temple Pylon' },
    ],
    sources: ['Kenneth Kitchen, Pharaoh Triumphant', 'UNESCO Nubian Monuments'],
    image: '/src/assets/images/abu_simbel_facade_1796815645433.jpg',
    cartoucheGlyphs: '𓇳𓄊𓌷𓂝𓏏𓁟𓇋𓏠𓈖',
  },
  {
    id: 'cleopatra-vii',
    name: { ar: 'الملكة كليوباترا السابعة', en: 'Queen Cleopatra VII' },
    title: { ar: 'آخر ملوك البطالمة ومتقنة اللغة المصرية القديمة', en: 'Last Active Ruler of Ptolemaic Egypt' },
    eraId: 'ptolemaic',
    eraLabel: { ar: 'العصر البطلمي', en: 'Ptolemaic Period' },
    dynasty: { ar: 'الأسرة البطلمية', en: 'Ptolemaic Dynasty' },
    reignPeriod: { ar: '51 – 30 ق.م', en: '51 – 30 BCE' },
    achievements: [
      { ar: 'أول حاكمة بطلمية تتحدث اللغة المصرية بطلاقة إلى جانب عدة لغات أخرى', en: 'First Ptolemaic sovereign recorded to speak the native Egyptian language fluently' },
      { ar: 'حماية استقلال مصر الدبلوماسي لسنوات أمام توسع الجمهورية الرومانية', en: 'Navigated complex Mediterranean diplomacy to preserve Ptolemaic sovereignty' },
    ],
    majorEvents: [
      { ar: 'معركة أكتيوم البحرية عام 31 ق.م وتحول مصر بعدها إلى ولاية رومانية', en: 'Battle of Actium (31 BCE) marking the end of the Hellenistic kingdom' },
    ],
    monuments: [
      { ar: 'نقوش معبد دندرة (الواجهة الخلفية) ومنطقة الإسكندرية الغارقة', en: 'Rear wall reliefs at Dendera Temple & sunken royal quarters of Alexandria' },
    ],
    sources: ['Joyce Tyldesley, Cleopatra: Last Queen of Egypt', 'Plutarch, Life of Antony'],
    cartoucheGlyphs: '𓈎𓃭𓇋𓅱𓊪𓄿𓂧𓂋𓄿',
  },
  {
    id: 'salah-al-din',
    name: { ar: 'صلاح الدين الأيوبي', en: 'Salah al-Din al-Ayyubi (Saladin)' },
    title: { ar: 'مؤسس الدولة الأيوبية وباني قلعة القاهرة', en: 'Founder of the Ayyubid Dynasty & Builder of the Cairo Citadel' },
    eraId: 'islamic-modern',
    eraLabel: { ar: 'مصر في العصور الإسلامية والحديثة', en: 'Islamic & Modern Egypt' },
    dynasty: { ar: 'الدولة الأيوبية', en: 'Ayyubid Dynasty' },
    reignPeriod: { ar: '1171 – 1193 م', en: '1171 – 1193 CE' },
    achievements: [
      { ar: 'بدء تشييد قلعة الجبل وأسوار القاهرة الموحدة عام 1176 م', en: 'Initiated construction of the Cairo Citadel and unified city walls in 1176 CE' },
      { ar: 'دعم المدارس العلمية والمستشفيات (البيمارستان الناصري) بالقاهرة', en: 'Patronized madrasas and hospitals (Bimaristan al-Nasiri) in Cairo' },
    ],
    majorEvents: [
      { ar: 'توحيد الجبهة المصرية الشامية واستعادة القدس عام 1187 م', en: 'United Egypt and the Levant; key figure in 12th-century Mediterranean history' },
    ],
    monuments: [
      { ar: 'قلعة صلاح الدين الأيوبي وباب القلعة والأسوار الشرقية للقاهرة', en: 'Citadel of Cairo & Eastern City Walls' },
    ],
    sources: ['Anne-Marie Eddé, Saladin (Harvard University Press)', 'UNESCO Historic Cairo'],
    image: '/src/assets/images/cairo_islamic_citadel_1796815646921.jpg',
    cartoucheGlyphs: 'صلاح الدين',
  },
  {
    id: 'muhammad-ali',
    name: { ar: 'محمد علي باشا', en: 'Muhammad Ali Pasha' },
    title: { ar: 'باني مصر الحديثة ومؤسس النهضة التعليمية والصناعية', en: 'Architect of Modern Egyptian State Institutions' },
    eraId: 'islamic-modern',
    eraLabel: { ar: 'مصر في العصور الإسلامية والحديثة', en: 'Islamic & Modern Egypt' },
    dynasty: { ar: 'الأسرة العلوية', en: 'Muhammad Ali Dynasty' },
    reignPeriod: { ar: '1805 – 1848 م', en: '1805 – 1848 CE' },
    achievements: [
      { ar: 'إصلاح الزراعة وحفر ترعة المحمودية وبناء القناطر الخيرية', en: 'Modernized irrigation via the Mahmudiyya Canal and Delta Barrages' },
      { ar: 'إرسال البعثات العلمية وإنشاء المدارس العليا ومطبعة بولاق وإصدار مرسوم حماية الآثار (1835)', en: 'Established modern schools, Bulaq Press, and the 1835 Antiquities Protection Decree' },
    ],
    majorEvents: [
      { ar: 'إصدار أول تشريع مصري حديث لحماية الآثار ومنع تهريبها عام 1835 م', en: 'Promulgation of Egypt’s first modern decree protecting antiquities in 1835' },
    ],
    monuments: [
      { ar: 'مسجد محمد علي (الجامع المرمر) بقلعة صلاح الدين وقصر شبرا', en: 'Alabaster Mosque of Muhammad Ali at the Citadel & Shubra Palace' },
    ],
    sources: ['Khaled Fahmy, All the Pasha’s Men', 'Egyptian National Archives'],
    image: '/src/assets/images/cairo_islamic_citadel_1796815646921.jpg',
    cartoucheGlyphs: 'محمد علي',
  },
  {
    id: 'taha-hussein',
    name: { ar: 'الدكتور طه حسين', en: 'Dr. Taha Hussein' },
    title: { ar: 'عميد الأدب العربي ومؤسس مبدأ مجانية التعليم', en: 'Dean of Arabic Literature & Education Pioneer' },
    eraId: 'islamic-modern',
    eraLabel: { ar: 'مصر في العصور الإسلامية والحديثة', en: 'Islamic & Modern Egypt' },
    dynasty: { ar: 'مصر الحديثة (القرن العشرون)', en: 'Modern Egypt (20th Century)' },
    reignPeriod: { ar: '1889 – 1973 م', en: '1889 – 1973 CE' },
    achievements: [
      { ar: 'إرساء مبدأ «التعليم كالماء والهواء» أثناء توليه وزارة المعارف (1950–1952)', en: 'Championed universal public education ("like water and air") as Minister of Education' },
      { ar: 'تأليف الأعمال الأدبية والنقدية الخالدة مثل «الأيام» و«مستقبل الثقافة في مصر»', en: 'Authored classics including Al-Ayyam (The Days) and The Future of Culture in Egypt' },
    ],
    majorEvents: [
      { ar: 'أول حاصل على الدكتوراه من الجامعة المصرية (جامعة القاهرة) عام 1914 م', en: 'First doctorate graduate of the Egyptian University (Cairo University) in 1914' },
    ],
    monuments: [
      { ar: 'متحف طه حسين (رامتان) بالهرم - الجيزة', en: 'Taha Hussein Museum (Ramatan) in Giza' },
    ],
    sources: ['Cairo University Historical Archive', 'Egyptian Ministry of Culture'],
    cartoucheGlyphs: 'طه حسين',
  },
];
