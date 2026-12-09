import type { MuseumArtifact, MuseumHall } from '../types';

export const MUSEUM_HALLS: MuseumHall[] = [
  {
    id: 'kings',
    name: { ar: 'قاعة الملوك والملكات', en: 'Hall of Kings & Queens' },
    subtitle: { ar: 'تراث الحكم الملكي المصري عبر الأسرات', en: 'Royal Sovereignty Across the Dynasties' },
    description: {
      ar: 'تضم أبرز الشواهد الملكية والرموز الدالة على السلطة والشرعية عبر تاريخ مصر القديمة، وعلى رأسها تماثيل خفرع ومنقرع وأمنحتب الثالث وحتشبسوت.',
      en: 'Showcasing royal emblems, crowns, and monumental works of Egyptian monarchs including Khafre, Menkaure, Amenhotep III, and Hatshepsut.',
    },
    bgHex: '#0C0F16',
    accentHex: '#D4AF37',
    fogHex: '#0C0F16',
  },
  {
    id: 'sarcophagi',
    name: { ar: 'قاعة التوابيت والمومياوات', en: 'Hall of Sarcophagi & Mummies' },
    subtitle: { ar: 'العمارة الجنائزية ومعتقدات البعث والخلود', en: 'Funerary Craft & Afterlife Beliefs' },
    description: {
      ar: 'تستعرض التوابيت الذهبية والملكية، الأواني الكانوبية، ومقتنيات يويا وتويا وأسرار التحنيط والحفظ الأبدي.',
      en: 'Presenting golden and royal sarcophagi, canopic shrines, Yuya and Thuya artifacts, and ancient preservation traditions.',
    },
    bgHex: '#0A0D12',
    accentHex: '#C9B186',
    fogHex: '#0A0D12',
  },
  {
    id: 'statuary',
    name: { ar: 'قاعة التماثيل واللوحات', en: 'Hall of Statuary & Stelae' },
    subtitle: { ar: 'روائع النحت في الجرانيت والديوريت والشست', en: 'Sculpture in Granite, Diorite & Siltstone' },
    description: {
      ar: 'نماذج توثيقية ولوحات أرشيفية لأشهر التماثيل وصلاية الملك نعرمر وتماثيل الكتبة والنبلاء.',
      en: 'Documented visual plates of iconic royal and noble sculptures including the Narmer Palette.',
    },
    bgHex: '#0D1017',
    accentHex: '#E5C158',
    fogHex: '#0D1017',
  },
  {
    id: 'jewelry',
    name: { ar: 'قاعة قناع وكنوز توت عنخ آمون', en: 'Tutankhamun Mask & Treasures Hall' },
    subtitle: { ar: 'القناع الذهبي، العرش، والحلي الملكية', en: 'Golden Mask, Throne & Royal Adornment' },
    description: {
      ar: 'القاعة الأشهر عالمياً التي تضم القناع الجنائزي الذهبي الأسطوري لتوت عنخ آمون والتربيع الذهبي والعرش الملكي.',
      en: 'The world-renowned hall housing the legendary Golden Funerary Mask, golden shrines, and throne of Tutankhamun.',
    },
    bgHex: '#0B101D',
    accentHex: '#F59E0B',
    fogHex: '#0B101D',
  },
  {
    id: 'hieroglyphs',
    name: { ar: 'قاعة الكتابة الهيروغليفية والبرديات', en: 'Hall of Hieroglyphic Script & Papyri' },
    subtitle: { ar: 'من العلامات المبكرة وفك رموز حجر رشيد', en: 'From Early Glyphs to the Rosetta Stone' },
    description: {
      ar: 'توثيق تطور الخطوط المصرية: الهيروغليفية والهيراطيقية والديموطيقية والبرديات الجنائزية.',
      en: 'Tracing the evolution of Egyptian scripts and mortuary papyri.',
    },
    bgHex: '#090C14',
    accentHex: '#3B82F6',
    fogHex: '#090C14',
  },
  {
    id: 'daily-life',
    name: { ar: 'قاعة الحياة اليومية والحرف', en: 'Hall of Daily Life & Crafts' },
    subtitle: { ar: 'الزراعة والحرف والموسيقى وأدوات المنزل', en: 'Agriculture, Crafts, Music & Home Life' },
    description: {
      ar: 'نظرة قريبة على أدوات الكتبة، الموازين، النسيج، والأنشطة اليومية للمصريين القدماء.',
      en: 'Closer look at scribal palettes, weights, woven textiles, and daily life objects.',
    },
    bgHex: '#100E0C',
    accentHex: '#D97706',
    fogHex: '#100E0C',
  },
  {
    id: 'architecture',
    name: { ar: 'قاعة العمارة المصرية القديمة', en: 'Hall of Ancient Architecture' },
    subtitle: { ar: 'الأهرامات والمسلات والأعمدة اللوتسية', en: 'Pyramids, Obelisks & Lotus Columns' },
    description: {
      ar: 'دراسة هندسية تفاعلية للعناصر المعمارية الخالدة في المعابد والمجموعات الجنائزية.',
      en: 'Interactive structural study of enduring Egyptian architectural forms.',
    },
    bgHex: '#0B0D12',
    accentHex: '#D4AF37',
    fogHex: '#0B0D12',
  },
];

export const MUSEUM_ARTIFACTS: MuseumArtifact[] = [
  // 1. Tutankhamun Golden Mask
  {
    id: 'tut-mask-gem',
    hallId: 'jewelry',
    name: { ar: 'قناع الملك توت عنخ آمون الذهبي الأسطوري', en: 'The Legendary Golden Funerary Mask of Tutankhamun' },
    approxDate: { ar: 'حوالي 1327 ق.م (الأسرة الثامنة عشرة)', en: 'c. 1327 BCE (18th Dynasty)' },
    material: { ar: 'ذهب خالص مطعم باللازورد، الفيروز، العقيق والأوبسيديان', en: 'Solid gold inlaid with lapis lazuli, turquoise, carnelian and obsidian' },
    discoveryLocation: { ar: 'مقبرة توت عنخ آمون (KV62)، وادي الملوك، الأقصر', en: 'Tomb KV62, Valley of the Kings, Luxor' },
    currentLocation: { ar: 'المتحف المصري بالتحرير (وقريباً المتحف المصري الكبير)', en: 'Egyptian Museum Tahrir (Transitioning to GEM)' },
    significance: {
      ar: 'أشهر قطعة أثرية في التاريخ البشري، يزن القناع 11 كجم من الذهب الخالص ويصور الملك برمزية الإله رع في العالم الآخر مع تعويذة كتاب الموتى على كتفيه.',
      en: 'The most famous artifact in human history, weighing 11 kg of solid gold, depicting the king as Osiris with Book of the Dead spells on its shoulders.',
    },
    sources: ['Ministry of Tourism and Antiquities Official Portal (egymonuments.gov.eg)', 'Howard Carter Excavation Archives', 'Griffith Institute Oxford'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Tutankhamun_mask_-_Egyptian_Museum.jpg/800px-Tutankhamun_mask_-_Egyptian_Museum.jpg',
  },
  // 2. Tutankhamun Golden Throne
  {
    id: 'tut-throne',
    hallId: 'jewelry',
    name: { ar: 'العرش الذهبي للملك توت عنخ آمون', en: 'The Golden Throne of Tutankhamun' },
    approxDate: { ar: 'حوالي 1327 ق.م (الأسرة 18)', en: 'c. 1327 BCE (18th Dynasty)' },
    material: { ar: 'خشب مغطى بصفائح الذهب، فضة، أحجار كريمة وعين زجاجية', en: 'Wood cased in gold sheet, silver, semi-precious stones and glass paste' },
    discoveryLocation: { ar: 'مقبرة توت عنخ آمون (KV62)، وادي الملوك', en: 'Tomb KV62, Valley of the Kings' },
    currentLocation: { ar: 'المتحف المصري بالتحرير', en: 'Egyptian Museum Tahrir' },
    significance: {
      ar: 'تحفة فنية فريدة تُظهر على مسند الظهر الملك توت عنخ آمون وزوجته عنخ إسن آمون في مشهد حميمي تحت أشعة إله الشمس آتون.',
      en: 'A magnificent masterwork showing Tutankhamun and his queen Ankhesenamun in an intimate garden scene beneath the Aten rays.',
    },
    sources: ['Howard Carter, The Tomb of Tut-Ankh-Amen', 'Egyptian Museum Official Catalog'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Throne_of_Tutankhamun.jpg/800px-Throne_of_Tutankhamun.jpg',
  },
  // 3. King Khafre Statue
  {
    id: 'khafre-diorite',
    hallId: 'kings',
    name: { ar: 'تمثال الملك خفرع الجلوسي من الديوريت', en: 'Diorite Statue of King Khafre' },
    approxDate: { ar: 'حوالي 2570 ق.م (الأسرة الرابعة)', en: 'c. 2570 BCE (4th Dynasty)' },
    material: { ar: 'حجر ديوريت أسود نادر استُقدم من توشكى', en: 'Rare black diorite quarried from Lower Nubia' },
    discoveryLocation: { ar: 'معبد الوادي لهرم خفرع، الجيزة', en: 'Valley Temple of Khafre, Giza' },
    currentLocation: { ar: 'المتحف المصري بالتحرير (الدور الأرضي)', en: 'Egyptian Museum Tahrir (Ground Floor)' },
    significance: {
      ar: 'أعظم تماثيل الدولة القديمة، يصور الملك جالساً على عرشه يحميه الصقر حورس من الخلف بطريقة عبقرية لا ترى إلا من زاوية محددة.',
      en: 'The pinnacle of Old Kingdom portraiture, showing the king enthroned with the falcon Horus embracing his crown from behind.',
    },
    sources: ['Ministry of Tourism and Antiquities Portal', 'Selim Hassan, Excavations at Giza'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Khafre_Egyptian_Museum.jpg/800px-Khafre_Egyptian_Museum.jpg',
  },
  // 4. Narmer Palette
  {
    id: 'narmer-palette-art',
    hallId: 'statuary',
    name: { ar: 'لوحة الملك نعرمر (مينا) التاريخية', en: 'The Narmer Palette' },
    approxDate: { ar: 'حوالي 3100 ق.م (عصر الأسرات المبكرة)', en: 'c. 3100 BCE (Early Dynastic Period)' },
    material: { ar: 'حجر شيست أخضر (سلت)', en: 'Green Siltstone (Greywacke)' },
    discoveryLocation: { ar: 'معبد حورس في هيراكونبوليس (نخلة)', en: 'Temple of Horus at Nekhen (Hierakonpolis)' },
    currentLocation: { ar: 'المتحف المصري بالتحرير', en: 'Egyptian Museum Tahrir' },
    significance: {
      ar: 'الوثيقة التأسيسية لتاريخ مصر الموحدة تحت التاج المزدوج للشمال والجنوب، وتعتبر أرقى وأقدم سجل تصويري سياسي في التاريخ.',
      en: 'The foundational historic document of unified Egypt under the Double Crown, representing the earliest political narrative art.',
    },
    sources: ['J.E. Quibell, Hierakonpolis', 'Egyptian Museum Masterpieces Guide'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg/800px-Narmer_Palette_-_Cairo_Museum_-_ID_01.jpg',
  },
  // 5. Menkaure Triad
  {
    id: 'menkaure-triad',
    hallId: 'statuary',
    name: { ar: 'ثالوث الملك منقرع مع حتحور وإله الإقليم', en: 'The Triad of King Menkaure with Hathor' },
    approxDate: { ar: 'حوالي 2490 ق.م (الأسرة الرابعة)', en: 'c. 2490 BCE (4th Dynasty)' },
    material: { ar: 'حجر شيست أخضر دقيق النحت', en: 'Finely carved green siltstone' },
    discoveryLocation: { ar: 'معبد الوادي لهرم منقرع، الجيزة', en: 'Valley Temple of Menkaure, Giza' },
    currentLocation: { ar: 'المتحف المصري بالتحرير / متحف بوسطن للفنون', en: 'Egyptian Museum Tahrir / Museum of Fine Arts Boston' },
    significance: {
      ar: 'مجموعات نحتية فريدة تمثل الملك منقرع مع الإلهة حتحور وإله إقليم مصري، تبرز عقيدة الولاية الإلهية للملوك.',
      en: 'Masterpiece sculptures representing King Menkaure flanked by goddess Hathor and a local nome deity.',
    },
    sources: ['George Reisner, Mycerinus: The Temples of the Third Pyramid', 'Egyptian Museum Collection'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Menkaure_Triad_Cairo_Museum.jpg/800px-Menkaure_Triad_Cairo_Museum.jpg',
  },
  // 6. Hatshepsut Sphinx
  {
    id: 'hatshepsut-sphinx-art',
    hallId: 'kings',
    name: { ar: 'أبو الهول للملكة حتشبسوت من الجرانيت الأحمر', en: 'Red Granite Sphinx of Queen Hatshepsut' },
    approxDate: { ar: 'حوالي 1470 ق.م (الأسرة الثامنة عشرة)', en: 'c. 1470 BCE (18th Dynasty)' },
    material: { ar: 'جرانيت أحمر مصقول من محاجر أسوان', en: 'Polished red granite from Aswan' },
    discoveryLocation: { ar: 'معبد الدير البحري، الأقصر', en: 'Deir el-Bahari Temple, Luxor' },
    currentLocation: { ar: 'المتحف المصري بالتحرير (البهو الرئيسي)', en: 'Egyptian Museum Tahrir (Main Atrium)' },
    significance: {
      ar: 'يمثل الملكة العظيمة حتشبسوت بصيغة أبو الهول الملكية مرتدية غطاء النمس واللحية المستعارة تأكيداً لشرعيتها كفرعون.',
      en: 'Depicts Queen Hatshepsut as a royal sphinx wearing the Nemes headdress and false beard to assert her pharaonic authority.',
    },
    sources: ['Ministry of Tourism and Antiquities Portal (egymonuments.gov.eg)', 'Metropolitan Museum / Egyptian Museum Joint Records'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg/800px-Sphinx_of_Hatshepsut_-_Cairo_Museum.jpg',
  },
  // 7. Yuya and Thuya Golden Sarcophagus & Objects
  {
    id: 'yuya-thuya-collection',
    hallId: 'sarcophagi',
    name: { ar: 'مقتنيات وتوابيت يويا وتويا (أجداد الملكة تي)', en: 'Sarcophagi and Funerary Treasures of Yuya and Thuya' },
    approxDate: { ar: 'حوالي 1390 ق.م (الأسرة الثامنة عشرة)', en: 'c. 1390 BCE (18th Dynasty)' },
    material: { ar: 'خشب مذهب، كارتوناج، فضة، ومرمر', en: 'Gilded wood, cartonnage, silver and alabaster' },
    discoveryLocation: { ar: 'مقبرة KV46، وادي الملوك، الأقصر', en: 'Tomb KV46, Valley of the Kings, Luxor' },
    currentLocation: { ar: 'المتحف المصري بالتحرير (قاعة يويا وتويا)', en: 'Egyptian Museum Tahrir (Yuya & Thuya Gallery)' },
    significance: {
      ar: 'أكمل مقبرة ملكية تم اكتشافها سليمة قبل مقبرة توت عنخ آمون، وتضم توابيتهما المذهبة الرائعة وأثاثها الجنائزي الفاخر.',
      en: 'The most intact royal burial discovered before Tutankhamun, featuring immaculate gilded coffins and funerary furniture.',
    },
    sources: ['James E. Quibell, The Tomb of Yuaa and Thuiu', 'Egyptian Museum Catalog'],
    representationType: '2d-plate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Yuya_Cairo_Museum.jpg/800px-Yuya_Cairo_Museum.jpg',
  },
  // 8. Obelisk 3D
  {
    id: 'obelisk-karnak',
    hallId: 'architecture',
    name: { ar: 'مسلة ملكية من الجرانيت الوردي (نموذج هندسي 3D)', en: 'Royal Red Granite Obelisk (3D Reconstruction)' },
    approxDate: { ar: 'حوالي 1470 ق.م (الأسرة 18)', en: 'c. 1470 BCE (18th Dynasty)' },
    material: { ar: 'جرانيت أسوان الوردي وهريم مذهّب بالإلكتروم', en: 'Aswan Red Granite with Electrum Pyramidion' },
    discoveryLocation: { ar: 'معبد الكرنك بالأقصر / محاجر أسوان', en: 'Karnak Temple, Luxor / Aswan Quarries' },
    currentLocation: { ar: 'معبد الكرنك (مسلة حتشبسوت القائمة)', en: 'Karnak Temple (Standing Obelisk of Hatshepsut)' },
    significance: {
      ar: 'ترمز المسلة لأشعة الشمس المتحجرة وتخليد اليوبيل الملكي (حب سد)، وقد نُحتت من كتلة جرانيتية واحدة بارتفاع يقارب 29.5 مترًا.',
      en: 'Symbolizing petrified sun rays and royal jubilees, Hatshepsut’s standing obelisk was quarried as a single ~29.5m monolith from Aswan.',
    },
    sources: ['Labib Habachi, The Obelisks of Egypt', 'Karnak Temple Epigraphic Survey'],
    representationType: '3d-reconstruction',
    modelType: 'obelisk',
  },
  // 9. Step Pyramid 3D
  {
    id: 'step-pyramid-3d',
    hallId: 'architecture',
    name: { ar: 'الهرم المدرج بسقارة (نموذج معماري 3D)', en: 'Step Pyramid of Djoser (3D Architectural Model)' },
    approxDate: { ar: 'حوالي 2667 – 2648 ق.م (الأسرة 3)', en: 'c. 2667 – 2648 BCE (3rd Dynasty)' },
    material: { ar: 'حجر جيري محلي وكسوة من الحجر الجيري الأبيض من طرة', en: 'Local Limestone with Fine Tura Limestone Casing' },
    discoveryLocation: { ar: 'جبانة سقارة، الجيزة', en: 'Saqqara Necropolis, Giza' },
    currentLocation: { ar: 'سقارة (موقع أثري مفتوح للزيارة)', en: 'In situ at Saqqara' },
    significance: {
      ar: 'نموذج يوضح المصاطب الست المتدرجة التي ابتكرها المعماري إمحوتب لتحويل المصطبة التقليدية إلى أول هرم في التاريخ.',
      en: 'Demonstrates Imhotep’s six-tiered stepped mastaba design—the world’s oldest large-scale cut-stone monument.',
    },
    sources: ['Mark Lehner, The Complete Pyramids', 'Jean-Philippe Lauer, Saqqara Studies'],
    representationType: '3d-reconstruction',
    modelType: 'step-pyramid',
  },
];
