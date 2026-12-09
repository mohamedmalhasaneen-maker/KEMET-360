import type { BadgeDef, ChronologyItem, QuizQuestion, TombPuzzleStage } from '../types';

export const BADGES: BadgeDef[] = [
  {
    id: 'first-scribe',
    name: { ar: 'كاتب المبتدئين', en: 'Apprentice Scribe' },
    description: { ar: 'جمعت 100 نقطة خبرة XP من التعلم والتحديات.', en: 'Earned 100 XP through study and quests.' },
  },
  {
    id: 'royal-scholar',
    name: { ar: 'باحث البلاط الملكي', en: 'Royal Court Scholar' },
    description: { ar: 'وصلت إلى 500 نقطة XP في أكاديمية مصر 360.', en: 'Reached 500 XP across the Academy and Quests.' },
  },
  {
    id: 'guardian-of-maat',
    name: { ar: 'حارس ماعت للمعرفة', en: 'Guardian of Ma’at' },
    description: { ar: 'حققت 1200 نقطة XP وتقن التاريخ الموثق.', en: 'Achieved 1,200 XP in verified Egyptian history.' },
  },
  {
    id: 'era-explorer',
    name: { ar: 'مستكشف العصور', en: 'Era Explorer' },
    description: { ar: 'اجتزت اختبار عصر تاريخي واحد بنجاح.', en: 'Passed your first Academy Era assessment.' },
  },
  {
    id: 'academy-fellow',
    name: { ar: 'زميل الأكاديمية', en: 'Academy Fellow' },
    description: { ar: 'أتممت بنجاح 5 عصور في أكاديمية الحضارة.', en: 'Completed 5 eras in the Civilization Academy.' },
  },
  {
    id: 'master-egyptologist',
    name: { ar: 'خبير الحضارة المصرية', en: 'Master Egyptologist' },
    description: { ar: 'أتممت جميع العصور العشرة وحصلت على الشهادة الشاملة.', en: 'Completed all 10 historical eras.' },
  },
  {
    id: 'quest-seeker',
    name: { ar: 'مغامر عبر الزمن', en: 'Quest Seeker' },
    description: { ar: 'أنهيت 3 ألعاب معرفية في مغامرات عبر الزمن.', en: 'Completed 3 distinct Egypt Quest challenges.' },
  },
  {
    id: 'time-traveler',
    name: { ar: 'سيد الخط الزمني', en: 'Master of Time' },
    description: { ar: 'أكملت جميع الألعاب الخمس في EGYPT QUEST.', en: 'Conquered all 5 games in Egypt Quest.' },
  },
];

export interface ArtifactIdentifyChallenge {
  id: string;
  image?: string;
  glyphHint: string;
  clue: { ar: string; en: string };
  question: { ar: string; en: string };
  options: { ar: string[]; en: string[] };
  correctIndex: number;
  explanation: { ar: string; en: string };
}

export const IDENTIFY_ARTIFACT_CHALLENGES: ArtifactIdentifyChallenge[] = [
  {
    id: 'id-tut-mask',
    image: '/src/assets/images/museum_tut_mask_1796815644812.jpg',
    glyphHint: '𓇋𓏠𓈖𓏏𓅱𓏏𓋹',
    clue: {
      ar: 'مصنوعة من الذهب المطعم باللازورد والعقيق، عُثر عليها داخل مقبرة KV62 بوادي الملوك.',
      en: 'Crafted from gold inlaid with lapis lazuli and carnelian; found in Tomb KV62.',
    },
    question: {
      ar: 'ما اسم هذه القطعة الأثرية وإلى أي عصر تنتمي؟',
      en: 'Identify this artifact and its historical era:',
    },
    options: {
      ar: [
        'القناع الذهبي لتوت عنخ آمون — الدولة الحديثة (الأسرة 18)',
        'قناع بسوسنس الأول الفضي — عصر الانتقال الثالث',
        'تمثال خفرع — الدولة القديمة',
      ],
      en: [
        'Golden Mask of Tutankhamun — New Kingdom (18th Dynasty)',
        'Silver Mask of Psusennes I — Third Intermediate Period',
        'Statue of Khafre — Old Kingdom',
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: 'اكتشف القناع هوارد كارتر عام 1922م في مقبرة توت عنخ آمون بالأسرة الثامنة عشرة.',
      en: 'Uncovered in 1922 by Howard Carter inside Tutankhamun’s 18th-Dynasty tomb.',
    },
  },
  {
    id: 'id-rosetta',
    image: '/src/assets/images/rosetta_hieroglyphs_1796815645929.jpg',
    glyphHint: '𓇳𓋹𓆓𓏏',
    clue: {
      ar: 'لوحة من الجرانوديوريت الداكن تحوي نصًا واحدًا بثلاثة خطوط من عام 196 ق.م.',
      en: 'Dark granodiorite stele inscribed with one decree in three scripts from 196 BCE.',
    },
    question: {
      ar: 'حدّد اسم هذا الأثر ودوره التاريخي:',
      en: 'Identify this monument and its historical role:',
    },
    options: {
      ar: [
        'حجر رشيد (مرسوم منف) — العصر البطلمي، مفتاح فك الهيروغليفية',
        'صلاية نعرمر — عصر الأسرات المبكرة',
        'لوحة حمورابي — بلاد الرافدين',
      ],
      en: [
        'The Rosetta Stone (Memphis Decree) — Ptolemaic Period, key to decipherment',
        'Narmer Palette — Early Dynastic Period',
        'Stele of Hammurabi — Mesopotamia',
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: 'صدر مرسوم رشيد في عهد بطليموس الخامس عام 196 ق.م ومكّن شامبليون من قراءة الهيروغليفية عام 1822م.',
      en: 'Issued under Ptolemy V in 196 BCE, it enabled Champollion’s 1822 decipherment.',
    },
  },
  {
    id: 'id-abu-simbel',
    image: '/src/assets/images/abu_simbel_facade_1796815645433.jpg',
    glyphHint: '𓇳𓄊𓌷𓂝𓏏',
    clue: {
      ar: 'أربعة تماثيل ضخمة منحوتة في الصخر بالنوبة تتعامد الشمس على قدس أقداسها مرتين كل عام.',
      en: 'Four colossal rock-cut statues in Nubia where sunlight enters the inner sanctum twice yearly.',
    },
    question: {
      ar: 'إلى أي ملك وعصر ينتمي هذا الصرح؟',
      en: 'Which ruler and period does this monument belong to?',
    },
    options: {
      ar: [
        'رمسيس الثاني — الدولة الحديثة (الأسرة 19)',
        'سنفرو — الدولة القديمة (الأسرة 4)',
        'نختنبو الأول — العصر المتأخر (الأسرة 30)',
      ],
      en: [
        'Ramesses II — New Kingdom (19th Dynasty)',
        'Sneferu — Old Kingdom (4th Dynasty)',
        'Nectanebo I — Late Period (30th Dynasty)',
      ],
    },
    correctIndex: 0,
    explanation: {
      ar: 'شُيد معبد أبو سمبل في عهد رمسيس الثاني وأُنقذ في حملة اليونسكو الدولية في الستينيات.',
      en: 'Built under Ramesses II and relocated during the 1960s UNESCO Nubia Campaign.',
    },
  },
];

export const CHRONOLOGY_PUZZLE_SETS: ChronologyItem[][] = [
  [
    { id: 'ch-1', title: { ar: 'توحيد القطرين في عهد الملك نعرمر', en: 'Unification of Egypt under King Narmer' }, yearLabel: { ar: 'حوالي 3100 ق.م', en: 'c. 3100 BCE' }, sortYear: -3100 },
    { id: 'ch-2', title: { ar: 'بناء هرم زوسر المدرج بسقارة', en: 'Construction of Djoser’s Step Pyramid' }, yearLabel: { ar: 'حوالي 2660 ق.م', en: 'c. 2660 BCE' }, sortYear: -2660 },
    { id: 'ch-3', title: { ar: 'معركة قادش ومعاهدة السلام في عهد رمسيس الثاني', en: 'Battle of Kadesh & Peace Treaty under Ramesses II' }, yearLabel: { ar: 'حوالي 1274–1259 ق.م', en: 'c. 1274–1259 BCE' }, sortYear: -1274 },
    { id: 'ch-4', title: { ar: 'نقش حجر رشيد في العصر البطلمي', en: 'Carving of the Rosetta Stone' }, yearLabel: { ar: '196 ق.م', en: '196 BCE' }, sortYear: -196 },
    { id: 'ch-5', title: { ar: 'بناء قلعة صلاح الدين الأيوبي بالقاهرة', en: 'Construction of Saladin’s Cairo Citadel' }, yearLabel: { ar: '1176 م', en: '1176 CE' }, sortYear: 1176 },
  ],
];

export const TOMB_MYSTERY_STAGES: TombPuzzleStage[] = [
  {
    id: 'tm-1',
    chamberTitle: { ar: 'الغرفة الأولى: بوابة الخرطوش الملكي', en: 'Chamber I: Gate of the Royal Cartouche' },
    narrative: {
      ar: 'تقف أمام مدخل مقبرة منحوتة في وادي الملوك، وعليك تحديد رمز الحماية الذي يحيط باسم الملك ليسمح للكتّاب بقراءة الاسم الملكي بأمان.',
      en: 'You stand before a rock-cut tomb entrance in the Valley of the Kings. Identify the sacred oval ring surrounding the royal name.',
    },
    glyphClue: '𓍷  (شنو / Shenu)',
    question: {
      ar: 'ما الاسم الذي يطلقه علماء المصريات على الإطار البيضاوي الذي يحيط باسم الملك؟',
      en: 'What do Egyptologists call the oval ring enclosing a royal pharaonic name?',
    },
    options: {
      ar: ['الخرطوش (Cartouche)', 'الأوشبتي', 'السرخ المستطيل فقط'],
      en: ['Cartouche (Shenu)', 'Shabti', 'Obelisk'],
    },
    correctIndex: 0,
    factReveal: {
      ar: 'الخرطوش (شنو) رمز للحماية الأبدية واستمرارية حكم الشمس لكل ما يحيط به الكون.',
      en: 'The cartouche (shenu) symbolizes eternal protection encircling everything the sun illuminates.',
    },
  },
  {
    id: 'tm-2',
    chamberTitle: { ar: 'الغرفة الثانية: قاعة الأواني الأربعة', en: 'Chamber II: Hall of the Four Vessels' },
    narrative: {
      ar: 'في قلب حجرة الدفن، تجد صندوقًا من المرمر يحتوي على أربع أوانٍ تُحفظ فيها الأحشاء. لمن تُنسب رعاية هذه الأواني في المعتقد المصري؟',
      en: 'Inside the burial chamber rests an alabaster chest holding four jars for preserved organs. Which guardians protect them?',
    },
    glyphClue: '𓅃 𓇋𓏠𓋴𓏏𓇋',
    question: {
      ar: 'من هم الحماة الأربعة للأواني الكانوبية؟',
      en: 'Who are the four guardians of the canopic jars?',
    },
    options: {
      ar: ['أبناء حورس الأربعة', 'البطالمة الأربعة', 'ملوك الأسرة الرابعة'],
      en: ['The Four Sons of Horus', 'The Four Ptolemies', 'The Four Kings of Dynasty 4'],
    },
    correctIndex: 0,
    factReveal: {
      ar: 'أبناء حورس الأربعة هم: إمستي (رأس إنسان)، حابي (قرد البابون)، دواموتف (ابن آوى)، وقبحسنوف (الصقر).',
      en: 'The Four Sons of Horus are Imsety (human), Hapi (baboon), Duamutef (jackal), and Qebehsenuef (falcon).',
    },
  },
  {
    id: 'tm-3',
    chamberTitle: { ar: 'الغرفة الثالثة: ميزان القلب والريشة', en: 'Chamber III: Hall of Two Truths' },
    narrative: {
      ar: 'على الجدار الأخير تبرز جدارية محاكمة المتوفى من كتاب الموتى. يوضع القلب في كفة، فما الذي يُوضع في الكفة المقابلة؟',
      en: 'On the final wall appears the Judgment Scene from the Book of the Dead. The heart is weighed against which symbol?',
    },
    glyphClue: '𓆄 (ماعت / Ma’at)',
    question: {
      ar: 'ما الذي يوضع في الكفة المقابلة لقلب المتوفى في جدارية الفصل 125 من كتاب الموتى؟',
      en: 'What sits on the opposite pan of the scales against the heart in Book of the Dead Spell 125?',
    },
    options: {
      ar: ['ريشة ماعت (رمز الحق والعدل)', 'سيف ذهبي', 'مفتاح من الحديد'],
      en: ['The Feather of Ma’at (Truth & Cosmic Balance)', 'A golden sword', 'An iron key'],
    },
    correctIndex: 0,
    factReveal: {
      ar: 'تعبر ريشة ماعت عن الحق والعدل والتوازن الكوني؛ إذا تعادل القلب مع الريشة نال المتوفى السلام الأبدي.',
      en: 'Ma’at’s ostrich feather represents truth, justice, and cosmic order.',
    },
  },
];

export const PHARAOHS_CHALLENGE_LEVELS: Array<{
  level: number;
  title: { ar: string; en: string };
  questions: QuizQuestion[];
}> = [
  {
    level: 1,
    title: { ar: 'المستوى الأول: فجر الأسرات والدولة القديمة', en: 'Level 1: Dawn of Dynasties & Old Kingdom' },
    questions: [
      {
        id: 'pc-1',
        question: {
          ar: 'أي ملك ينسب إليه توحيد مصر في صلاية حجرية شهيرة محفوظة بالمتحف المصري؟',
          en: 'Which king’s unification of Egypt is depicted on a famous carved siltstone palette?',
        },
        options: { ar: ['نعرمر', 'أخناتون', 'تحتمس الأول'], en: ['Narmer', 'Akhenaten', 'Thutmose I'] },
        correctIndex: 0,
        explanation: {
          ar: 'صلاية نعرمر توثق ارتداء الملك لتاجي مصر العليا والسفلى في بداية الأسرة الأولى.',
          en: 'The Narmer Palette shows the king wearing the crowns of both Upper and Lower Egypt.',
        },
        source: { ar: 'المتحف المصري بالتحرير', en: 'Egyptian Museum Cairo' },
      },
      {
        id: 'pc-2',
        question: {
          ar: 'بأي مادة صلبة نُحت تمثال الملك خفرع الجالس المحفوظ بالمتحف المصري؟',
          en: 'From which rare dark stone was the seated statue of King Khafre carved?',
        },
        options: { ar: ['أنورثوسيت جنيس (الديوريت)', 'خشب الأرز', 'الفضة الخالصة'], en: ['Anorthosite gneiss (diorite)', 'Cedar wood', 'Pure silver'] },
        correctIndex: 0,
        explanation: {
          ar: 'نُحت تمثال خفرع من حجر الديوريت الصلب القادم من محاجر توشكى بالنوبة.',
          en: 'Khafre’s statue was carved from lustrous anorthosite gneiss quarried near Toshka in Nubia.',
        },
        source: { ar: 'مارك لينر - الأهرامات الكاملة', en: 'Mark Lehner, The Complete Pyramids' },
      },
    ],
  },
  {
    level: 2,
    title: { ar: 'المستوى الثاني: الدولة الوسطى والإمبراطورية الحديثة', en: 'Level 2: Middle & New Kingdoms' },
    questions: [
      {
        id: 'pc-3',
        question: {
          ar: 'من القائد المصري الذي طرد الهكسوس وأسس الأسرة الثامنة عشرة؟',
          en: 'Which ruler expelled the Hyksos and founded the 18th Dynasty?',
        },
        options: { ar: ['أحمس الأول', 'سنوسرت الأول', 'بيبي الأول'], en: ['Ahmose I', 'Senusret I', 'Pepi I'] },
        correctIndex: 0,
        explanation: {
          ar: 'أكمل أحمس الأول كفاح والده سقنن رع وأخيه كامس وحاصر أواريس ليبدأ عصر الدولة الحديثة.',
          en: 'Ahmose I captured Avaris, completing the war of liberation begun by Seqenenre Tao and Kamose.',
        },
        source: { ar: 'أكسفورد لتاريخ مصر القديمة', en: 'Oxford History of Ancient Egypt' },
      },
      {
        id: 'pc-4',
        question: {
          ar: 'إلى أي منطقة أرسلت الملكة حتشبسوت بعثتها التجارية البحرية الشهيرة؟',
          en: 'To which region did Queen Hatshepsut dispatch her famous maritime expedition?',
        },
        options: { ar: ['بلاد بونت', 'أثينا', 'أوكرانيا'], en: ['Land of Punt', 'Athens', 'Carthage'] },
        correctIndex: 0,
        explanation: {
          ar: 'وثّقت جدران معبد الدير البحري رحلة البعثة إلى بلاد بونت لجلب أشجار المر والبخور.',
          en: 'The reliefs of Deir el-Bahari vividly record the voyage to Punt for frankincense trees and myrrh.',
        },
        source: { ar: 'معبد الدير البحري بالأقصر', en: 'Deir el-Bahari Temple Inscriptions' },
      },
    ],
  },
];
