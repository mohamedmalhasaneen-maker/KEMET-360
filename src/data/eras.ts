import type { HistoricalEra } from '../types';
import { ERA_PHOTO_BUNDLES } from './eraGalleries';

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
    image: ERA_PHOTO_BUNDLES.predynastic.cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES.predynastic.cover,
    gallery: ERA_PHOTO_BUNDLES.predynastic.gallery,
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
      { ar: 'شونة الزبيب بأبيدوس ومقابر الأسرتين الأولى والثانية بسقارة', en: 'Shunet el-Zebib at Abydos & Dynasty 1–2 tombs at Saqqara' },
    ],
    sources: [
      'Toby Wilkinson, Early Dynastic Egypt (Routledge)',
      'Egyptian Ministry of Tourism and Antiquities',
    ],
    image: ERA_PHOTO_BUNDLES['early-dynastic'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['early-dynastic'].cover,
    gallery: ERA_PHOTO_BUNDLES['early-dynastic'].gallery,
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
    image: ERA_PHOTO_BUNDLES['old-kingdom'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['old-kingdom'].cover,
    gallery: ERA_PHOTO_BUNDLES['old-kingdom'].gallery,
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
    id: 'first-intermediate',
    order: 4,
    name: { ar: 'العصر الانتقالي الأول', en: 'First Intermediate Period' },
    dateRange: { ar: 'حوالي 2181 – 2055 ق.م', en: 'c. 2181 – 2055 BCE' },
    startYear: -2181,
    endYear: -2055,
    dynasties: { ar: 'الأسرات السابعة إلى بداية الحادية عشرة', en: 'Dynasties 7 – Early 11' },
    summary: {
      ar: 'صعود حكام الأقاليم والتنافس بين إهناسيا وطيبة وازدهار فنون الأقاليم والأدب التأملي.',
      en: 'Rise of regional nomarchs, rivalry between Herakleopolis and Thebes, and distinctive provincial art and literature.',
    },
    overview: {
      ar: 'عقب ضعف السلطة المركزية في نهاية الدولة القديمة، برز نفوذ حكام الأقاليم (النومارخ) في صعيد ومصر الوسطى مثل عنخ تيفي في المعلا وميسحتي في أسيوط. وانقسمت البلاد سياسيًا بين ملوك إهناسيا (الأسرتان 9 و10) وأمراء طيبة (الأسرة 11)، بينما شهدت الفنون تطور الأساليب المحلية وانتشرت النماذج الخشبية واللوحات الجنائزية الإقليمية.',
      en: 'Following the decentralization of the late Old Kingdom, provincial governors (nomarchs) such as Ankhtifi at El-Mo’alla and Mesehti at Asyut assumed greater autonomy. Egypt split between the Herakleopolitan kings (Dynasties 9–10) and Theban rulers (early Dynasty 11), fostering distinctive provincial funerary stelae, wooden tomb models, and reflective wisdom texts.',
    },
    keyEvents: [
      { ar: 'صعود نفوذ حكام الأقاليم وتسجيل السير الذاتية في المعلا وأسيوط', en: 'Rise of autonomous nomarchs recorded in autobiographies at El-Mo’alla and Asyut' },
      { ar: 'التنافس السياسي والعسكري بين مملكة إهناسيا وإمارة طيبة', en: 'Political and military rivalry between Herakleopolis and Thebes' },
      { ar: 'ظهور النصوص التأملية مثل «تحذيرات إيبوور» و«تعاليم مريكارع»', en: 'Emergence of classic reflective texts such as The Instruction for King Merikare' },
    ],
    famousRulers: [
      { ar: 'إنتف الأول وإنتف الثاني (أمراء طيبة)', en: 'Intef I and Intef II (Theban Dynasty 11)' },
      { ar: 'خيتي الأول ومريكارع (حكام إهناسيا)', en: 'Khety and Merikare (Herakleopolitan Dynasties 9–10)' },
      { ar: 'عنخ تيفي (حاكم إقليمي بالمعلا)', en: 'Ankhtifi (Nomarch of Hierakonpolis & Edfu)' },
    ],
    achievements: [
      { ar: 'ازدهار فنون النحت الخشبي للنماذج الجنائزية (الجنود والورش والقوارب)', en: 'Flourishing of wooden funerary models of troops, workshops, and riverboats' },
      { ar: 'تطور اللوحات الجنائزية الإقليمية في نجع الدير ودندرة وصعيد مصر', en: 'Evolution of expressive provincial funerary stelae at Naga el-Deir and Dendera' },
    ],
    monuments: [
      { ar: 'مقبرة عنخ تيفي الصخرية في المعلا', en: 'Rock-cut Tomb of Ankhtifi at El-Mo’alla' },
      { ar: 'مقابر أسيوط ونجع الدير والمقابر الصفية بالطارف بطيبة', en: 'Tombs of Asyut, Naga el-Deir & Saff tombs at El-Tarif, Thebes' },
    ],
    sources: [
      'Ian Shaw, The Oxford History of Ancient Egypt',
      'Stephan Seidlmayer, The First Intermediate Period',
    ],
    image: ERA_PHOTO_BUNDLES['first-intermediate'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['first-intermediate'].cover,
    gallery: ERA_PHOTO_BUNDLES['first-intermediate'].gallery,
    accentColor: '#94A3B8',
    quiz: [
      {
        id: 'fi-q1',
        question: {
          ar: 'ما المدينتان الرئيسيتان اللتان تنافستا على توحيد مصر خلال العصر الانتقالي الأول؟',
          en: 'Which two rival power centers competed for supremacy during the First Intermediate Period?',
        },
        options: {
          ar: ['إهناسيا وطيبة', 'الإسكندرية والفسطاط', 'تانيس ومجيدو'],
          en: ['Herakleopolis and Thebes', 'Alexandria and Fustat', 'Tanis and Megiddo'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'انقسم الحكم بين ملوك إهناسيا في الشمال والوسط (الأسرتين 9 و10) وأمراء طيبة في الجنوب (الأسرة 11).',
          en: 'Power was divided between Herakleopolis (Dynasties 9–10) and Thebes (early Dynasty 11).',
        },
        source: { ar: 'ستيفان زايدلماير - العصر الانتقالي الأول', en: 'Stephan Seidlmayer, Oxford History' },
      },
    ],
  },
  {
    id: 'middle-kingdom',
    order: 5,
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
    image: ERA_PHOTO_BUNDLES['middle-kingdom'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['middle-kingdom'].cover,
    gallery: ERA_PHOTO_BUNDLES['middle-kingdom'].gallery,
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
    id: 'second-intermediate',
    order: 6,
    name: { ar: 'العصر الانتقالي الثاني', en: 'Second Intermediate Period' },
    dateRange: { ar: 'حوالي 1650 – 1550 ق.م', en: 'c. 1650 – 1550 BCE' },
    startYear: -1650,
    endYear: -1550,
    dynasties: { ar: 'الأسرات الرابعة عشرة إلى السابعة عشرة (الهكسوس وأسرة طيبة)', en: 'Dynasties 14 – 17 (Hyksos & Theban Resistance)' },
    summary: {
      ar: 'سيطرة الهكسوس على الدلتا من عاصمتهم أواريس، وكفاح أمراء طيبة للتحرير وإدخال العجلة الحربية.',
      en: 'Hyksos rule from Avaris in the Nile Delta, Theban wars of liberation under Seqenenre and Kamose, and new military technology.',
    },
    overview: {
      ar: 'تزامن العصر الانتقالي الثاني مع انقسام مصر بين الأسرة الخامسة عشرة للهكسوس في شرق الدلتا وعاصمتهم أواريس (تل الضبعة حاليًا) وبين حكام طيبة الوطنيين في الأسرة السابعة عشرة. وقاد سقنن رع تاعا ثم ابناه كامس وأحمس حروب التحرير الموثقة على لوحة كامس في الكرنك حتى طرد الهكسوس وتأسيس الدولة الحديثة.',
      en: 'During the Second Intermediate Period, northern Egypt was governed by the Hyksos 15th Dynasty from Avaris (modern Tell el-Dab’a), while native Egyptian kings of the 17th Dynasty held Upper Egypt from Thebes. Seqenenre Tao and his sons Kamose and Ahmose waged the war of liberation recorded on Kamose’s Karnak victory stelae, introducing horse-drawn chariots and composite bows into Egyptian warfare.',
    },
    keyEvents: [
      { ar: 'صعود حكم الهكسوس في أواريس (تل الضبعة) وسيطرتهم على شمال مصر', en: 'Establishment of Hyksos rule at Avaris (Tell el-Dab’a) in the Eastern Delta' },
      { ar: 'إدخال الحصان والعجلة الحربية والقوس المركب في ساحات القتال المصرية', en: 'Adoption of the horse, chariot, and composite bow in Egypt' },
      { ar: 'حملات سقنن رع تاعا وكامس الموثقة في لوحة الكرنك ضد الهكسوس', en: 'Liberation campaigns of Seqenenre Tao and Kamose documented on the Kamose Stelae' },
    ],
    famousRulers: [
      { ar: 'خيان وأبوفيس (حكام الهكسوس)', en: 'Khayan and Apophis (Hyksos 15th Dynasty)' },
      { ar: 'سوبك إم ساف الأول ونب خبر رع إنتف', en: 'Sobekemsaf I and Nubkheperre Intef' },
      { ar: 'سقنن رع تاعا وكامس (أبطال التحرير بالأسرة 17)', en: 'Seqenenre Tao and Kamose (Theban 17th Dynasty)' },
    ],
    achievements: [
      { ar: 'ابتكار التوابيت الريشية المميزة بطيبة (طراز ريشي)', en: 'Development of the feathered "Rishi" anthropoid coffin style in Thebes' },
      { ar: 'نسخ وحفظ نصوص علمية مهمة مثل بردية ريند الرياضية وبردية إدوين سميث', en: 'Copying and preservation of classic scientific texts including the Rhind Mathematical Papyrus' },
    ],
    monuments: [
      { ar: 'تل الضبعة (أواريس القديمة) بمحافظة الشرقية', en: 'Tell el-Dab’a (Ancient Avaris) in Sharqia' },
      { ar: 'لوحة كامس بمتحف الأقصر ومقابر ذراع أبو النجا بالبر الغربي', en: 'Victory Stele of Kamose (Luxor Museum) & Dra Abu el-Naga tombs' },
    ],
    sources: [
      'K.S.B. Ryholt, The Political Situation in Egypt during the Second Intermediate Period',
      'Manfred Bietak, Avaris: The Capital of the Hyksos',
    ],
    image: ERA_PHOTO_BUNDLES['second-intermediate'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['second-intermediate'].cover,
    gallery: ERA_PHOTO_BUNDLES['second-intermediate'].gallery,
    accentColor: '#A855F7',
    quiz: [
      {
        id: 'si-q1',
        question: {
          ar: 'ما اسم العاصمة التي اتخذها الهكسوس مقرًا لحكمهم في شرق الدلتا؟',
          en: 'What was the Hyksos capital city located at modern Tell el-Dab’a in the Eastern Delta?',
        },
        options: {
          ar: ['أواريس', 'منف', 'طيبة'],
          en: ['Avaris', 'Memphis', 'Thebes'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'اتخذ الهكسوس مدينة أواريس (تل الضبعة حاليًا بمحافظة الشرقية) عاصمة استراتيجية وتجارية لهم في شرق الدلتا.',
          en: 'Avaris (modern Tell el-Dab’a in Sharqia) served as the fortified Hyksos capital during Dynasty 15.',
        },
        source: { ar: 'مانفريد بيتاك - أواريس عاصمة الهكسوس', en: 'Manfred Bietak, Avaris' },
      },
    ],
  },
  {
    id: 'new-kingdom',
    order: 7,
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
    image: ERA_PHOTO_BUNDLES['new-kingdom'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['new-kingdom'].cover,
    gallery: ERA_PHOTO_BUNDLES['new-kingdom'].gallery,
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
    id: 'third-intermediate',
    order: 8,
    name: { ar: 'العصر الانتقالي الثالث', en: 'Third Intermediate Period' },
    dateRange: { ar: 'حوالي 1069 – 664 ق.م', en: 'c. 1069 – 664 BCE' },
    startYear: -1069,
    endYear: -664,
    dynasties: { ar: 'الأسرات الحادية والعشرون إلى الخامسة والعشرين', en: 'Dynasties 21 – 25' },
    summary: {
      ar: 'مقابر ملوك تانيس الفضية والذهبية، بوابة شيشنق بالكرنك، والنهضة الكوشية للأسرة الخامسة والعشرين.',
      en: 'Tanis gold and silver royal burials, the Bubastite Portal of Shoshenq I, and the 25th Dynasty renaissance under Taharqa.',
    },
    overview: {
      ar: 'شهد العصر الانتقالي الثالث انقسامًا إداريًا بين كهنة آمون في طيبة وملوك تانيس (صان الحجر) في شرق الدلتا بالأسرتين 21 و22، حيث اكتُشفت مقابرهم السليمة وكنوز بسوسنس الأول الفضية والذهبية. وفي القرن الثامن ق.م أعاد ملوك الأسرة الخامسة والعشرين الكوشيون (بعنخي وشباكا وطهارقا) توحيد البلاد وشيدوا صروحًا بارزة بالكرنك.',
      en: 'Beginning after the collapse of the 20th Dynasty, rule was shared between Tanite kings in the Delta and High Priests of Amun at Thebes. Intact royal tombs at Tanis yielded extraordinary gold and solid-silver burial treasures of Psusennes I, while the 22nd Dynasty left the Bubastite Portal at Karnak. Later, the 25th Kushite Dynasty (Piye, Shabaka, Taharqa) reunified Egypt and sparked a classicizing architectural revival.',
    },
    keyEvents: [
      { ar: 'اتخاذ تانيس (صان الحجر) عاصمة شمالية وبناء المقابر الملكية السليمة', en: 'Establishment of Tanis (San el-Hagar) as northern capital with intact royal tombs' },
      { ar: 'تأسيس الأسرة 22 بقيادة شيشنق الأول ونقش حملاته ببوابة البوباسطيين', en: 'Rise of the 22nd Dynasty under Shoshenq I and construction of the Bubastite Portal' },
      { ar: 'توحيد مصر في الأسرة 25 (بعنخي وطهارقا) وبناء كشك طهارقا بالكرنك', en: '25th Dynasty reunification under Piye and Taharqa, builder of Karnak’s monumental kiosk' },
    ],
    famousRulers: [
      { ar: 'بسوسنس الأول (الفرعون الفضي)', en: 'Psusennes I ("The Silver Pharaoh")' },
      { ar: 'شيشنق الأول وأوسركون الثاني', en: 'Shoshenq I and Osorkon II' },
      { ar: 'بعنخي وطهارقا (الأسرة 25)', en: 'Piye and Taharqa (25th Dynasty)' },
    ],
    achievements: [
      { ar: 'ذروة صناعة البرونز المطعم بالذهب والفضة (تمثال كاروماما باللوفر)', en: 'Pinnacle of inlaid bronze statuary (Statue of Karomama) and silver coffins' },
      { ar: 'تأليف وإحياء نصوص اللاهوت المنفي (حجر شباكا) وبناء الأعمدة الشاهقة بالكرنك', en: 'Preservation of the Memphite Theology (Shabaka Stone) and colossal Karnak columns' },
    ],
    monuments: [
      { ar: 'جبانة ملوك تانيس بصان الحجر (الشرقية)', en: 'Royal Necropolis of Tanis (San el-Hagar)' },
      { ar: 'بوابة شيشنق الأول وكشك طهارقا بمعبد الكرنك', en: 'Bubastite Portal & Kiosk of Taharqa at Karnak' },
    ],
    sources: [
      'Kenneth Kitchen, The Third Intermediate Period in Egypt',
      'John Taylor, Aspects of the History of the Third Intermediate Period',
    ],
    image: ERA_PHOTO_BUNDLES['third-intermediate'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['third-intermediate'].cover,
    gallery: ERA_PHOTO_BUNDLES['third-intermediate'].gallery,
    accentColor: '#38BDF8',
    quiz: [
      {
        id: 'ti-q1',
        question: {
          ar: 'أي مدينة في شرق الدلتا اشتهرت باكتشاف المقابر الملكية السليمة وتابوت بسوسنس الأول الفضي؟',
          en: 'Which Delta capital is famous for the intact royal tombs housing Psusennes I’s silver coffin?',
        },
        options: {
          ar: ['تانيس (صان الحجر)', 'إدفو', 'الفيوم'],
          en: ['Tanis (San el-Hagar)', 'Edfu', 'Fayoum'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'اكتشف عالم الآثار بيير مونتيه مقابر تانيس عام 1939–1940، وعثر داخلها على التابوت الفضي والقناع الذهبي للملك بسوسنس الأول.',
          en: 'Pierre Montet uncovered the intact Tanis royal burials in 1939–1940, including Psusennes I’s silver coffin and gold mask.',
        },
        source: { ar: 'كينيث كيتشن - العصر الانتقالي الثالث', en: 'Kenneth Kitchen, Third Intermediate Period' },
      },
    ],
  },
  {
    id: 'late-period',
    order: 9,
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
      { ar: 'تشييد البوابة الضخمة الأولى بالكرنك وكشك نختنبو الأول في فيلة', en: 'First Pylon at Karnak and Kiosk of Nectanebo I at Philae' },
      { ar: 'نحت التماثيل شديدة الواقعية من حجر البازلت والجرينواك', en: 'Hyper-realistic portraiture sculpted in basalt and greywacke' },
    ],
    monuments: [
      { ar: 'مجمع فيلة (كشك نختنبو الأول) ومعبد هيبس بالخارجة', en: 'Philae Island (Kiosk of Nectanebo I) & Temple of Hibis' },
      { ar: 'سرابيوم سقارة ومقبرة بيتوزيريس بتونة الجبل', en: 'Serapeum of Saqqara & Tomb of Petosiris at Tuna el-Gebel' },
    ],
    sources: [
      'Alan B. Lloyd, The Late Period (Oxford History of Ancient Egypt)',
      'British Museum Late Period Collection Notes',
    ],
    image: ERA_PHOTO_BUNDLES['late-period'].cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES['late-period'].cover,
    gallery: ERA_PHOTO_BUNDLES['late-period'].gallery,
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
    order: 10,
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
      { ar: 'معبد إيزيس في فيلة وحجر رشيد', en: 'Temple of Isis at Philae & the Rosetta Stone' },
    ],
    sources: [
      'Günther Hölbl, A History of the Ptolemaic Empire',
      'Bibliotheca Alexandrina Historical Archive',
    ],
    image: ERA_PHOTO_BUNDLES.ptolemaic.cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES.ptolemaic.cover,
    gallery: ERA_PHOTO_BUNDLES.ptolemaic.gallery,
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
    id: 'roman',
    order: 11,
    name: { ar: 'العصر الروماني', en: 'Roman Period' },
    dateRange: { ar: '30 ق.م – 641 م', en: '30 BCE – 641 CE' },
    startYear: -30,
    endYear: 641,
    dynasties: { ar: 'ولاية مصر الرومانية والعصر البيزنطي والقبطي', en: 'Roman Province of Aegyptus & Byzantine-Coptic Era' },
    summary: {
      ar: 'مصر سلة غذاء الإمبراطورية، مسرح كوم الدكة وعمود السواري، بورتريهات الفيوم، وحصن بابليون والأديرة القبطية.',
      en: 'Granary of Rome, Kom el-Dikka and Pompey’s Pillar, Fayoum mummy portraits, Babylon Fortress, and Coptic monasticism.',
    },
    overview: {
      ar: 'بعد معركة أكتيوم عام 30 ق.م ضمّ الإمبراطور أغسطس مصر إلى الإمبراطورية الرومانية بوصفها أهم ولاية لإمداد روما بالقمح. شُيّدت في هذا العصر صروح معمارية بارزة مثل مسرح كوم الدكة وعمود السواري بالإسكندرية، وكشك تراجان في فيلة، وقاعة أعمدة معبد إسنا، كما ازدهر فن بورتريهات الفيوم الواقعي، ونشأت حركة الرهبنة القبطية والأديرة التاريخية كدير سانت كاترين ووادي النطرون.',
      en: 'Following the Battle of Actium in 30 BCE, Emperor Augustus annexed Egypt as Rome’s prized grain province. Roman Egypt yielded monumental sites—Kom el-Dikka, Pompey’s Pillar, Trajan’s Kiosk at Philae, and the Esna Temple reliefs—alongside lifelike encaustic Fayoum portraits. In Late Antiquity, Egypt became the cradle of Christian monasticism and Coptic script, preserved in Babylon Fortress and Saint Catherine’s Monastery.',
    },
    keyEvents: [
      { ar: 'ضم مصر ولايةً رومانية خاصة للإمبراطور أغسطس عام 30 ق.م', en: 'Annexation of Egypt as an imperial Roman province under Augustus (30 BCE)' },
      { ar: 'ازدهار فن بورتريهات الفيوم وتشييد كشك تراجان ومعبد إسنا', en: 'Flourishing of Fayoum mummy portraits, Trajan’s Kiosk, and Esna Temple reliefs' },
      { ar: 'انتشار المسيحية في مصر وتأسيس الأديرة في وادي النطرون وسيناء', en: 'Spread of Christianity, Coptic script, and desert monasteries in Wadi El Natrun & Sinai' },
    ],
    famousRulers: [
      { ar: 'الإمبراطور أغسطس وتراجان وهادريان ودقلديانوس', en: 'Emperors Augustus, Trajan, Hadrian, and Diocletian' },
      { ar: 'الإمبراطور جستنيان والقديس أنطونيوس الكبير', en: 'Emperor Justinian & St. Anthony the Great' },
    ],
    achievements: [
      { ar: 'ابتكار بورتريهات الفيوم بالشمع الساخن على ألواح الخشب', en: 'Encaustic Fayoum portraits bridging Mediterranean realism and Egyptian burial traditions' },
      { ar: 'تطوير الكتابة القبطية (الأبجدية اليونانية مضافًا إليها 7 حروف ديموطيقية)', en: 'Development of the Coptic alphabet preserving ancient Egyptian vocabulary' },
    ],
    monuments: [
      { ar: 'كشك تراجان بفيلة ومعبد إسنا ومسرح كوم الدكة وعمود السواري', en: 'Trajan’s Kiosk, Esna Temple, Kom el-Dikka & Pompey’s Pillar' },
      { ar: 'أبراج حصن بابليون الرومانية بمصر القديمة ودير سانت كاترين بسيناء', en: 'Roman Towers of Babylon Fortress (Cairo) & Monastery of St. Catherine' },
    ],
    sources: [
      'Roger S. Bagnall, Egypt in Late Antiquity (Princeton University Press)',
      'Alan K. Bowman, Egypt After the Pharaohs',
    ],
    image: ERA_PHOTO_BUNDLES.roman.cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES.roman.cover,
    gallery: ERA_PHOTO_BUNDLES.roman.gallery,
    accentColor: '#B45309',
    quiz: [
      {
        id: 'ro-q1',
        question: {
          ar: 'ما السمة المميزة للكتابة القبطية التي تطورت في أواخر العصر الروماني بمصر؟',
          en: 'What characterizes the Coptic script that emerged in late Roman Egypt?',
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
        source: { ar: 'روجر باجنال - مصر في العصور المتأخرة', en: 'Roger S. Bagnall, Egypt in Late Antiquity' },
      },
    ],
  },
  {
    id: 'islamic',
    order: 12,
    name: { ar: 'العصر الإسلامي', en: 'Islamic Period' },
    dateRange: { ar: '641 – 1805 م', en: '641 – 1805 CE' },
    startYear: 641,
    endYear: 1805,
    dynasties: { ar: 'الفسطاط والطولونية والفاطمية والأيوبية والمملوكية والعثمانية', en: 'Fustat, Tulunid, Fatimid, Ayyubid, Mamluk & Ottoman Eras' },
    summary: {
      ar: 'الفسطاط وجامع عمرو بن العاص وابن طولون والأزهر وقلعة صلاح الدين وعمارة المماليك في القاهرة التاريخية.',
      en: 'Fustat, Mosque of Ibn Tulun, Fatimid Cairo & Al-Azhar, Citadel of Saladin, and Mamluk masterpieces.',
    },
    overview: {
      ar: 'بدأ العصر الإسلامي بتأسيس مدينة الفسطاط وجامع عمرو بن العاص عام 641م، ثم القطائع وجامع أحمد بن طولون، وصولًا إلى تأسيس القاهرة والجامع الأزهر في العصر الفاطمي (969–970م). وفي العصر الأيوبي أنشأ صلاح الدين قلعة الجبل، وبلغت العمارة الإسلامية الحجرية ذروتها في العصر المملوكي عبر مجمع السلطان حسن وشارع المعز وباب زويلة، لتُصبح القاهرة التاريخية من أغنى مدن التراث الإسلامي في العالم.',
      en: 'Opening with the founding of Fustat and the Mosque of Amr ibn al-As in 641 CE, Islamic Egypt flourished under the Tulunids (Ibn Tulun Mosque), Fatimids (founding Cairo and Al-Azhar in 969–970 CE), and Ayyubids (Citadel of Saladin). The Mamluk Sultanate elevated stone architecture to unmatched heights at Sultan Hassan Mosque and along Al-Muizz Street—forming UNESCO’s Historic Cairo.',
    },
    keyEvents: [
      { ar: 'تأسيس الفسطاط وبناء جامع عمرو بن العاص (641–642 م)', en: 'Founding of Fustat and Mosque of Amr ibn al-As (641–642 CE)' },
      { ar: 'بناء جامع أحمد بن طولون بالقطائع (876–879 م) بمئذنته الملوية', en: 'Construction of Ibn Tulun Mosque (876–879 CE)' },
      { ar: 'تأسيس القاهرة والجامع الأزهر عام 969–970 م وأبواب القاهرة الفاطمية', en: 'Founding of Fatimid Cairo, Al-Azhar (970 CE), and city gates such as Bab Zuweila' },
      { ar: 'تشييد قلعة صلاح الدين (1176 م) ومدرسة وجامع السلطان حسن (1356 م)', en: 'Saladin’s Citadel (1176 CE) and Sultan Hassan Complex (1356 CE)' },
    ],
    famousRulers: [
      { ar: 'أحمد بن طولون والمعز لدين الله الفاطمي', en: 'Ahmad ibn Tulun and Al-Muizz li-Din Allah' },
      { ar: 'صلاح الدين الأيوبي والظاهر بيبرس', en: 'Salah al-Din al-Ayyubi (Saladin) and Baybars' },
      { ar: 'الناصر محمد بن قلاوون والسلطان حسن', en: 'Al-Nasir Muhammad and Sultan Hassan' },
    ],
    achievements: [
      { ar: 'إنشاء الجامع الأزهر وجامعته كأقدم مؤسسة تعليمية متصلة العمل بمصر', en: 'Al-Azhar as a millennium-long center of learning and scholarship' },
      { ar: 'ذروة العمارة الحجرية والمقرنصات والقباب والمشربيات المملوكية', en: 'Architectural mastery of ablaq masonry, muqarnas portals, and carved domes' },
    ],
    monuments: [
      { ar: 'مسجد السلطان حسن وجامع ابن طولون والجامع الأزهر', en: 'Sultan Hassan Complex, Ibn Tulun Mosque, and Al-Azhar' },
      { ar: 'قلعة صلاح الدين وباب زويلة وشارع المعز لدين الله الفاطمي', en: 'Citadel of Saladin, Bab Zuweila, and Al-Muizz Street' },
    ],
    sources: [
      'Doris Behrens-Abouseif, Islamic Architecture in Cairo',
      'UNESCO World Heritage: Historic Cairo',
    ],
    image: ERA_PHOTO_BUNDLES.islamic.cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES.islamic.cover,
    gallery: ERA_PHOTO_BUNDLES.islamic.gallery,
    accentColor: '#10B981',
    quiz: [
      {
        id: 'is-q1',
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
        id: 'is-q2',
        question: {
          ar: 'من الذي أمر بإنشاء قلعة الجبل (قلعة القاهرة) على تلال المقطم؟',
          en: 'Who ordered the construction of the Cairo Citadel on the Muqattam Hills?',
        },
        options: {
          ar: ['صلاح الدين الأيوبي', 'أحمد بن طولون', 'بطليموس الثاني'],
          en: ['Salah al-Din al-Ayyubi (Saladin)', 'Ahmad ibn Tulun', 'Ptolemy II'],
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
  {
    id: 'modern',
    order: 13,
    name: { ar: 'مصر الحديثة', en: 'Modern Egypt' },
    dateRange: { ar: '1805 م – العصر الحاضر', en: '1805 CE – Present' },
    startYear: 1805,
    endYear: 2026,
    dynasties: { ar: 'القرن التاسع عشر والعشرين والحادي والعشرين', en: '19th, 20th & 21st Centuries' },
    summary: {
      ar: 'النهضة التعليمية والمعمارية وقناة السويس والسد العالي ومكتبة الإسكندرية والمتحف المصري الكبير.',
      en: 'Modern state institutions, Suez Canal, Cairo University, Aswan High Dam, Bibliotheca Alexandrina & the Grand Egyptian Museum.',
    },
    overview: {
      ar: 'بدأت ملامح الدولة المصرية الحديثة في مطلع القرن التاسع عشر في عهد محمد علي باشا عبر تحديث التعليم والهندسة والري وإصدار أول مرسوم لحماية الآثار المصرية عام 1835م. وفي القرنين التاسع عشر والعشرين شهدت مصر افتتاح قناة السويس، وتشييد قصر عابدين وجامعة القاهرة (1908م) والسد العالي بأسوان (1970م)، وصولًا إلى إحياء مكتبة الإسكندرية (2002م) وتدشين المتحف القومي للحضارة والمتحف المصري الكبير.',
      en: 'Modern Egypt emerged in the early 19th century with the modernization of administration, irrigation, printing, higher education, and Egypt’s 1835 Antiquities Protection Decree. The 19th and 20th centuries saw the Suez Canal, Abdeen Palace, Cairo University (1908), and the Aswan High Dam (1970), culminating in the new Bibliotheca Alexandrina (2002) and the Grand Egyptian Museum facing the Giza Plateau.',
    },
    keyEvents: [
      { ar: 'إصدار مرسوم حماية الآثار المصرية (1835 م) وإنشاء مسجد محمد علي بالقلعة', en: '1835 Antiquities Protection Decree & construction of Muhammad Ali Mosque at the Citadel' },
      { ar: 'تأسيس الجامعة المصرية (جامعة القاهرة) عام 1908 م ونهضة الأدب والعلوم', en: 'Founding of Cairo University in 1908 CE and Egypt’s literary and scientific renaissance' },
      { ar: 'إنجاز مشروع السد العالي في أسوان (1960–1970 م) وحملة إنقاذ آثار النوبة', en: 'Construction of the Aswan High Dam (1960–1970 CE) and UNESCO Nubian Monument salvage' },
      { ar: 'افتتاح مكتبة الإسكندرية الجديدة (2002 م) والمتحف المصري الكبير', en: 'Inauguration of the Bibliotheca Alexandrina (2002) and the Grand Egyptian Museum' },
    ],
    famousRulers: [
      { ar: 'محمد علي باشا والخديوي إسماعيل', en: 'Muhammad Ali Pasha and Khedive Ismail' },
      { ar: 'الدكتور طه حسين وأحمد لطفي السيد (رواد النهضة الفكرية)', en: 'Dr. Taha Hussein and Ahmad Lutfi al-Sayyid' },
      { ar: 'المعماري حسن فتحي والعالم الدكتور أحمد زويل', en: 'Architect Hassan Fathy and Nobel Laureate Ahmed Zewail' },
    ],
    achievements: [
      { ar: 'مشروعات الهندسة الكبرى: قناة السويس والقناطر والسد العالي', en: 'Major national infrastructure: Suez Canal, Delta Barrages, and Aswan High Dam' },
      { ar: 'تشييد متاحف عالمية لصون التراث: المتحف القومي للحضارة والمتحف المصري الكبير', en: 'World-class heritage institutions: NMEC, Bibliotheca Alexandrina, and Grand Egyptian Museum' },
    ],
    monuments: [
      { ar: 'مسجد محمد علي بالقلعة وقصر عابدين وقصر البارون وجامعة القاهرة', en: 'Muhammad Ali Mosque, Abdeen Palace, Baron Palace & Cairo University' },
      { ar: 'السد العالي ومكتبة الإسكندرية والمتحف المصري الكبير', en: 'Aswan High Dam, Bibliotheca Alexandrina & Grand Egyptian Museum' },
    ],
    sources: [
      'Khaled Fahmy, All the Pasha’s Men (Cambridge University Press)',
      'Egyptian Ministry of Tourism and Antiquities — Grand Egyptian Museum & NMEC',
      'Bibliotheca Alexandrina Official Institutional History',
    ],
    image: ERA_PHOTO_BUNDLES.modern.cover.src,
    coverPhoto: ERA_PHOTO_BUNDLES.modern.cover,
    gallery: ERA_PHOTO_BUNDLES.modern.gallery,
    accentColor: '#14B8A6',
    quiz: [
      {
        id: 'mo-q1',
        question: {
          ar: 'في أي عام صدر أول مرسوم مصري حديث لحماية الآثار ومنع تهريبها إلى الخارج؟',
          en: 'In what year was Egypt’s first modern decree protecting antiquities and banning illicit export issued?',
        },
        options: {
          ar: ['1835 م', '1922 م', '2002 م'],
          en: ['1835 CE', '1922 CE', '2002 CE'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'صدر المرسوم عام 1835م في عهد محمد علي باشا لحماية الآثار المصرية وإنشاء أول نواة لمتحف الآثار.',
          en: 'Issued in 1835 CE under Muhammad Ali Pasha, establishing the legal protection of antiquities and the earliest national collection.',
        },
        source: { ar: 'الأرشيف الوطني المصري وهيئة الآثار', en: 'Egyptian National Archives & Antiquities Service' },
      },
      {
        id: 'mo-q2',
        question: {
          ar: 'ما الصرح الثقافي الذي افتُتح في الإسكندرية عام 2002 م لإحياء تراث مكتبة الإسكندرية القديمة؟',
          en: 'Which landmark cultural institution opened in Alexandria in 2002 to revive the ancient Great Library?',
        },
        options: {
          ar: ['مكتبة الإسكندرية الجديدة', 'معبد دندرة', 'قصر عابدين'],
          en: ['New Bibliotheca Alexandrina', 'Dendera Temple', 'Abdeen Palace'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'افتُتحت مكتبة الإسكندرية الجديدة عام 2002م بالتعاون مع اليونسكو لتكون مركزًا عالميًا للثقافة والمعرفة.',
          en: 'The modern Bibliotheca Alexandrina opened in 2002 in partnership with UNESCO as an international center of scholarship.',
        },
        source: { ar: 'مكتبة الإسكندرية', en: 'Bibliotheca Alexandrina' },
      },
    ],
  },
];
