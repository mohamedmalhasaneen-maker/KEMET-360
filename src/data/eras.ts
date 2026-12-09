import type { HistoricalEra } from '../types';

export const ERAS: HistoricalEra[] = [
  {
    id: 'predynastic',
    order: 1,
    name: { ar: 'مصر قبل الأسرات', en: 'Predynastic Egypt' },
    dateRange: { ar: 'حوالي 5500 – 3100 ق.م', en: 'c. 5500 – 3100 BCE' },
    startYear: -5500,
    endYear: -3100,
    dynasties: { ar: 'حضارات البداري ونقادة (الأولى والثانية والثالثة)', en: 'Badarian & Naqada I–III Cultures' },
    summary: {
      ar: 'بدايات الاستقرار الزراعي في وادي النيل وظهور المجتمعات المنظمة والفخار الملون والرموز المبكرة للكتابة.',
      en: 'Early agricultural settlements along the Nile, craft specialization, painted pottery, and proto-hieroglyphic symbols.',
    },
    overview: {
      ar: 'شهدت فترة ما قبل الأسرات تحول المجتمعات المصرية من الصيد والجمع إلى الزراعة المستقرة على ضفاف النيل، وظهور ثقافات متميزة في صعيد مصر والدلتا مثل البداري ونقادة ومعادي. وفي نقادة الثالثة بدأت ملامح التوحيد السياسي والرموز الملكية المبكرة في الظهور، بما في ذلك علامات الكتابة المبكرة المكتشفة في مقبرة (U-j) بأبيدوس.',
      en: 'During the Predynastic period, communities along the Nile Valley and Delta transitioned to settled agriculture, developing distinct regional cultures such as Badarian, Maadi, and Naqada I–III. By Naqada III, political centralization and early royal iconography emerged, including early phonetic tags discovered in Tomb U-j at Abydos.',
    },
    keyEvents: [
      { ar: 'استقرار القرى الزراعية المبكرة في الفيوم والبداري', en: 'Establishment of early farming villages in Fayoum and Badari' },
      { ar: 'ازدهار صناعة الفخار الأسود الحافة والأواني الحجرية في نقادة', en: 'Flourishing of black-topped pottery and stone vessels in Naqada' },
      { ar: 'ظهور علامات الكتابة المبكرة في مقبرة U-j بأبيدوس (حوالي 3200 ق.م)', en: 'Earliest proto-hieroglyphic tags in Tomb U-j at Abydos (c. 3200 BCE)' },
    ],
    famousRulers: [
      { ar: 'الملك العقرب الثاني (حاكم من أواخر نقادة الثالثة)', en: 'King Scorpion II (Late Naqada III ruler)' },
      { ar: 'إري حور وكا (حكام الأسرة الصفر في أبيدوس)', en: 'Iry-Hor and Ka (Dynasty 0 rulers at Abydos)' },
    ],
    achievements: [
      { ar: 'تنظيم شبكات الري البسيطة واستئناس المحاصيل', en: 'Early Nile basin irrigation and crop cultivation' },
      { ar: 'البدايات الأولى للتجارة عبر الصحراء الشرقية والبحر الأحمر', en: 'Early trade routes across the Eastern Desert and Red Sea' },
      { ar: 'نحت الصلايات الحجرية واستخدام النحاس المطروق', en: 'Carved siltstone cosmetic palettes and hammered copper tools' },
    ],
    monuments: [
      { ar: 'جبانة أم القعاب بأبيدوس (المقابر المبكرة)', en: 'Umm el-Qaab royal cemetery at Abydos' },
      { ar: 'موقع نخن (هيراكونبوليس) الديني المبكر', en: 'Early ceremonial center at Hierakonpolis (Nekhen)' },
    ],
    sources: [
      'Ian Shaw, The Oxford History of Ancient Egypt (Oxford University Press)',
      'Günter Dreyer, Umm el-Qaab I: Das prädynastische Königsgrab U-j',
    ],
    accentColor: '#C9B186',
    quiz: [
      {
        id: 'pre-q1',
        question: {
          ar: 'أين عُثر على أقدم العلامات المكتوبة المبكرة التي تعود لنهاية عصر ما قبل الأسرات؟',
          en: 'Where were the earliest proto-hieroglyphic inscribed tags from late Predynastic Egypt discovered?',
        },
        options: {
          ar: ['مقبرة U-j في أبيدوس', 'معبد الكرنك بالأقصر', 'هرم خوفو بالجيزة'],
          en: ['Tomb U-j at Abydos', 'Karnak Temple in Luxor', 'Great Pyramid at Giza'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'كشفت حفائر غونتر دراير في مقبرة U-j بأبيدوس عن بطاقات عاجية تحمل علامات هيروغليفية مبكرة تعود لحوالي 3200 ق.م.',
          en: 'Excavations by Günter Dreyer in Tomb U-j at Abydos uncovered ivory labels bearing proto-hieroglyphs dating to c. 3200 BCE.',
        },
        source: { ar: 'أكسفورد لتاريخ مصر القديمة', en: 'Oxford History of Ancient Egypt' },
      },
      {
        id: 'pre-q2',
        question: {
          ar: 'أي من الحضارات التالية يُعد من أبرز حضارات مصر العليا في عصر ما قبل الأسرات؟',
          en: 'Which culture is one of the defining Upper Egyptian Predynastic cultures?',
        },
        options: {
          ar: ['حضارة نقادة', 'العصر البطلمي', 'الأسرة السادسة والعشرون'],
          en: ['Naqada Culture', 'Ptolemaic Period', '26th Dynasty'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'تمثل حضارة نقادة بمراحلها الثلاث (نقادة 1 و2 و3) العمود الفقري لتطور صعيد مصر نحو الوحدة السياسية.',
          en: 'The Naqada culture (phases I–III) traces Upper Egypt’s socio-political evolution toward state unification.',
        },
        source: { ar: 'موسوعة مصر القديمة - إيان شو', en: 'Ian Shaw, Oxford History' },
      },
    ],
  },
  {
    id: 'early-dynastic',
    order: 2,
    name: { ar: 'عصر الأسرات المبكرة', en: 'Early Dynastic Period' },
    dateRange: { ar: 'حوالي 3100 – 2686 ق.م', en: 'c. 3100 – 2686 BCE' },
    startYear: -3100,
    endYear: -2686,
    dynasties: { ar: 'الأسرتان الأولى والثانية', en: 'Dynasties 1 – 2' },
    summary: {
      ar: 'توحيد القطرين وتأسيس العاصمة منف ونشأة الإدارة المركزية والكتابة الهيروغليفية الملكية.',
      en: 'Unification of Upper and Lower Egypt, founding of Memphis, and formalization of royal administration.',
    },
    overview: {
      ar: 'يمثل عصر الأسرات المبكرة ميلاد الدولة المصرية الموحدة على يد الملك نعرمر (مينا)، حيث أُسست مدينة منف في موقع استراتيجي بين الدلتا والصعيد. توطدت في هذه الفترة تقاليد الملكية المقدسة، والتقويم الشمسي، والكتابة الهيروغليفية في السجلات الملكية، مع دفن الملوك في أبيدوس وكبار المسؤولين في سقارة.',
      en: 'The Early Dynastic Period marks the birth of the unified Egyptian state under King Narmer (Menes), with Memphis established as the strategic capital between the Delta and Upper Egypt. Royal administration, standardized hieroglyphic annals, and monumental mudbrick funerary enclosures flourished at Abydos and Saqqara.',
    },
    keyEvents: [
      { ar: 'توحيد مصر العليا والسفلى وتخليده في صلاية نعرمر', en: 'Unification of Upper and Lower Egypt commemorated on the Narmer Palette' },
      { ar: 'تأسيس العاصمة منف (إنب حج - الجدار الأبيض)', en: 'Founding of Memphis (Ineb-Hedj, "The White Wall")' },
      { ar: 'إنشاء حظائر الطقوس الملكية (شونة الزبيب) في أبيدوس', en: 'Construction of royal funerary enclosures at Abydos' },
    ],
    famousRulers: [
      { ar: 'نعرمر (مينا)', en: 'Narmer (Menes)' },
      { ar: 'حور عحا', en: 'Hor-Aha' },
      { ar: 'دن', en: 'Den' },
      { ar: 'خع سخموي', en: 'Khasekhemwy' },
    ],
    achievements: [
      { ar: 'بناء أول جهاز إداري وضريبي مركزي موثق', en: 'Centralized state administration and biennial cattle census' },
      { ar: 'الانتقال التدريجي من الطوب اللبن إلى الحجر المنحوت في عهد خع سخموي', en: 'Transition toward dressed stone architecture under Khasekhemwy' },
    ],
    monuments: [
      { ar: 'صلاية نعرمر (المتحف المصري بالتحرير)', en: 'Narmer Palette (Egyptian Museum, Cairo)' },
      { ar: 'مقابر الأسرتين الأولى والثانية في سقارة وأبيدوس', en: 'Dynasty 1–2 elite mastabas at Saqqara and royal tombs at Abydos' },
    ],
    sources: [
      'Toby Wilkinson, Early Dynastic Egypt (Routledge)',
      'Egyptian Ministry of Tourism and Antiquities',
    ],
    image: '/src/assets/images/rosetta_hieroglyphs_1796815645929.jpg',
    accentColor: '#D4AF37',
    quiz: [
      {
        id: 'ed-q1',
        question: {
          ar: 'ما هي العاصمة التي أُسست عند نقطة التقاء الدلتا بالصعيد بعد توحيد مصر؟',
          en: 'Which city was founded near the apex of the Nile Delta as the capital of unified Egypt?',
        },
        options: {
          ar: ['منف (ممفيس)', 'طيبة', 'الإسكندرية'],
          en: ['Memphis', 'Thebes', 'Alexandria'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'أُسست منف (الجدار الأبيض) لإدارة شؤون مصر العليا والسفلى من نقطة التقاء الإقليمين.',
          en: 'Memphis (Ineb-Hedj) was founded strategically at the junction of Upper and Lower Egypt.',
        },
        source: { ar: 'توبي ويلكنسون - مصر في عصر الأسرات المبكرة', en: 'Toby Wilkinson, Early Dynastic Egypt' },
      },
    ],
  },
  {
    id: 'old-kingdom',
    order: 3,
    name: { ar: 'الدولة القديمة', en: 'Old Kingdom' },
    dateRange: { ar: 'حوالي 2686 – 2181 ق.م', en: 'c. 2686 – 2181 BCE' },
    startYear: -2686,
    endYear: -2181,
    dynasties: { ar: 'الأسرات الثالثة إلى السادسة', en: 'Dynasties 3 – 6' },
    summary: {
      ar: 'عصر بناة الأهرامات؛ ذروة الهندسة الحجرية والتماثيل الواقعية ومتون الأهرام.',
      en: 'The Age of the Pyramids; peak of monumental stone engineering, royal sculpture, and the Pyramid Texts.',
    },
    overview: {
      ar: 'تُعرف الدولة القديمة بعصر بناة الأهرامات، بدءًا من الهرم المدرج للملك زوسر في سقارة الذي صممه الوزير والمعماري إمحوتب، مرورًا بتجارب الملك سنفرو في دهشور، وصولًا إلى أهرامات الجيزة العظمى وأبو الهول. وفي الأسرتين الخامسة والسادسة ظهرت نصوص متون الأهرام في سقارة باعتبارها أقدم النصوص الدينية الجنائزية المدوّنة في تاريخ البشرية.',
      en: 'Known as the Age of the Pyramids, the Old Kingdom began with Djoser’s Step Pyramid at Saqqara designed by Imhotep, progressed through Sneferu’s true pyramids at Dahshur, and culminated in the Giza complex of Khufu, Khafre, and Menkaure. Dynasties 5 and 6 introduced the Pyramid Texts—the oldest surviving corpus of religious literature.',
    },
    keyEvents: [
      { ar: 'بناء هرم زوسر المدرج بسقارة — أول صرح حجري ضخم في العالم', en: 'Construction of Djoser’s Step Pyramid at Saqqara, the earliest monumental stone building' },
      { ar: 'تشييد الهرم الأكبر للملك خوفو في الجيزة (حوالي 2560 ق.م)', en: 'Building of the Great Pyramid of Khufu at Giza (c. 2560 BCE)' },
      { ar: 'نقش متون الأهرام لأول مرة في هرم الملك أوناس', en: 'First inscription of the Pyramid Texts inside the Pyramid of Unas' },
    ],
    famousRulers: [
      { ar: 'زوسر', en: 'Djoser' },
      { ar: 'سنفرو', en: 'Sneferu' },
      { ar: 'خوفو وخفرع ومنكاورع', en: 'Khufu, Khafre, and Menkaure' },
      { ar: 'أوناس وبيبي الثاني', en: 'Unas and Pepi II' },
    ],
    achievements: [
      { ar: 'إتقان الهندسة المعمارية الحجرية ونقل كتل الجرانيت من أسوان', en: 'Mastery of monumental masonry and granite transport from Aswan' },
      { ar: 'تطوير النحت الملكي (تمثال خفرع من الديوريت) وأدب الحكمة (تعاليم بتاح حتب)', en: 'Royal sculpture and Wisdom Literature (Maxims of Ptahhotep)' },
    ],
    monuments: [
      { ar: 'أهرامات الجيزة وأبو الهول', en: 'Giza Pyramids and Great Sphinx' },
      { ar: 'مجموعة زوسر الجنائزية بسقارة وأهرامات دهشور', en: 'Saqqara Step Pyramid Complex & Dahshur Pyramids' },
    ],
    sources: [
      'Mark Lehner, The Complete Pyramids (Thames & Hudson)',
      'UNESCO World Heritage: Memphis and its Necropolis',
    ],
    image: '/src/assets/images/hero_egypt_panorama_1796815644182.jpg',
    accentColor: '#E5C158',
    quiz: [
      {
        id: 'ok-q1',
        question: {
          ar: 'من هو المعماري والوزير الذي أشرف على تصميم هرم زوسر المدرج بسقارة؟',
          en: 'Who was the royal architect and vizier credited with designing Djoser’s Step Pyramid at Saqqara?',
        },
        options: {
          ar: ['إمحوتب', 'سننموت', 'حميونو'],
          en: ['Imhotep', 'Senenmut', 'Hemiunu'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'صمم إمحوتب هرم زوسر المدرج بسقارة في الأسرة الثالثة، بينما أشرف حميونو لاحقًا على هرم خوفو وسننموت على معبد حتشبسوت.',
          en: 'Imhotep designed Djoser’s Step Pyramid in Dynasty 3; Hemiunu later oversaw Khufu’s pyramid, and Senenmut served Hatshepsut.',
        },
        source: { ar: 'مارك لينر - الأهرامات الكاملة', en: 'Mark Lehner, The Complete Pyramids' },
      },
      {
        id: 'ok-q2',
        question: {
          ar: 'في عهد أي ملك ظهرت متون الأهرام منقوشة لأول مرة على جدران حجرة الدفن؟',
          en: 'Inside which king’s pyramid were the Pyramid Texts first inscribed?',
        },
        options: {
          ar: ['أوناس', 'خوفو', 'نعرمر'],
          en: ['Unas', 'Khufu', 'Narmer'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'نُقشت متون الأهرام لأول مرة في هرم الملك أوناس آخر ملوك الأسرة الخامسة بسقارة.',
          en: 'The Pyramid Texts first appeared in the burial chamber of Unas, the last ruler of the 5th Dynasty at Saqqara.',
        },
        source: { ar: 'جيمس ألين - متون الأهرام القديمة', en: 'James P. Allen, The Ancient Egyptian Pyramid Texts' },
      },
    ],
  },
  {
    id: 'middle-kingdom',
    order: 4,
    name: { ar: 'الدولة الوسطى', en: 'Middle Kingdom' },
    dateRange: { ar: 'حوالي 2055 – 1650 ق.م', en: 'c. 2055 – 1650 BCE' },
    startYear: -2055,
    endYear: -1650,
    dynasties: { ar: 'من منتصف الأسرة الحادية عشرة إلى الأسرة الثالثة عشرة', en: 'Mid-Dynasty 11 – Dynasty 13' },
    summary: {
      ar: 'إعادة توحيد البلاد على يد منتوحتب الثاني، وعصر الأدب الكلاسيكي ومشروعات الفيوم الهندسية.',
      en: 'Reunification under Mentuhotep II, the golden age of classical Egyptian literature, and Fayoum land reclamation.',
    },
    overview: {
      ar: 'أعاد الملك منتوحتب الثاني توحيد مصر من طيبة، ليدخل البلاد في عصر الدولة الوسطى الذي يُعد العصر الذهبي للغة المصرية الوسطى والأدب (مثل قصة سنوحي والفلاح الفصيح). كما أنشأ ملوك الأسرة الثانية عشرة مشروعات ري كبرى في الفيوم، ووسّعوا الحصون الحدودية في النوبة مثل بوهين وسمنة.',
      en: 'Mentuhotep II of Thebes reunited Egypt, inaugurating the Middle Kingdom—celebrated as the classical age of Egyptian literature (Story of Sinuhe, Eloquent Peasant) and realistic royal portraiture. Dynasty 12 rulers engineered major waterworks in the Fayoum and built mudbrick fortresses in Nubia.',
    },
    keyEvents: [
      { ar: 'إعادة توحيد مصر بقيادة منتوحتب الثاني وبناء معبده بالدير البحري', en: 'Reunification of Egypt by Mentuhotep II and his terraced temple at Deir el-Bahari' },
      { ar: 'نقل العاصمة إلى إيثت تاوي في عهد أمنمحات الأول', en: 'Relocation of the capital to Itjtawy under Amenemhat I' },
      { ar: 'مشروعات استصلاح الأراضي وتنظيم بحيرة موريس في الفيوم', en: 'Irrigation and land reclamation projects in the Fayoum Oasis' },
    ],
    famousRulers: [
      { ar: 'منتوحتب الثاني', en: 'Mentuhotep II' },
      { ar: 'سنوسرت الأول وسنوسرت الثالث', en: 'Senusret I and Senusret III' },
      { ar: 'أمنمحات الثالث', en: 'Amenemhat III' },
    ],
    achievements: [
      { ar: 'ازدهار نصوص التوابيت ودمقرطة المعتقدات الجنائزية', en: 'Expansion of the Coffin Texts to broader segments of society' },
      { ar: 'صياغة أدق المجوهرات الملكية المصرية (كنوز اللاهون ودهشور)', en: 'Exquisite cloisonné royal jewelry from Lahun and Dahshur' },
    ],
    monuments: [
      { ar: 'معبد منتوحتب الثاني بالدير البحري', en: 'Mortuary Complex of Mentuhotep II at Deir el-Bahari' },
      { ar: 'المقاصير البيضاء لسنوسرت الأول بالكرنك ومقابر بني حسن بالمنيا', en: 'White Chapel of Senusret I at Karnak & Beni Hasan rock-cut tombs' },
    ],
    sources: [
      'Wolfram Grajetzki, The Middle Kingdom of Ancient Egypt (Duckworth)',
      'Barry Kemp, Ancient Egypt: Anatomy of a Civilization',
    ],
    accentColor: '#3B82F6',
    quiz: [
      {
        id: 'mk-q1',
        question: {
          ar: 'أي ملك أعاد توحيد مصر ليبدأ عصر الدولة الوسطى؟',
          en: 'Which ruler reunified Egypt to inaugurate the Middle Kingdom?',
        },
        options: {
          ar: ['منتوحتب الثاني', 'تحتمس الثالث', 'بطليموس الأول'],
          en: ['Mentuhotep II', 'Thutmose III', 'Ptolemy I'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'قاد منتوحتب الثاني من الأسرة الحادية عشرة توحيد القطرين بعد عصر الانتقال الأول.',
          en: 'Mentuhotep II of the 11th Dynasty reunited Upper and Lower Egypt after the First Intermediate Period.',
        },
        source: { ar: 'ولفرام جراجيتزكي - الدولة الوسطى', en: 'Wolfram Grajetzki, The Middle Kingdom' },
      },
    ],
  },
  {
    id: 'new-kingdom',
    order: 5,
    name: { ar: 'الدولة الحديثة', en: 'New Kingdom' },
    dateRange: { ar: 'حوالي 1550 – 1069 ق.م', en: 'c. 1550 – 1069 BCE' },
    startYear: -1550,
    endYear: -1069,
    dynasties: { ar: 'الأسرات الثامنة عشرة والتاسعة عشرة والعشرون', en: 'Dynasties 18 – 20' },
    summary: {
      ar: 'عصر الإمبراطورية المصرية ومعابد الكرنك والأقصر وأبو سمبل ووادي الملوك.',
      en: 'Egypt’s imperial era: Karnak, Luxor, Abu Simbel, Valley of the Kings, and the Amarna transformation.',
    },
    overview: {
      ar: 'بعد طرد الهكسوس على يد الملك أحمس الأول، دخلت مصر عصر الإمبراطورية الكبرى والانفتاح الدبلوماسي والتجاري الواسع. شهدت هذه الحقبة حكم الملكة حتشبسوت وبعثتها إلى بلاد بونت، وانتصارات تحتمس الثالث في مجدو، والتجربة الدينية في تل العمارنة، وكنوز توت عنخ آمون، وعهد رمسيس الثاني وأول معاهدة سلام موثقة في التاريخ بعد معركة قادش.',
      en: 'Following Ahmose I’s expulsion of the Hyksos, Egypt entered its imperial age. Iconic chapters include Hatshepsut’s expedition to Punt, Thutmose III’s Battle of Megiddo, Akhenaten’s Amarna religious shift, Tutankhamun’s intact tomb treasures, and Ramesses II’s Treaty of Kadesh—the earliest surviving international peace treaty.',
    },
    keyEvents: [
      { ar: 'طرد الهكسوس وتأسيس الأسرة الثامنة عشرة بقيادة أحمس الأول', en: 'Expulsion of the Hyksos by Ahmose I' },
      { ar: 'بعثة الملكة حتشبسوت التجارية إلى بلاد بونت', en: 'Queen Hatshepsut’s maritime trade expedition to Punt' },
      { ar: 'اكتشاف مقبرة توت عنخ آمون كاملة عام 1922 بوادي الملوك (KV62)', en: 'Discovery of Tutankhamun’s nearly intact tomb (KV62) in 1922' },
      { ar: 'معاهدة قادش للسلام بين رمسيس الثاني والحيثيين (حوالي 1259 ق.م)', en: 'Egyptian-Hittite Peace Treaty under Ramesses II (c. 1259 BCE)' },
    ],
    famousRulers: [
      { ar: 'أحمس الأول وحتشبسوت وتحتمس الثالث', en: 'Ahmose I, Hatshepsut, and Thutmose III' },
      { ar: 'أخناتون وتوت عنخ آمون', en: 'Akhenaten and Tutankhamun' },
      { ar: 'سيتي الأول ورمسيس الثاني ورمسيس الثالث', en: 'Seti I, Ramesses II, and Ramesses III' },
    ],
    achievements: [
      { ar: 'إنشاء أعظم المجمعات المعبدية مثل بهو الأعمدة بالكرنك ومعبد أبو سمبل', en: 'Construction of the Great Hypostyle Hall at Karnak and rock-cut Abu Simbel' },
      { ar: 'أول معاهدة سلام دولية مكتوبة في التاريخ محفوظة نصوصها في الكرنك وحاتوشا', en: 'First preserved bilateral peace treaty recorded in Karnak and Hattusa' },
    ],
    monuments: [
      { ar: 'مجمع معابد الكرنك ومعبد الأقصر', en: 'Karnak and Luxor Temple Complexes' },
      { ar: 'وادي الملوك ووادي الملكات ومعبد حتشبسوت بالدير البحري', en: 'Valley of the Kings, Valley of the Queens, and Deir el-Bahari' },
      { ar: 'معبد أبو سمبل بالنوبة', en: 'Temples of Abu Simbel' },
    ],
    sources: [
      'Ian Shaw, The Oxford History of Ancient Egypt',
      'Joyce Tyldesley, Ramesses: Egypt’s Greatest Pharaoh',
      'Grand Egyptian Museum Curatorial Archive',
    ],
    image: '/src/assets/images/karnak_hypostyle_1796815644898.jpg',
    accentColor: '#D4AF37',
    quiz: [
      {
        id: 'nk-q1',
        question: {
          ar: 'من الملك الذي أبرم معاهدة السلام الشهيرة مع الحيثيين بعد معركة قادش؟',
          en: 'Which pharaoh concluded the famous peace treaty with the Hittites after the Battle of Kadesh?',
        },
        options: {
          ar: ['رمسيس الثاني', 'خفرع', 'سيتي الثاني'],
          en: ['Ramesses II', 'Khafre', 'Seti II'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'أبرم الملك رمسيس الثاني معاهدة السلام المصرية الحيثية مع الملك حاتوشيلي الثالث حوالي عام 1259 ق.م.',
          en: 'Ramesses II and Hittite king Hattusili III signed the Treaty of Kadesh around 1259 BCE.',
        },
        source: { ar: 'أرشيف معبد الكرنك ومنظمة اليونسكو', en: 'Karnak Inscriptions & UNESCO' },
      },
      {
        id: 'nk-q2',
        question: {
          ar: 'أين تقع مقبرة الملك توت عنخ آمون (KV62)؟',
          en: 'Where is Tutankhamun’s tomb (KV62) located?',
        },
        options: {
          ar: ['وادي الملوك بالبر الغربي للأقصر', 'تل بسطة بالشرقية', 'منطقة سقارة'],
          en: ['Valley of the Kings on Luxor’s West Bank', 'Tell Basta', 'Saqqara'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'تقع مقبرة KV62 في وادي الملوك بالضفة الغربية للأقصر، واكتشفها هوارد كارتر عام 1922.',
          en: 'Tomb KV62 lies in the Valley of the Kings in Luxor and was discovered by Howard Carter in 1922.',
        },
        source: { ar: 'المتحف المصري الكبير', en: 'Grand Egyptian Museum' },
      },
    ],
  },
  {
    id: 'intermediate-periods',
    order: 6,
    name: { ar: 'العصور الانتقالية الأول والثاني والثالث', en: 'First, Second & Third Intermediate Periods' },
    dateRange: { ar: '2181–2055 / 1650–1550 / 1069–664 ق.م', en: '2181–2055 / 1650–1550 / 1069–664 BCE' },
    startYear: -2181,
    endYear: -664,
    dynasties: { ar: 'الأسرات 7–11 و14–17 و21–25', en: 'Dynasties 7–11, 14–17, and 21–25' },
    summary: {
      ar: 'مراحل اللامركزية السياسية، صعود حكام الأقاليم، فترة الهكسوس وحرب التحرير، ثم عهد تانيس والأسرة الكوشية الخامسة والعشرين.',
      en: 'Eras of political decentralization, regional nomarchs, Hyksos rule & liberation, Tanite royal burials, and the 25th Kushite Dynasty.',
    },
    overview: {
      ar: 'تمثل العصور الانتقالية الثلاثة فترات انقسام سياسي تخللت الدول الثلاث الكبرى، لكنها كانت غنية بالتحولات الثقافية والفنية. ففي الانتقالي الأول برز الأدب التاملي وحكام الأقاليم، وفي الثاني سيطر الهكسوس على الدلتا قبل أن يحررها سقنن رع وكامس وأحمس من طيبة، وفي الثالث انتقلت العاصمة الشمالية إلى تانيس ثم ظهرت الأسرة الخامسة والعشرون (بعنخي وطهارقا) التي أحيت الفنون الكلاسيكية.',
      en: 'While marking periods of political fragmentation between the Old, Middle, and New Kingdoms, the three Intermediate Periods sparked profound cultural shifts: regional nomarch tombs and contemplative literature in the First; Hyksos presence in Avaris and Theban liberation wars in the Second; and splendid royal burials at Tanis alongside the Nubian-Egyptian 25th Dynasty renaissance in the Third.',
    },
    keyEvents: [
      { ar: 'صعود حكام الأقاليم وإعادة تشكل السلطة في إهناسيا وطيبة (الانتقالي الأول)', en: 'Rise of regional nomarchs and rival centers at Herakleopolis and Thebes (1st IP)' },
      { ar: 'كفاح سقنن رع وكامس ضد الهكسوس في أواريس (الانتقالي الثاني)', en: 'Theban campaigns of Seqenenre Tao and Kamose against Hyksos Avaris (2nd IP)' },
      { ar: 'كنوز المقابر الملكية الفضية في تانيس وتوحيد بعنخي وطهارقا (الانتقالي الثالث)', en: 'Silver royal tombs of Tanis and 25th Dynasty revival under Piye and Taharqa (3rd IP)' },
    ],
    famousRulers: [
      { ar: 'إنتف الثاني وخيتي', en: 'Intef II and Khety' },
      { ar: 'سقنن رع تاعا وكامس', en: 'Seqenenre Tao and Kamose' },
      { ar: 'بسوسنس الأول وشيشنق الأول وطهارقا', en: 'Psusennes I, Shoshenq I, and Taharqa' },
    ],
    achievements: [
      { ar: 'روائع التعدين الفضي والبرونزي المطعم في تانيس', en: 'Masterful silver coffins and inlaid bronze statuary at Tanis' },
      { ar: 'إدخال الحصان والعجلة الحربية خلال نهاية الانتقالي الثاني', en: 'Adoption of the horse and chariot toward the end of the Second Intermediate Period' },
    ],
    monuments: [
      { ar: 'مقابر ملوك تانيس بالشرقية', en: 'Royal Necropolis of Tanis (San el-Hagar)' },
      { ar: 'كشك طهارقا بالكرنك ومقابر أسيوط وبني حسن المبكرة', en: 'Kiosk of Taharqa at Karnak & provincial rock tombs' },
    ],
    sources: [
      'Kenneth Kitchen, The Third Intermediate Period in Egypt',
      'K.S.B. Ryholt, The Political Situation in Egypt during the Second Intermediate Period',
    ],
    accentColor: '#94A3B8',
    quiz: [
      {
        id: 'ip-q1',
        question: {
          ar: 'أي مدينة في شرق الدلتا اشتهرت بالعثور على مقابر ملوك الأسرتين 21 و22 بتوابيتهم الفضية؟',
          en: 'Which Delta city is renowned for the intact silver-coffin royal tombs of Dynasties 21–22?',
        },
        options: {
          ar: ['تانيس (صان الحجر)', 'أبو سمبل', 'إسنا'],
          en: ['Tanis (San el-Hagar)', 'Abu Simbel', 'Esna'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'اكتشف بيير مونتيه مقابر تانيس الملكية عام 1939–1940، ومن أشهرها التابوت الفضي للملك بسوسنس الأول.',
          en: 'Pierre Montet uncovered the intact Tanis royal tombs in 1939–1940, famously housing Psusennes I’s silver coffin.',
        },
        source: { ar: 'كينيث كيتشن - العصر الانتقالي الثالث', en: 'Kenneth Kitchen, Third Intermediate Period' },
      },
    ],
  },
  {
    id: 'late-period',
    order: 7,
    name: { ar: 'العصر المتأخر', en: 'Late Period' },
    dateRange: { ar: '664 – 332 ق.م', en: '664 – 332 BCE' },
    startYear: -664,
    endYear: -332,
    dynasties: { ar: 'الأسرات السادسة والعشرون إلى الثلاثين', en: 'Dynasties 26 – 30' },
    summary: {
      ar: 'النهضة الصاوية في سايس، الصمود أمام الغزوات الخارجية، وآخر الأسرات المصرية الوطنية (الأسرة 30).',
      en: 'The Saite Renaissance, cultural revival referencing Old Kingdom styles, and Egypt’s final native dynasties.',
    },
    overview: {
      ar: 'يبدأ العصر المتأخر بالنهضة الصاوية للأسرة السادسة والعشرين في سايس بقيادة بسماتيك الأول الذي أعاد توحيد البلاد وفتح التجارة مع المتوسط، وتلتها فترات المقاومة المصرية للحكم الفارسي حتى تأسيس الأسرة الثلاثين (نختنبو الأول والثاني) التي تُعد آخر أسرة حاكمة من أصل مصري خالص وشهدت تشييد صرح الكرنك الأول ومعابد فيلة.',
      en: 'The Late Period opened with the 26th (Saite) Dynasty under Psamtik I, which sparked an artistic renaissance reviving Old and Middle Kingdom forms. After resisting Achaemenid Persian rule, Egypt’s final native dynasty—the 30th Dynasty under Nectanebo I and II—launched monumental building works at Karnak and Philae.',
    },
    keyEvents: [
      { ar: 'توحيد البلاد في عهد بسماتيك الأول وتأسيس مدينة نقراطيس التجارية', en: 'Reunification under Psamtik I and Greek trading settlement at Naukratis' },
      { ar: 'انتشار الكتابة الديموطيقية في المعاملات اليومية والقانونية', en: 'Widespread adoption of Demotic script in administration and literature' },
      { ar: 'ازدهار العمارة المصرية في الأسرة الثلاثين بقيادة نختنبو الأول والثاني', en: 'Monumental building program under Dynasty 30 rulers Nectanebo I & II' },
    ],
    famousRulers: [
      { ar: 'بسماتيك الأول وأحمس الثاني (أمازيس)', en: 'Psamtik I and Amasis (Ahmose II)' },
      { ar: 'نختنبو الأول ونختنبو الثاني', en: 'Nectanebo I and Nectanebo II' },
    ],
    achievements: [
      { ar: 'تشيد البوابة الضخمة الأولى بالكرنك وبدايات معبد إيزيس في فيلة', en: 'First Pylon at Karnak and earliest structures at Philae' },
      { ar: 'نحت التماثيل شديدة الواقعية من حجر البازلت والجرينواك', en: 'Hyper-realistic portraiture sculpted in basalt and greywacke' },
    ],
    monuments: [
      { ar: 'مجمع فيلة (كشك نختنبو الأول)', en: 'Philae Island (Kiosk of Nectanebo I)' },
      { ar: 'الصرح الأول بمعبد الكرنك ومنطقة سيرابيوم سقارة', en: 'First Pylon of Karnak & Serapeum of Saqqara' },
    ],
    sources: [
      'Alan B. Lloyd, The Late Period (Oxford History of Ancient Egypt)',
      'British Museum Late Period Collection Notes',
    ],
    accentColor: '#64748B',
    quiz: [
      {
        id: 'lp-q1',
        question: {
          ar: 'أي أسرة تُعد آخر أسرة حاكمة من أصل مصري وطني قبل قدوم الإسكندر الأكبر؟',
          en: 'Which dynasty was the final native Egyptian ruling dynasty prior to Alexander the Great?',
        },
        options: {
          ar: ['الأسرة الثلاثون', 'الأسرة الثامنة عشرة', 'الأسرة الثانية'],
          en: ['The 30th Dynasty', 'The 18th Dynasty', 'The 2nd Dynasty'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'حكمت الأسرة الثلاثون (380–343 ق.م) بقيادة نختنبو الأول وتيوس ونختنبو الثاني قبل الغزو الفارسي الثاني ثم الإسكندر.',
          en: 'The 30th Dynasty (380–343 BCE), including Nectanebo I and II, was Egypt’s final native pharaonic dynasty.',
        },
        source: { ar: 'ألان لويد - العصر المتأخر', en: 'Alan B. Lloyd, Oxford History' },
      },
    ],
  },
  {
    id: 'ptolemaic',
    order: 8,
    name: { ar: 'العصر البطلمي', en: 'Ptolemaic Period' },
    dateRange: { ar: '332 – 30 ق.م', en: '332 – 30 BCE' },
    startYear: -332,
    endYear: -30,
    dynasties: { ar: 'دولة البطالمة (من بطليموس الأول حتى كليوباترا السابعة)', en: 'Ptolemaic Dynasty (Ptolemy I – Cleopatra VII)' },
    summary: {
      ar: 'تأسيس الإسكندرية ومكتبتها ومنارتها، وتشييد معابد إدفو وكوم أمبو ودندرة وفيلة، ونقش حجر رشيد.',
      en: 'Founding of Alexandria’s Library and Lighthouse, construction of Edfu, Dendera, and Philae temples, and the Rosetta Stone.',
    },
    overview: {
      ar: 'بدأ هذا العصر بدخول الإسكندر الأكبر مصر عام 332 ق.م وتأسيس الإسكندرية، ثم تأسيس الأسرة البطلمية على يد بطليموس الأول. ورغم الطابع الهلنستي للعاصمة الإسكندرية التي احتضنت المكتبة الكبرى ومنارة الإسكندرية، تبنّى البطالمة التقاليد الفرعونية في صعيد مصر وبنوا بعضًا من أكمل المعابد المحفوظة اليوم، كما صدر مرسوم منف على حجر رشيد عام 196 ق.م في عهد بطليموس الخامس.',
      en: 'Beginning with Alexander the Great in 332 BCE and the rise of the Ptolemaic dynasty, Alexandria became the Mediterranean center of science and scholarship through its Library and Pharos Lighthouse. Across Upper Egypt, the Ptolemies built remarkably preserved traditional temples at Edfu, Kom Ombo, Dendera, and Philae, and issued the Rosetta Stone decree in 196 BCE.',
    },
    keyEvents: [
      { ar: 'دخول الإسكندر الأكبر مصر وتأسيس مدينة الإسكندرية عام 331 ق.م', en: 'Founding of Alexandria in 331 BCE' },
      { ar: 'تشييد مكتبة الإسكندرية القديمة ومنارة الإسكندرية (إحدى عجائب العالم السبع)', en: 'Establishment of the Great Library and Pharos Lighthouse of Alexandria' },
      { ar: 'نقش حجر رشيد باللغات الهيروغليفية والديموطيقية واليونانية عام 196 ق.م', en: 'Carving of the trilingual Rosetta Stone decree in 196 BCE' },
    ],
    famousRulers: [
      { ar: 'بطليموس الأول سوتر وبطليموس الثاني فيلادلفوس', en: 'Ptolemy I Soter and Ptolemy II Philadelphus' },
      { ar: 'كليوباترا السابعة فيلوباتور', en: 'Cleopatra VII Philopator' },
    ],
    achievements: [
      { ar: 'قياس محيط الأرض بدقة مدهشة على يد إراتوستينس في مكتبة الإسكندرية', en: 'Eratosthenes’ calculation of Earth’s circumference at Alexandria' },
      { ar: 'حفظ نظام المعابد المصرية الكاملة في إدفو ودندرة وفيلة', en: 'Preservation of complete Egyptian temple architecture at Edfu, Dendera, and Philae' },
    ],
    monuments: [
      { ar: 'معبد حورس في إدفو ومعبد دندرة ومعبد كوم أمبو', en: 'Temples of Edfu, Dendera, and Kom Ombo' },
      { ar: 'معبد إيزيس في فيلة', en: 'Temple of Isis at Philae' },
    ],
    sources: [
      'Günther Hölbl, A History of the Ptolemaic Empire',
      'Bibliotheca Alexandrina Historical Archive',
    ],
    image: '/src/assets/images/rosetta_hieroglyphs_1796815645929.jpg',
    accentColor: '#2563EB',
    quiz: [
      {
        id: 'pt-q1',
        question: {
          ar: 'ما هي الخطوط الثلاثة المنقوشة على حجر رشيد عام 196 ق.م؟',
          en: 'Which three scripts are inscribed on the Rosetta Stone (196 BCE)?',
        },
        options: {
          ar: ['الهيروغليفية والديموطيقية واليونانية القديمة', 'اللاتينية والقبطية والعربية', 'المسمارية والفينيقية واليونانية'],
          en: ['Hieroglyphic, Demotic, and Ancient Greek', 'Latin, Coptic, and Arabic', 'Cuneiform, Phoenician, and Greek'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'يحمل حجر رشيد مرسومًا ملكيًا لبطليموس الخامس مكتوبًا بثلاثة خطوط: الهيروغليفية (للنصوص المقدسة) والديموطيقية (للإدارة) واليونانية.',
          en: 'The Rosetta Stone preserves Ptolemy V’s Memphis decree in Hieroglyphic, Demotic, and Ancient Greek scripts.',
        },
        source: { ar: 'أرشيف المتحف البريطاني وهيئة الآثار', en: 'British Museum & Antiquities Archive' },
      },
    ],
  },
  {
    id: 'roman-byzantine',
    order: 9,
    name: { ar: 'العصر الروماني والقبطي', en: 'Roman & Coptic Period' },
    dateRange: { ar: '30 ق.م – 641 م', en: '30 BCE – 641 CE' },
    startYear: -30,
    endYear: 641,
    dynasties: { ar: 'ولاية مصر الرومانية ثم العصر البيزنطي والقبطي', en: 'Roman Province & Byzantine-Coptic Era' },
    summary: {
      ar: 'مصر سلة غذاء الإمبراطورية، بورتريهات الفيوم الفريدة، وتراث الكنيسة القبطية وأديرة وادي النطرون وسانت كاترين.',
      en: 'Granary of the Roman Empire, Fayoum mummy portraits, and the flourishing of Coptic monasticism and churches.',
    },
    overview: {
      ar: 'بعد معركة أكتيوم عام 30 ق.م أصبحت مصر ولاية رومانية ذات أهمية اقتصادية قصوى لإمداد روما بالقمح. أضاف الرومان أجزاء لمعابد فيلة وإسنا، وظهرت لوحات بورتريهات الفيوم المدهشة، كما نشأ في الإسكندرية وصعيد مصر التراث القبطي والرهبنة المسيحية على يد القديس أنطونيوس الكبير، مع تطور اللغة القبطية المكتوبة بأبجدية مشتقة من اليونانية وسبعة أحرف ديموطيقية.',
      en: 'Following the Battle of Actium in 30 BCE, Egypt became Rome’s vital grain province. The era produced the lifelike Fayoum encaustic mummy portraits, Roman additions at Philae and Esna, and the cradle of Christian monasticism in the Egyptian desert. The Coptic language preserved ancient Egyptian vocabulary written in Greek letters plus seven Demotic signs.',
    },
    keyEvents: [
      { ar: 'ضم مصر إلى الإمبراطورية الرومانية بعد وفاة كليوباترا السابعة (30 ق.م)', en: 'Annexation of Egypt into the Roman Empire (30 BCE)' },
      { ar: 'تأسيس حركة الرهبنة الصحراوية في مصر وانتشار أديرة وادي النطرون', en: 'Birth of desert monasticism and expansion of Wadi El Natrun monasteries' },
      { ar: 'إغلاق معبد فيلة كآخر معبد وثني مصري قديم في القرن السادس الميلادي', en: 'Closure of the Temple of Philae in the 6th century CE' },
    ],
    famousRulers: [
      { ar: 'الإمبراطور أغسطس وتراجان وهادريان', en: 'Emperors Augustus, Trajan, and Hadrian' },
      { ar: 'القديس مار مرقس والقديس أنطونيوس الكبير (رواد التراث القبطي)', en: 'St. Mark and St. Anthony the Great (Coptic heritage pioneers)' },
    ],
    achievements: [
      { ar: 'ابتكار فن بورتريهات الفيوم الواقعي بالشمع الساخن على الخشب', en: 'Encaustic Fayoum mummy portraits bridging Egyptian and Mediterranean art' },
      { ar: 'العمارة القبطية والنسيج القبطي ومخطوطات نجع حمادي', en: 'Coptic architecture, tapestry textiles, and preservation of ancient Egyptian linguistics' },
    ],
    monuments: [
      { ar: 'الكنيسة المعلقة وحصن بابليون بمصر القديمة', en: 'Hanging Church and Babylon Fortress in Old Cairo' },
      { ar: 'مسرح الإسكندرية الروماني وعمود السواري ودير سانت كاترين', en: 'Roman Amphitheater of Alexandria & Saint Catherine’s Monastery' },
    ],
    sources: [
      'Roger S. Bagnall, Egypt in Late Antiquity (Princeton University Press)',
      'Coptic Museum Cairo Collection Guide',
    ],
    accentColor: '#B45309',
    quiz: [
      {
        id: 'rb-q1',
        question: {
          ar: 'ما السمة المميزة للكتابة القبطية التي تطورت في هذا العصر؟',
          en: 'What characterizes the Coptic script that emerged during this era?',
        },
        options: {
          ar: ['استخدام الأبجدية اليونانية مضافًا إليها 7 حروف من الديموطيقية', 'استخدام المسمارية الآشورية', 'كتابة الأرقام الرومانية فقط'],
          en: ['Greek alphabet supplemented by 7 Demotic letters', 'Assyrian cuneiform', 'Roman numerals only'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'تُمثل اللغة القبطية المرحلة الأخيرة من تطور اللغة المصرية القديمة، وكُتبت بالأبجدية اليونانية مع 7 أحرف ديموطيقية لأصوات لا توجد في اليونانية.',
          en: 'Coptic is the final stage of the Egyptian language, written in Greek letters plus 7 Demotic characters for Egyptian phonemes.',
        },
        source: { ar: 'دليل المتحف القبطي بالقاهرة', en: 'Coptic Museum Cairo Guide' },
      },
    ],
  },
  {
    id: 'islamic-modern',
    order: 10,
    name: { ar: 'مصر في العصور الإسلامية والحديثة', en: 'Islamic & Modern Egypt' },
    dateRange: { ar: '641 م – العصر الحاضر', en: '641 CE – Present' },
    startYear: 641,
    endYear: 2026,
    dynasties: { ar: 'الفسطاط والطولونية والفاطمية والأيوبية والمملوكية والعثمانية والحديثة', en: 'Fustat, Tulunid, Fatimid, Ayyubid, Mamluk, Ottoman & Modern Era' },
    summary: {
      ar: 'القاهرة التاريخية والأزهر الشريف وقلعة صلاح الدين والنهضة الحديثة والمتحف المصري الكبير.',
      en: 'Historic Cairo, Al-Azhar, Citadel of Saladin, modern renaissance, and the Grand Egyptian Museum.',
    },
    overview: {
      ar: 'بدأت الحقبة الإسلامية بتأسيس الفسطاط وجامع عمرو بن العاص عام 641م، ثم العسكر والقطائع (جامع أحمد بن طولون)، وصولًا إلى القاهرة الفاطمية والجامع الأزهر عام 970م. وفي العصر الأيوبي شُيّدت قلعة صلاح الدين، وبلغت العمارة المملوكية ذروتها في شارع المعز ومجمع السلطان حسن. وفي العصر الحديث بدأت نهضة التعليم والهندسة والآثار في القرن التاسع عشر والعشرين وصولًا إلى إنشاء المتحف المصري الكبير ومتحف الحضارة.',
      en: 'Beginning with the founding of Fustat and Amr ibn al-As Mosque in 641 CE, Egypt flourished through the Tulunid, Fatimid (founding Cairo and Al-Azhar in 969–970 CE), Ayyubid (Citadel of Saladin), and Mamluk eras of monumental stone architecture. Modern Egypt witnessed educational and cultural modernization alongside world-class heritage stewardship, culminating in NMEC and the Grand Egyptian Museum.',
    },
    keyEvents: [
      { ar: 'تأسيس الفسطاط وبناء جامع عمرو بن العاص (641–642 م)', en: 'Founding of Fustat and Mosque of Amr ibn al-As (641–642 CE)' },
      { ar: 'تأسيس القاهرة والجامع الأزهر (969–970 م)', en: 'Founding of Cairo and Al-Azhar Mosque (969–970 CE)' },
      { ar: 'بناء قلعة صلاح الدين الأيوبي وتطوير العمارة المملوكية بالقاهرة', en: 'Construction of Saladin’s Citadel and Mamluk architectural complexes' },
      { ar: 'افتتاح المتحف القومي للحضارة المصرية وتجهيز المتحف المصري الكبير', en: 'Opening of the National Museum of Egyptian Civilization and Grand Egyptian Museum' },
    ],
    famousRulers: [
      { ar: 'أحمد بن طولون وصلاح الدين الأيوبي والظاهر بيبرس', en: 'Ahmad ibn Tulun, Salah al-Din al-Ayyubi, and Baybars' },
      { ar: 'الناصر محمد بن قلاوون ومحمد علي باشا', en: 'Al-Nasir Muhammad and Muhammad Ali Pasha' },
    ],
    achievements: [
      { ar: 'القاهرة التاريخية بوصفها أحد أغنى مواقع التراث العمراني الإسلامي في العالم', en: 'Historic Cairo as one of the world’s richest living Islamic architectural heritage sites' },
      { ar: 'إنشاء أول مصلحة للآثار المصرية والمتاحف القومية الكبرى في العصر الحديث', en: 'Establishment of modern Egyptology institutions and major national museums' },
    ],
    monuments: [
      { ar: 'قلعة صلاح الدين الأيوبي ومسجد السلطان حسن والجامع الأزهر', en: 'Citadel of Saladin, Mosque-Madrasa of Sultan Hassan, and Al-Azhar' },
      { ar: 'شارع المعز لدين الله الفاطمي والمتحف المصري الكبير', en: 'Al-Muizz Street & the Grand Egyptian Museum (GEM)' },
    ],
    sources: [
      'Doris Behrens-Abouseif, Islamic Architecture in Cairo',
      'UNESCO World Heritage: Historic Cairo',
      'Egyptian Ministry of Tourism and Antiquities',
    ],
    image: '/src/assets/images/cairo_islamic_citadel_1796815646921.jpg',
    accentColor: '#10B981',
    quiz: [
      {
        id: 'im-q1',
        question: {
          ar: 'في أي عام تأسس الجامع الأزهر بعد بناء مدينة القاهرة الفاطمية؟',
          en: 'In which year was Al-Azhar Mosque founded following the establishment of Fatimid Cairo?',
        },
        options: {
          ar: ['970 م', '641 م', '1176 م'],
          en: ['970 CE', '641 CE', '1176 CE'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'أسس جوهر الصقلي مدينة القاهرة عام 969م وبدأ بناء الجامع الأزهر عام 970م ليكون منارة للعلم.',
          en: 'Al-Azhar Mosque was founded in 970 CE by Jawhar al-Siqilli shortly after the establishment of Cairo in 969 CE.',
        },
        source: { ar: 'دوريس بهرنس أبو سيف - العمارة الإسلامية في القاهرة', en: 'Doris Behrens-Abouseif, Islamic Architecture in Cairo' },
      },
      {
        id: 'im-q2',
        question: {
          ar: 'من الذي أمر بإنشاء قلعة الجبل (قلعة القاهرة) على تلال المقطم؟',
          en: 'Who ordered the construction of the Cairo Citadel on the Muqattam Hills?',
        },
        options: {
          ar: ['صلاح الدين الأيوبي', 'أحمد بن طولون', 'رمسيس الثالث'],
          en: ['Salah al-Din al-Ayyubi (Saladin)', 'Ahmad ibn Tulun', 'Ramesses III'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'بدأ صلاح الدين الأيوبي بناء القلعة عام 1176م لتحصين القاهرة وتوحيد أسوارها.',
          en: 'Saladin initiated construction of the Cairo Citadel in 1176 CE to fortify Cairo and Fustat.',
        },
        source: { ar: 'اليونسكو - القاهرة التاريخية', en: 'UNESCO Historic Cairo' },
      },
    ],
  },
];
