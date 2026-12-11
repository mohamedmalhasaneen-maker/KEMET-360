import type { BilingualText } from '../types';

export type HieroglyphCategory =
  | 'uniliteral'
  | 'biliteral'
  | 'triliteral'
  | 'determinative'
  | 'numeral-royal';

export type QuizQuestionKind =
  | 'meaning'
  | 'phonetic'
  | 'sign-type'
  | 'complete-word'
  | 'inscription-analysis';

export interface HieroglyphSign {
  id: string;
  gardinerCode: string;
  glyph: string;
  name: BilingualText;
  depiction: BilingualText;
  transliteration: string;
  arabicApprox: string;
  phoneticEn: string;
  category: HieroglyphCategory;
  functionNote: BilingualText;
  exampleWord: {
    glyphs: string;
    transliteration: string;
    meaning: BilingualText;
  };
  artifactPhoto: string;
  artifactCaption: BilingualText;
  source: string;
}

export interface HieroglyphQuestion {
  id: string;
  kind: QuizQuestionKind;
  glyphDisplay?: string;
  gardinerRef?: string;
  question: BilingualText;
  options: {
    ar: string[];
    en: string[];
  };
  correctIndex: number;
  explanation: BilingualText;
  source: string;
}

export interface LessonExampleBlock {
  glyphs: string;
  gardinerCodes: string[];
  transliteration: string;
  literalMeaning: BilingualText;
  contextualMeaning: BilingualText;
  note: BilingualText;
}

export interface HieroglyphLesson {
  id: string;
  levelId: string;
  order: number;
  title: BilingualText;
  durationMinutes: number;
  summary: BilingualText;
  keyPoints: BilingualText[];
  signIds: string[];
  examples: LessonExampleBlock[];
  directionNote?: BilingualText;
  artifactPhoto: string;
  artifactCaption: BilingualText;
  sources: string[];
  quiz: HieroglyphQuestion[];
}

export interface HieroglyphLevel {
  id: string;
  order: number;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  badgeId: string;
  badgeName: BilingualText;
  coverPhoto: string;
  lessons: HieroglyphLesson[];
  finalExam: HieroglyphQuestion[];
}

export interface RealInscriptionSample {
  id: string;
  title: BilingualText;
  monument: BilingualText;
  era: BilingualText;
  languageStage: BilingualText;
  photo: string;
  glyphs: string;
  gardinerSequence: string[];
  transliteration: string;
  literalTranslation: BilingualText;
  contextualMeaning: BilingualText;
  scholarlyNote: BilingualText;
  source: string;
}

export interface WritingLabPreset {
  id: string;
  label: BilingualText;
  signIds: string[];
  isCartouche: boolean;
  transliteration: string;
  literal: BilingualText;
  contextual: BilingualText;
  note: BilingualText;
}

export const HIEROGLYPH_CATEGORY_LABELS: Record<HieroglyphCategory, BilingualText> = {
  uniliteral: { ar: 'أحادي الصوت (Uniliteral)', en: 'Uniliteral (1-Consonant)' },
  biliteral: { ar: 'ثنائي الصوت (Biliteral)', en: 'Biliteral (2-Consonant)' },
  triliteral: { ar: 'ثلاثي الصوت (Triliteral)', en: 'Triliteral (3-Consonant)' },
  determinative: { ar: 'مُخصِّص دلالي (Determinative)', en: 'Determinative / Semantic' },
  'numeral-royal': { ar: 'أرقام ورموز ملكية', en: 'Numerals & Royal Titles' },
};

export const QUESTION_KIND_LABELS: Record<QuizQuestionKind, BilingualText> = {
  meaning: { ar: 'معنى العلامة', en: 'Sign Meaning' },
  phonetic: { ar: 'القيمة الصوتية', en: 'Phonetic Value' },
  'sign-type': { ar: 'تصنيف العلامة', en: 'Sign Classification' },
  'complete-word': { ar: 'إكمال الكلمة', en: 'Complete the Word' },
  'inscription-analysis': { ar: 'تحليل نقش حقيقي', en: 'Inscription Analysis' },
};

export const HIEROGLYPH_SIGNS: HieroglyphSign[] = [
  {
    id: 'g1',
    gardinerCode: 'G1',
    glyph: '𓄿',
    name: { ar: 'العُقاب المصري (الرخمة)', en: 'Egyptian Vulture' },
    depiction: { ar: 'طائر الرخمة المصرية واقفًا جانبًا', en: 'Egyptian vulture in profile' },
    transliteration: 'ꜣ',
    arabicApprox: 'همزة / ألف ممدودة (أ / ا)',
    phoneticEn: 'Glottal stop / aleph (conventional "a")',
    category: 'uniliteral',
    functionNote: {
      ar: 'أول علامة في قائمة غاردنر للأبجدية الصوتية الأحادية، تمثل صوتًا ساكنًا يُنطق اصطلاحًا كـ «آ».',
      en: 'First uniliteral in Gardiner’s sign list; a weak consonant conventionally pronounced like "a" in father.',
    },
    exampleWord: {
      glyphs: '𓄿𓐍𓏏𓈌',
      transliteration: 'ꜣḫt',
      meaning: { ar: 'أُفق (الأخت)', en: 'Horizon' },
    },
    artifactPhoto: '/era-photos/old-kingdom/07-pyramid-of-unas.jpg',
    artifactCaption: {
      ar: 'نصوص الأهرام في هرم أوناس بسقارة (حيث تظهر علامات الطيور بوضوح)',
      en: 'Pyramid Texts in the Pyramid of Unas at Saqqara showing bird signs in vertical columns',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar (3rd ed., 1957), Sign List G1',
  },
  {
    id: 'm17',
    gardinerCode: 'M17',
    glyph: '𓇋',
    name: { ar: 'قصبة البوص المزهرة', en: 'Flowering Reed' },
    depiction: { ar: 'نبتة قصب مزهرة متجهة نحو بداية السطر', en: 'Single flowering reed stem' },
    transliteration: 'j (i)',
    arabicApprox: 'ياء خفيفة / ألف مكسورة (إي / ي)',
    phoneticEn: 'Palatal glide / yod ("i" or "y")',
    category: 'uniliteral',
    functionNote: {
      ar: 'علامة أحادية الصوت أساسية، وترد كثيرًا في بداية الكلمات مثل اسم الإله آمون (jmn) وفي ضمير المتكلم المفرد (𓇋𓀀).',
      en: 'Core uniliteral sign opening words like Amun (jmn) and the 1st-person suffix pronoun (-j).',
    },
    exampleWord: {
      glyphs: '𓇋𓏠𓈖',
      transliteration: 'jmn',
      meaning: { ar: 'آمون (الخفي)', en: 'Amun (The Hidden One)' },
    },
    artifactPhoto: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    artifactCaption: {
      ar: 'أعمدة صالة الأساطين بالكرنك حيث يتكرر اسم آمون بالنقش الغائر',
      en: 'Great Hypostyle Hall at Karnak featuring repeated inscriptions of Amun',
    },
    source: 'James P. Allen, Middle Egyptian (3rd ed., 2014), Lesson 2 & Sign List M17',
  },
  {
    id: 'd36',
    gardinerCode: 'D36',
    glyph: '𓂝',
    name: { ar: 'الساعد والكف المبسوطة', en: 'Forearm' },
    depiction: { ar: 'ذراع من المرفق حتى الكف المفتوحة', en: 'Human forearm and open palm' },
    transliteration: 'ꜥ',
    arabicApprox: 'عين (ع)',
    phoneticEn: 'Voiced pharyngeal fricative (Arabic ع)',
    category: 'uniliteral',
    functionNote: {
      ar: 'تمثل حرف العين في العربية بدقة صوتية، وتظهر في كلمات مركزية مثل «عنخ» (الحياة) و«رع» و«فرعون» (بر-عا).',
      en: 'Corresponds closely to Arabic ‘ayn (ع); appears in core terms like ꜥnḫ (life), rꜥ (Ra), and pr-ꜥꜣ (Pharaoh).',
    },
    exampleWord: {
      glyphs: '𓋹𓈖𓐍',
      transliteration: 'ꜥnḫ',
      meaning: { ar: 'حياة / يحيا', en: 'Life / To live' },
    },
    artifactPhoto: '/era-photos/middle-kingdom/02-white-chapel-karnak.jpg',
    artifactCaption: {
      ar: 'المقصورة البيضاء لسنوسرت الأول بالكرنك بنقوشها الدقيقة الواضحة',
      en: 'White Chapel of Senusret I at Karnak showing crisp Middle Egyptian carved reliefs',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List D36; Thesaurus Linguae Aegyptiae',
  },
  {
    id: 'g43',
    gardinerCode: 'G43',
    glyph: '𓅱',
    name: { ar: 'فرخ السمان', en: 'Quail Chick' },
    depiction: { ar: 'كتكوت سمان صغير', en: 'Small quail chick standing in profile' },
    transliteration: 'w',
    arabicApprox: 'واو (و)',
    phoneticEn: 'Labial-velar glide ("w" or "u")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل صوت الواو، ويُستخدم أيضًا في نهايات الجمع المذكر وفي كثير من الأسماء الملكية مثل خوفو (ḫwfw).',
      en: 'Represents the consonant "w"; frequently used in masculine plural endings and royal names like Khufu (ḫwfw).',
    },
    exampleWord: {
      glyphs: '𓐍𓅱𓆑𓅱',
      transliteration: 'ḫwfw',
      meaning: { ar: 'الملك خوفو', en: 'King Khufu' },
    },
    artifactPhoto: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
    artifactCaption: {
      ar: 'هضبة الجيزة ومجمع هرم الملك خوفو (عصر الدولة القديمة)',
      en: 'Giza Plateau and the Great Pyramid complex of King Khufu',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List G43',
  },
  {
    id: 'd58',
    gardinerCode: 'D58',
    glyph: '𓃀',
    name: { ar: 'الساق والقدم', en: 'Lower Leg and Foot' },
    depiction: { ar: 'الجزء السفلي من الساق والقدم البشرية', en: 'Human lower leg and foot' },
    transliteration: 'b',
    arabicApprox: 'باء (ب)',
    phoneticEn: 'Voiced bilabial stop ("b")',
    category: 'uniliteral',
    functionNote: {
      ar: 'علامة أحادية الصوت لحرف الباء، وتظهر في كلمات مثل «نب» (سيد/كل) و«بنو» و«با».',
      en: 'Standard uniliteral for "b", appearing in words like nb (lord/all) and bꜣ (soul).',
    },
    exampleWord: {
      glyphs: '𓈖𓃀',
      transliteration: 'nb',
      meaning: { ar: 'سيد / مالك / كل', en: 'Lord / Every' },
    },
    artifactPhoto: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
    artifactCaption: {
      ar: 'حجر رشيد بالمتحف البريطاني (المرسوم المنقوش بالهيروغليفية والديموطيقية واليونانية)',
      en: 'The Rosetta Stone displaying monumental hieroglyphs alongside Demotic and Ancient Greek',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List D58',
  },
  {
    id: 'q3',
    gardinerCode: 'Q3',
    glyph: '𓊪',
    name: { ar: 'المقعد المربع (الكرسي)', en: 'Stool / Seat' },
    depiction: { ar: 'مقعد خشبي مربع بسيط من الجانب', en: 'Square reed or wooden stool' },
    transliteration: 'p',
    arabicApprox: 'باء ثقيلة (P)',
    phoneticEn: 'Voiceless bilabial stop ("p")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يُمثل صوت P، ويظهر في الكلمات الأساسية مثل «بت» (سماء) و«بتاح» و«حتب» كمتمم صوتي نهائي.',
      en: 'Represents the "p" consonant, notably as phonetic complement at the end of ḥtp (peace/offering).',
    },
    exampleWord: {
      glyphs: '𓊪𓏏𓇯',
      transliteration: 'pt',
      meaning: { ar: 'السماء', en: 'Sky / Heaven' },
    },
    artifactPhoto: '/era-photos/old-kingdom/07-pyramid-of-unas.jpg',
    artifactCaption: {
      ar: 'سقف حجرة الدفن المزين بالنجوم ونقوش السماء في هرم أوناس',
      en: 'Star-studded ceiling and Pyramid Texts inside the Pyramid of Unas at Saqqara',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List Q3',
  },
  {
    id: 'i9',
    gardinerCode: 'I9',
    glyph: '𓆑',
    name: { ar: 'الأفعى المقرنة', en: 'Horned Viper' },
    depiction: { ar: 'أفعى الطريشة الصحراوية ذات القرنين', en: 'Desert horned viper' },
    transliteration: 'f',
    arabicApprox: 'فاء (ف)',
    phoneticEn: 'Voiceless labiodental fricative ("f")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل صوت الفاء، ويُستعمل كثيرًا كضمير متصل للمفرد المذكر الغائب بمعنى «ـه / هو» (مثل: رن-ف = اسمه).',
      en: 'Represents "f", and serves as the most common 3rd-person masculine singular suffix pronoun ("his/he").',
    },
    exampleWord: {
      glyphs: '𓂋𓈖𓆑',
      transliteration: 'rn.f',
      meaning: { ar: 'اسمه (اسمه هو)', en: 'His name' },
    },
    artifactPhoto: '/era-photos/new-kingdom/06-valley-of-the-kings.jpg',
    artifactCaption: {
      ar: 'نقوش المقابر الملكية في وادي الملوك بالأقصر',
      en: 'Royal funerary inscriptions in the Valley of the Kings, Luxor',
    },
    source: 'James P. Allen, Middle Egyptian, Lesson 5 & Sign List I9',
  },
  {
    id: 'g17',
    gardinerCode: 'G17',
    glyph: '𓅓',
    name: { ar: 'البومة', en: 'Owl' },
    depiction: { ar: 'بومة تقف ورأسها متجه للأمام نحو القارئ', en: 'Barn owl facing forward' },
    transliteration: 'm',
    arabicApprox: 'ميم (م)',
    phoneticEn: 'Bilabial nasal ("m")',
    category: 'uniliteral',
    functionNote: {
      ar: 'أشهر علامة لحرف الميم، كما يعمل بمفرده حرفَ جر رئيسيًّا بمعنى «في / بصفته / من» (m).',
      en: 'Standard sign for "m"; alone it functions as the essential preposition m ("in, as, with").',
    },
    exampleWord: {
      glyphs: '𓅓𓊵𓏏𓊪',
      transliteration: 'm ḥtp',
      meaning: { ar: 'بسلام / في سلام', en: 'In peace' },
    },
    artifactPhoto: '/museum-photos/papyrus-cairo.jpg',
    artifactCaption: {
      ar: 'بردية جنائزية محفوظة بالمتحف المصري تظهر فيها البومة والخط الهيروغليفي المختصر',
      en: 'Funerary papyrus showing owl signs in traditional religious columns',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List G17',
  },
  {
    id: 'n35',
    gardinerCode: 'N35',
    glyph: '𓈖',
    name: { ar: 'موجة الماء', en: 'Water Ripple' },
    depiction: { ar: 'خط متعرج يمثل سطح ماء النيل المتموج', en: 'Zigzag ripple of Nile water' },
    transliteration: 'n',
    arabicApprox: 'نون (ن)',
    phoneticEn: 'Alveolar nasal ("n")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل حرف النون، ويعمل بمفرده حرف جر بمعنى «لـ / إلى» (n) أو أداة إضافة/نسبة.',
      en: 'Represents "n"; alone it acts as the dative preposition "to / for" and genitival adjective "of".',
    },
    exampleWord: {
      glyphs: '𓂋𓈖',
      transliteration: 'rn',
      meaning: { ar: 'اسم', en: 'Name' },
    },
    artifactPhoto: '/era-photos/first-intermediate/04-stela-ituerneheh.jpg',
    artifactCaption: {
      ar: 'لوحة جنائزية من عصر الانتقال الأول تبرز فيها أسماء المتوفين وصيغة التقديم',
      en: 'First Intermediate Period funerary stela preserving names and offering texts',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List N35',
  },
  {
    id: 'd21',
    gardinerCode: 'D21',
    glyph: '𓂋',
    name: { ar: 'الفم', en: 'Human Mouth' },
    depiction: { ar: 'شكل الفم البشري من الأمام', en: 'Front view of a human mouth' },
    transliteration: 'r',
    arabicApprox: 'راء (ر)',
    phoneticEn: 'Alveolar tap/trill ("r")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل حرف الراء، ويعمل أيضًا حرف جر بمعنى «نحو / إلى / أكثر من»، وإذا صاحبه خطّ أفقي أو رأسي (𓂋𓏺) دلّ على كلمة «فم / نُطق» (rꜣ).',
      en: 'Represents "r", functions as preposition "toward/concerning", and with stroke Z1 means "mouth/utterance" (rꜣ).',
    },
    exampleWord: {
      glyphs: '𓂋𓏺',
      transliteration: 'rꜣ',
      meaning: { ar: 'فم / تعويذة / باب', en: 'Mouth / Utterance / Chapter' },
    },
    artifactPhoto: '/era-photos/ptolemaic/01-edfu-temple-horus.jpg',
    artifactCaption: {
      ar: 'نقوش معبد حورس في إدفو الغنية بالصيغ الطقسية والنطق المقدس',
      en: 'Temple of Horus at Edfu featuring dense ritual inscriptions',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List D21',
  },
  {
    id: 'o4',
    gardinerCode: 'O4',
    glyph: '𓉔',
    name: { ar: 'فناء المأوى (ساحة القصب)', en: 'Reed Shelter in Fields' },
    depiction: { ar: 'مخطط مأوى بسيط مفتوح من القصب', en: 'Plan of a rectangular reed shelter' },
    transliteration: 'h',
    arabicApprox: 'هاء خفيفة (هـ)',
    phoneticEn: 'Voiceless glottal fricative ("h" as in house)',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل الهاء الخفيفة (المهموسة كالهاء العربية)، وتختلف عن الحاء (𓎛) والخاء (𓐍).',
      en: 'Soft "h" sound; distinct in Ancient Egyptian from emphatic ḥ (𓎛) and velar ḫ (𓐍).',
    },
    exampleWord: {
      glyphs: '𓉔𓂋𓅱𓇳',
      transliteration: 'hrw',
      meaning: { ar: 'يوم / نهار', en: 'Day / Daytime' },
    },
    artifactPhoto: '/era-photos/early-dynastic/05-king-den-ivory-label.jpg',
    artifactCaption: {
      ar: 'بطاقة عاجية للملك دن (الأسرة الأولى) توثق البدايات المبكرة لتدوين الأيام والأحداث',
      en: 'Ivory year label of King Den (1st Dynasty) documenting early Egyptian writing',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List O4',
  },
  {
    id: 'v28',
    gardinerCode: 'V28',
    glyph: '𓎛',
    name: { ar: 'فتيل الكتان المجدول', en: 'Twisted Flax Wick' },
    depiction: { ar: 'فتيلة مصباح مجدولة من ألياف الكتان', en: 'Twisted wick of flax fibers' },
    transliteration: 'ḥ',
    arabicApprox: 'حاء (ح)',
    phoneticEn: 'Voiceless pharyngeal fricative (Arabic ح)',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل صوت الحاء الحلقية الواضح في العربية، ويرد في كلمات مثل «حور» و«حوت» (معبد/بيت) و«حح» (أبدية).',
      en: 'Represents pharyngeal "ḥ" (Arabic ح); occurs in words like ḥwt (estate/temple) and ḥḥ (eternity).',
    },
    exampleWord: {
      glyphs: '𓎛𓇳𓎛',
      transliteration: 'ḥḥ',
      meaning: { ar: 'مليون / أبدية الزمن', en: 'Million / Eternity' },
    },
    artifactPhoto: '/era-photos/new-kingdom/02-hatshepsut-temple.jpg',
    artifactCaption: {
      ar: 'معبد حتشبسوت بالدير البحري المكرس لملايين السنين',
      en: 'Mortuary Temple of Hatshepsut at Deir el-Bahari ("House of Millions of Years")',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List V28',
  },
  {
    id: 'aa1',
    gardinerCode: 'Aa1',
    glyph: '𓐍',
    name: { ar: 'الغربال / القرص المخطط', en: 'Placenta / Sieve Disk' },
    depiction: { ar: 'دائرة بخطوط متوازية (يُفسَّر كغربال أو مشيمة)', en: 'Cross-hatched circular sign' },
    transliteration: 'ḫ',
    arabicApprox: 'خاء (خ)',
    phoneticEn: 'Voiceless velar fricative (Arabic خ, "kh")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل حرف الخاء، وهو الأول في اسم الملك خوفو (ḫwfw) وفي كلمة «عنخ» (حياة).',
      en: 'Represents the "kh" sound; starts the royal name Khufu (ḫwfw) and ends ꜥnḫ (life).',
    },
    exampleWord: {
      glyphs: '𓐍𓅓𓈖𓅱',
      transliteration: 'ḫmnw',
      meaning: { ar: 'خمنو (الأشمونين / الثامون)', en: 'Khemenu (Hermopolis)' },
    },
    artifactPhoto: '/era-photos/old-kingdom/05-khafre-enthroned.jpg',
    artifactCaption: {
      ar: 'تمثال الملك خفرع بالديوريت الأخضر حيث يظهر اسم خفرع منقوشًا على القاعدة',
      en: 'Enthroned diorite statue of King Khafre with his royal name inscribed on the base',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List Aa1',
  },
  {
    id: 's29',
    gardinerCode: 'S29',
    glyph: '𓋴',
    name: { ar: 'قطعة القماش المطوية', en: 'Folded Cloth' },
    depiction: { ar: 'شريط قماش مطوي عموديًا', en: 'Folded linen cloth' },
    transliteration: 's',
    arabicApprox: 'سين (س)',
    phoneticEn: 'Voiceless alveolar fricative ("s")',
    category: 'uniliteral',
    functionNote: {
      ar: 'أشهر علامة لصوت السين في المصرية الوسطى، وتدخل في تمني الدعاء الملكي الشهير «عنخ وجا سنب» (حياة، سلامة، صحة).',
      en: 'Primary sign for "s" in Middle Egyptian; opens snb ("health") in the royal wish "life, prosperity, health".',
    },
    exampleWord: {
      glyphs: '𓋴𓈖𓃀',
      transliteration: 'snb',
      meaning: { ar: 'صحة / عافية', en: 'Health / Well-being' },
    },
    artifactPhoto: '/era-photos/second-intermediate/01-kamose-victory-stele.jpg',
    artifactCaption: {
      ar: 'لوحة انتصار الملك كامس بالأقصر التي تسجل نصوص التحرير العسكرية',
      en: 'Victory Stele of King Kamose recording royal war accounts in Middle Egyptian',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List S29',
  },
  {
    id: 'n37',
    gardinerCode: 'N37',
    glyph: '𓈙',
    name: { ar: 'حوض الماء (البركة)', en: 'Garden Pool' },
    depiction: { ar: 'مستطيل يمثل حوض حديقة أو بركة ماء', en: 'Rectangular garden pool' },
    transliteration: 'š',
    arabicApprox: 'شين (ش)',
    phoneticEn: 'Voiceless postalveolar fricative ("sh")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل صوت الشين، كما يُستخدم كمُخصِّص دلالي في الكلمات الدالة على البحيرات والأحواض.',
      en: 'Represents the "sh" sound, and also appears as a determinative for pools and lakes.',
    },
    exampleWord: {
      glyphs: '𓈙𓏺',
      transliteration: 'š',
      meaning: { ar: 'بحيرة / بركة / حديقة', en: 'Lake / Pool' },
    },
    artifactPhoto: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg',
    artifactCaption: {
      ar: 'واجهة معبد رمسيس الثاني في أبو سمبل جنوب أسوان',
      en: 'Facade of the Great Temple of Ramesses II at Abu Simbel',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List N37',
  },
  {
    id: 'n29',
    gardinerCode: 'N29',
    glyph: '𓈎',
    name: { ar: 'منحدر التل الرملي', en: 'Sandy Hill Slope' },
    depiction: { ar: 'مثلث منحدر يرمز إلى تلة صحراوية', en: 'Sloping desert hill' },
    transliteration: 'q',
    arabicApprox: 'قاف (ق)',
    phoneticEn: 'Emphatic uvular/velar stop ("q")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل القاف المفخمة في كلمات مثل «قن» (شجاع) و«قرس» (يدفن).',
      en: 'Represents emphatic "q" in words such as qn ("brave/mighty") and qrs ("bury").',
    },
    exampleWord: {
      glyphs: '𓈎𓈖𓀜',
      transliteration: 'qn',
      meaning: { ar: 'شجاع / قوي / منتصر', en: 'Brave / Mighty' },
    },
    artifactPhoto: '/era-photos/early-dynastic/01-narmer-palette-front.jpg',
    artifactCaption: {
      ar: 'لوحة نعرمر بالمتحف المصري (توثق بدايات التدوين الملكي في بداية الأسرات)',
      en: 'Narmer Palette at the Egyptian Museum marking the dawn of royal inscriptions',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List N29',
  },
  {
    id: 'v31',
    gardinerCode: 'V31',
    glyph: '𓎡',
    name: { ar: 'السلة ذات المقبض', en: 'Basket with Handle' },
    depiction: { ar: 'سلة منسوجة بمقبض جانبي واحد', en: 'Woven basket with a single handle' },
    transliteration: 'k',
    arabicApprox: 'كاف (ك)',
    phoneticEn: 'Voiceless velar stop ("k")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل الكاف، ويُستخدم أيضًا كضمير متصل للمخاطب المذكر بمعنى «كَ / أنت» (-k)، وفي كلمة «كمت» (مصر = الأرض السوداء).',
      en: 'Represents "k", the 2nd-person masculine suffix pronoun ("your"), and starts kmt ("Egypt", the Black Land).',
    },
    exampleWord: {
      glyphs: '𓆎𓅓𓏏𓊖',
      transliteration: 'kmt',
      meaning: { ar: 'كمت (الأرض السوداء / مصر)', en: 'Kemet (Egypt, the Black Land)' },
    },
    artifactPhoto: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
    artifactCaption: {
      ar: 'مقاطع من مرسوم ممفيس على حجر رشيد تشير إلى أرض مصر ومعابدها',
      en: 'Decree of Memphis on the Rosetta Stone referring to the temples and land of Egypt',
    },
    source: 'James P. Allen, Middle Egyptian, Lesson 2 & Sign List V31',
  },
  {
    id: 'w11',
    gardinerCode: 'W11',
    glyph: '𓎼',
    name: { ar: 'حامل الإناء', en: 'Ring-Stand for Jar' },
    depiction: { ar: 'قاعدة فخارية أو حجرية لحفظ الأواني المستديرة', en: 'Triangular pottery jar stand' },
    transliteration: 'g',
    arabicApprox: 'جيم غير معطشة (G)',
    phoneticEn: 'Voiced velar stop ("g" as in gold)',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل صوت الجيم المصرية القاهرية (G)، ويظهر في كلمة «نست» (عرش) وفي كتابة اسم الإله جب (gb).',
      en: 'Represents hard "g"; also serves as phonetic determinative in nst ("throne").',
    },
    exampleWord: {
      glyphs: '𓎼𓃀',
      transliteration: 'gb',
      meaning: { ar: 'الإله جب (إله الأرض)', en: 'Geb (God of the Earth)' },
    },
    artifactPhoto: '/museum-photos/tut-throne.jpg',
    artifactCaption: {
      ar: 'كرسي العرش الذهبي للملك توت عنخ آمون المزين بالألقاب والرموز الملكية',
      en: 'Golden Throne of Tutankhamun inscribed with royal epithets',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List W11',
  },
  {
    id: 'x1',
    gardinerCode: 'X1',
    glyph: '𓏏',
    name: { ar: 'رغيف الخبز نصف الدائري', en: 'Bread Loaf' },
    depiction: { ar: 'رغيف خبز مصري تقليدي على شكل نصف دائرة', en: 'Semicircular baked bread loaf' },
    transliteration: 't',
    arabicApprox: 'تاء (ت)',
    phoneticEn: 'Voiceless alveolar stop ("t")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل حرف التاء، وهو العلامة القياسية لتأنيث الأسماء والصفات في اللغة المصرية القديمة (مثل تاء التأنيث في العربية)، مثل: «نترت» (إلهة) و«ماعت».',
      en: 'Represents "t" and marks grammatical feminine nouns and adjectives (paralleling Arabic ة), e.g., nṯrt ("goddess") and mꜣꜥt.',
    },
    exampleWord: {
      glyphs: '𓌷𓂝𓏏',
      transliteration: 'mꜣꜥt',
      meaning: { ar: 'ماعت (الحق والعدل والنظام الكوني)', en: 'Ma’at (Truth, Justice, Cosmic Order)' },
    },
    artifactPhoto: '/museum-photos/menkaure-triad.jpg',
    artifactCaption: {
      ar: 'ثالوث الملك منكاورع بالمتحف المصري يظهر القاب التتويج والتأنيث في النقش',
      en: 'Triad of King Menkaure with inscribed royal and divine feminine titles',
    },
    source: 'James P. Allen, Middle Egyptian, Lesson 4 & Sign List X1',
  },
  {
    id: 'd46',
    gardinerCode: 'D46',
    glyph: '𓂧',
    name: { ar: 'اليد المبسوطة', en: 'Hand' },
    depiction: { ar: 'كف يد بشرية ممدودة أفقيًا', en: 'Open human hand' },
    transliteration: 'd',
    arabicApprox: 'دال (د)',
    phoneticEn: 'Voiced alveolar stop ("d")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل حرف الدال، ويأتي كثيرًا متممًا صوتيًا لأفعال مثل «مدو» (كلمة/كلام) و«جد» (يقول).',
      en: 'Represents "d" and frequently complements roots such as mdw ("speech/word") and ḏd ("to say").',
    },
    exampleWord: {
      glyphs: '𓊹𓌃',
      transliteration: 'mdw nṯr',
      meaning: { ar: 'كلام الإله (الهيروغليفية)', en: 'God’s Words (Hieroglyphs)' },
    },
    artifactPhoto: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
    artifactCaption: {
      ar: 'أطلق المصريون القدماء على الهيروغليفية اسم «مدو نتر» أي كلمات الله المقدسة',
      en: 'The Ancient Egyptians called hieroglyphs mdw nṯr — "the words of the gods"',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, §1 & Sign List D46',
  },
  {
    id: 'i10',
    gardinerCode: 'I10',
    glyph: '𓆓',
    name: { ar: 'حية الكوبرا الساكنة', en: 'Cobra in Repose' },
    depiction: { ar: 'أفعى كوبرا في وضع السكون', en: 'Cobra resting horizontally' },
    transliteration: 'ḏ',
    arabicApprox: 'جيم معطشة / دال مفخمة (ج / دج)',
    phoneticEn: 'Palatalized stop (conventional "dj")',
    category: 'uniliteral',
    functionNote: {
      ar: 'يمثل صوت (dj)، ويُستعمل في الفعل الشهير «جد» (يقول) وفي كلمة «جت» (الأبدية = 𓆓𓏏𓇿).',
      en: 'Represents "dj"; used in ḏd ("say/speak") and ḏt ("eternity").',
    },
    exampleWord: {
      glyphs: '𓆓𓏏𓇿',
      transliteration: 'ḏt',
      meaning: { ar: 'الأبدية (إلى الأبد)', en: 'Eternity / Forever' },
    },
    artifactPhoto: '/museum-photos/tut-shrine-cairo.jpg',
    artifactCaption: {
      ar: 'المقصورة المذهبة للملك توت عنخ آمون وعليها أدعية الأبدية والحياة',
      en: 'Gilded shrine of Tutankhamun bearing eternal life formulas',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List I10',
  },
  {
    id: 'o1',
    gardinerCode: 'O1',
    glyph: '𓉐',
    name: { ar: 'مخطط البيت (بر)', en: 'House Plan' },
    depiction: { ar: 'مسقط أفقي لبيت مستطيل له باب مفتوح من أسفل', en: 'Architectural ground plan of a house' },
    transliteration: 'pr',
    arabicApprox: 'ب + ر (بر)',
    phoneticEn: 'Biliteral "pr" (House / Go forth)',
    category: 'biliteral',
    functionNote: {
      ar: 'علامة ثنائية الصوت تُنطق «بر»، وتعني «بيت/معبد/مؤسسة» كما في «بر-عا» (البيت العظيم = فرعون)، وتدخل أيضًا مخصّصًا للمباني.',
      en: 'Biliteral "pr" meaning "house/estate"; forms pr-ꜥꜣ ("Great House" -> Pharaoh) and determines buildings.',
    },
    exampleWord: {
      glyphs: '𓉐𓉻',
      transliteration: 'pr-ꜥꜣ',
      meaning: { ar: 'البيت العظيم (فرعون)', en: 'Great House (Pharaoh)' },
    },
    artifactPhoto: '/era-photos/new-kingdom/05-luxor-temple-pylon.jpg',
    artifactCaption: {
      ar: 'صرح معبد الأقصر ونقوش البيت الملكي والمؤسسات الدينية',
      en: 'Pylon of Luxor Temple showing monumental inscriptions of the royal estate',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List O1; Chicago Demotic/Egyptian references',
  },
  {
    id: 'g39',
    gardinerCode: 'G39',
    glyph: '𓅭',
    name: { ar: 'البطة (سا / زا)', en: 'Pintail Duck' },
    depiction: { ar: 'بطة البلبول المصري بذيلها المدبب', en: 'Pintail duck in profile' },
    transliteration: 'zꜣ / sꜣ',
    arabicApprox: 'س + ا (سا)',
    phoneticEn: 'Biliteral "zꜣ" / "sꜣ" (Son)',
    category: 'biliteral',
    functionNote: {
      ar: 'علامة ثنائية الصوت تُنطق «سا» وتعني «ابن»، ومن أشهر استخداماتها اللقب الملكي الخامس: «سا رع» أي «ابن رع».',
      en: 'Biliteral "sꜣ" meaning "son"; central to the 5th royal title sꜣ-rꜥ ("Son of Ra").',
    },
    exampleWord: {
      glyphs: '𓅭𓇳',
      transliteration: 'sꜣ-rꜥ',
      meaning: { ar: 'ابن رع (اللقب الملكي الخامس)', en: 'Son of Ra (Royal Title)' },
    },
    artifactPhoto: '/museum-photos/hatshepsut-cairo.jpg',
    artifactCaption: {
      ar: 'تمثال حتشبسوت في المتحف المصري مع ألقابها الملكية الكاملة',
      en: 'Statue of Hatshepsut in the Egyptian Museum inscribed with royal titulary',
    },
    source: 'James P. Allen, Middle Egyptian, Lesson 6 & Sign List G39',
  },
  {
    id: 'u7',
    gardinerCode: 'U7',
    glyph: '𓌸',
    name: { ar: 'الفأس الزراعية (مر)', en: 'Hoe (mr)' },
    depiction: { ar: 'أداة الفأس الخشبية القديمة للحرث', en: 'Wooden agricultural hoe' },
    transliteration: 'mr',
    arabicApprox: 'م + ر (مر)',
    phoneticEn: 'Biliteral "mr" (Love / Beloved)',
    category: 'biliteral',
    functionNote: {
      ar: 'علامة ثنائية الصوت تُنطق «مر» وتدل على المحبة والاصطفاء، مثل «مري آمون» (محبوب آمون) في أسماء ملوك الدولة الحديثة.',
      en: 'Biliteral "mr" meaning "love/beloved", common in royal epithets like mrj-jmn ("Beloved of Amun").',
    },
    exampleWord: {
      glyphs: '𓇋𓏠𓈖𓌸𓇋𓇋',
      transliteration: 'mrj-jmn',
      meaning: { ar: 'محبوب آمون', en: 'Beloved of Amun' },
    },
    artifactPhoto: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg',
    artifactCaption: {
      ar: 'خرطوش رمسيس الثاني يتضمن الصفة الملكية «مري آمون» (محبوب آمون)',
      en: 'Ramesses II cartouche epithets at Abu Simbel featuring mrj-jmn',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List U7',
  },
  {
    id: 's34',
    gardinerCode: 'S34',
    glyph: '𓋹',
    name: { ar: 'علامة عنخ (مفتاح الحياة)', en: 'Ankh (Life)' },
    depiction: { ar: 'حلقة متقاطعة يُعتقد أنها تمثل رباط الصندل', en: 'Looped cross (sandal strap)' },
    transliteration: 'ꜥnḫ',
    arabicApprox: 'ع + ن + خ (عنخ)',
    phoneticEn: 'Triliteral "ꜥnḫ" (Life / Living)',
    category: 'triliteral',
    functionNote: {
      ar: 'علامة ثلاثية الصوت تُنطق «عنخ»، وتُكتب غالبًا متبوعة بالمتممَين الصوتيين النون (𓈖) والخاء (𓐍) لتأكيد القراءة دون تكرار النطق.',
      en: 'Triliteral "ꜥnḫ" meaning "life"; commonly followed by phonetic complements n (𓈖) and ḫ (𓐍) which clarify rather than duplicate pronunciation.',
    },
    exampleWord: {
      glyphs: '𓋹𓈖𓐍',
      transliteration: 'ꜥnḫ',
      meaning: { ar: 'الحياة / حيّ', en: 'Life / Living' },
    },
    artifactPhoto: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
    artifactCaption: {
      ar: 'قناع توت عنخ آمون الذي يحمل اسمه «توت عنخ آمون» بمعنى الصورة الحية لآمون',
      en: 'Golden mask of Tutankhamun whose name means "Living Image of Amun"',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List S34; James P. Allen, Middle Egyptian',
  },
  {
    id: 'f35',
    gardinerCode: 'F35',
    glyph: '𓄤',
    name: { ar: 'القلب والقصبة الهوائية (نفر)', en: 'Heart and Windpipe (Nefer)' },
    depiction: { ar: 'قلب متصل بالقصبة الهوائية', en: 'Heart and trachea' },
    transliteration: 'nfr',
    arabicApprox: 'ن + ف + ر (نفر)',
    phoneticEn: 'Triliteral "nfr" (Good / Beautiful)',
    category: 'triliteral',
    functionNote: {
      ar: 'علامة ثلاثية الصوت معناها «جميل / حسن / كامل»، وهي أساس أسماء شهيرة مثل نفرتيتي («الجميلة قد أتت») ونفرتاري.',
      en: 'Triliteral "nfr" ("good, beautiful, perfect"), root of famous names like Nefertiti and Nefertari.',
    },
    exampleWord: {
      glyphs: '𓄤𓆑𓂋',
      transliteration: 'nfr',
      meaning: { ar: 'جميل / صالح / متكامل', en: 'Good / Beautiful / Complete' },
    },
    artifactPhoto: '/era-photos/new-kingdom/07-nefertiti-bust.jpg',
    artifactCaption: {
      ar: 'تمثال الملكة نفرتيتي (نفر-نفر-آتون نفرتيتي: جميلة جميلات آتون، الجميلة أتت)',
      en: 'Bust of Queen Nefertiti ("The Beautiful One Has Come")',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List F35',
  },
  {
    id: 'l1',
    gardinerCode: 'L1',
    glyph: '𓆣',
    name: { ar: 'الجُعل المقدس (خبر)', en: 'Scarab Beetle (Kheper)' },
    depiction: { ar: 'خنفساء الجُعل من الأعلى', en: 'Scarab beetle viewed from above' },
    transliteration: 'ḫpr',
    arabicApprox: 'خ + ب + ر (خبر)',
    phoneticEn: 'Triliteral "ḫpr" (Become / Manifest)',
    category: 'triliteral',
    functionNote: {
      ar: 'علامة ثلاثية الصوت تُنطق «خبر» وتعني «يصير / يتكوّن / يتحول»، وتظهر في اسم التتويج الشهير لتحتمس الثالث (من-خبر-رع) وتوت عنخ آمون (نب-خبرو-رع).',
      en: 'Triliteral "ḫpr" ("to come into being, transform"), key to throne names Menkheperre (Thutmose III) and Nebkheperure (Tutankhamun).',
    },
    exampleWord: {
      glyphs: '𓏠𓈖𓆣𓇳',
      transliteration: 'mn-ḫpr-rꜥ',
      meaning: { ar: 'من-خبر-رع (الاسم الملكي لتحتمس الثالث)', en: 'Menkheperre (Throne name of Thutmose III)' },
    },
    artifactPhoto: '/era-photos/middle-kingdom/05-sithathoryunet-pectoral.jpg',
    artifactCaption: {
      ar: 'صدرية الأميرة سات حتحور أيونيت المرصعة بالعلامات الثلاثية والحماية الملكية',
      en: 'Pectoral of Sithathoryunet featuring carved triliteral protective hieroglyphs',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List L1',
  },
  {
    id: 'r4',
    gardinerCode: 'R4',
    glyph: '𓊵',
    name: { ar: 'رغيف فوق حصيرة القرابين (حتب)', en: 'Bread Loaf on Reed Mat (Hotep)' },
    depiction: { ar: 'رغيف قربان موضوع على حصيرة من القصب', en: 'Conical loaf resting on a woven reed mat' },
    transliteration: 'ḥtp',
    arabicApprox: 'ح + ت + ب (حتب)',
    phoneticEn: 'Triliteral "ḥtp" (Offering / Peace)',
    category: 'triliteral',
    functionNote: {
      ar: 'علامة ثلاثية الصوت معناها «سلام / رضى / قربان»، وتُكتب مع متمميها 𓏏 (t) و𓊪 (p) في صيغة القرابين الجنائزية الأشهر (حتب-دي-نسو).',
      en: 'Triliteral "ḥtp" ("peace, satisfaction, offering"), usually complemented by t (𓏏) and p (𓊪) in the offering formula.',
    },
    exampleWord: {
      glyphs: '𓊵𓏏𓊪',
      transliteration: 'ḥtp',
      meaning: { ar: 'سلام / قربان / يرضى', en: 'Peace / Offering / Be pleased' },
    },
    artifactPhoto: '/era-photos/first-intermediate/04-stela-ituerneheh.jpg',
    artifactCaption: {
      ar: 'السطر العلوي في اللوحات الجنائزية يبدأ غالبًا بصيغة القرابين «حتب دي نسو»',
      en: 'Top register of Egyptian funerary stelae almost always opens with ḥtp-dj-nsw',
    },
    source: 'James P. Allen, Middle Egyptian, Lesson 24 (The Offering Formula) & Sign List R4',
  },
  {
    id: 'r8',
    gardinerCode: 'R8',
    glyph: '𓊹',
    name: { ar: 'راية المعبد (نتر)', en: 'Cloth Wound on Pole (Netjer)' },
    depiction: { ar: 'علم أو راية ملفوفة على عمود خشبي مقدس', en: 'Sacred pole wrapped with cloth banners' },
    transliteration: 'nṯr',
    arabicApprox: 'ن + ت + ر (نتر)',
    phoneticEn: 'Ideogram / Triliteral "nṯr" (God / Sacred)',
    category: 'triliteral',
    functionNote: {
      ar: 'يرمز إلى الإله أو المقدس في الديانة المصرية، وتُجمع بتكرار العلامة ثلاث مرات (𓊹𓊹𓊹 = نـتـرو = الآلهة).',
      en: 'Denotes a deity or sacred power; tripled (𓊹𓊹𓊹) it reads nṯrw ("gods").',
    },
    exampleWord: {
      glyphs: '𓊹𓄤',
      transliteration: 'nṯr nfr',
      meaning: { ar: 'الإله الطيب / الحاكم الصالح (لقب ملكي)', en: 'The Good God (royal epithet)' },
    },
    artifactPhoto: '/era-photos/ptolemaic/02-dendera-hypostyle.jpg',
    artifactCaption: {
      ar: 'معبد دندرة حيث تزين النقوش الدينية الأعمدة والجدران بلفظ نتر',
      en: 'Temple of Hathor at Dendera featuring sacred divine epithets',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List R8',
  },
  {
    id: 'n5',
    gardinerCode: 'N5',
    glyph: '𓇳',
    name: { ar: 'قرص الشمس (رع)', en: 'Sun Disk (Ra)' },
    depiction: { ar: 'دائرة بمركز منقط تمثل قرص الشمس', en: 'Circle with central dot representing the sun' },
    transliteration: 'rꜥ / hrw',
    arabicApprox: 'رع (إله الشمس / يوم)',
    phoneticEn: 'Ideogram "rꜥ" & determinative for sun/time',
    category: 'determinative',
    functionNote: {
      ar: 'يعمل كعلامة دالة على المعنى (Ideogram) لإله الشمس «رع»، وكـ«مُخصِّص دلالي» غير منطوق في نهاية كلمات الزمن والضوء مثل «يوم» و«شمس».',
      en: 'Serves as the ideogram for sun god Ra (rꜥ) and as a silent determinative for time, light, and days.',
    },
    exampleWord: {
      glyphs: '𓇳𓏺',
      transliteration: 'rꜥ',
      meaning: { ar: 'الشمس / الإله رع', en: 'Sun / Ra' },
    },
    artifactPhoto: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    artifactCaption: {
      ar: 'تتجلى قدسية قرص الشمس رع في خراطيش ملوك الدولة الحديثة بالكرنك',
      en: 'Sun-disk ideogram carved prominently inside royal cartouches at Karnak',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List N5',
  },
  {
    id: 'a1',
    gardinerCode: 'A1',
    glyph: '𓀀',
    name: { ar: 'الرجل الجالس (مُخصِّص)', en: 'Seated Man (Determinative)' },
    depiction: { ar: 'رجل جالس على ركبته يشير إلى ذاته', en: 'Seated man silhouette' },
    transliteration: '(silent / j)',
    arabicApprox: 'لا يُنطق غالبًا (مُخصِّص دلالي)',
    phoneticEn: 'Silent determinative (or pronoun -j)',
    category: 'determinative',
    functionNote: {
      ar: 'أهم مخصّص دلالي (Determinative): يوضع في نهاية الكلمة ليوضح أن المقصود إنسان مذكر أو مهنة أو ضمير المتكلم، ولا يُنطق كحرف مستقل داخل الكلمة.',
      en: 'Classic silent determinative placed at the end of words for men, occupations, or male names to classify meaning.',
    },
    exampleWord: {
      glyphs: '𓊃𓀀',
      transliteration: 'z',
      meaning: { ar: 'رجل (المُخصِّص يحدد المعنى دون أن يُنطق)', en: 'Man (A1 classifies the meaning silently)' },
    },
    artifactPhoto: '/era-photos/old-kingdom/06-seated-scribe-louvre.jpg',
    artifactCaption: {
      ar: 'تمثال الكاتب الجالس من عصر الدولة القديمة (المقبرة السقارية)',
      en: 'The Seated Scribe of Saqqara (Old Kingdom)',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List A1',
  },
  {
    id: 'n35a',
    gardinerCode: 'N35A',
    glyph: '𓈗',
    name: { ar: 'أمواج الماء الثلاث (مو)', en: 'Three Water Ripples' },
    depiction: { ar: 'ثلاث موجات ماء متوازية فوق بعضها', en: 'Three stacked horizontal water ripples' },
    transliteration: 'mw',
    arabicApprox: 'م + و (مو — ماء) أو مخصّص',
    phoneticEn: 'Ideogram "mw" (water) & liquid determinative',
    category: 'determinative',
    functionNote: {
      ar: 'عندما يُرسم بثلاث موجات معًا يعني «ماء» (mw) أو يظهر مخصّصًا في نهاية كلمات السوائل والأنهار والغسل.',
      en: 'Three stacked water ripples read mw ("water") or serve as a silent determinative for liquids and washing.',
    },
    exampleWord: {
      glyphs: '𓅓𓅱𓈗',
      transliteration: 'mw',
      meaning: { ar: 'ماء', en: 'Water' },
    },
    artifactPhoto: '/era-photos/ptolemaic/04-philae-temple-isis.jpg',
    artifactCaption: {
      ar: 'معبد إيزيس بجزيرة فيلة وسط مياه النيل في أسوان',
      en: 'Philae Temple complex framed by the Nile waters in Aswan',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List N35A',
  },
  {
    id: 'aa11',
    gardinerCode: 'Aa11',
    glyph: '𓌷',
    name: { ar: 'قاعدة الميزان / المنصة (ماع)', en: 'Plinth / Pedestal (Ma’at)' },
    depiction: { ar: 'منصة حجرية مشطوفة الزاوية كانت قاعدة العرش', en: 'Beveled stone plinth / platform' },
    transliteration: 'mꜣꜥ',
    arabicApprox: 'م + ا + ع (ماع)',
    phoneticEn: 'Biliteral "mꜣꜥ" (True / Straight)',
    category: 'biliteral',
    functionNote: {
      ar: 'علامة ثنائية الصوت معناها «مستقيم/حقيقي»، وتدخل في كتابة اسم «ماعت» (الحق والنظام الكوني) وفي صيغة «ماع خرو» (صادق الصوت).',
      en: 'Biliteral "mꜣꜥ" ("true, right"), forming mꜣꜥt ("Truth/Cosmic Order") and mꜣꜥ-ḫrw ("justified / true of voice").',
    },
    exampleWord: {
      glyphs: '𓌷𓂝𓏏𓆄',
      transliteration: 'mꜣꜥt',
      meaning: { ar: 'ماعت (الحق والعدل والانسجام الكوني)', en: 'Ma’at (Truth & Cosmic Balance)' },
    },
    artifactPhoto: '/era-photos/middle-kingdom/02-white-chapel-karnak.jpg',
    artifactCaption: {
      ar: 'نقوش المقصورة البيضاء التي توثق نظام العدالة والطقوس الملكية في عهد سنوسرت الأول',
      en: 'Reliefs from the White Chapel celebrating kingship upheld by Ma’at',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List Aa11',
  },
  {
    id: 'm23',
    gardinerCode: 'M23',
    glyph: '𓇓',
    name: { ar: 'نبات السعد الملكي (نسو)', en: 'Sedge Plant (Nesu)' },
    depiction: { ar: 'نبتة بردي/سعد رمز صعيد مصر', en: 'Flowering sedge plant of Upper Egypt' },
    transliteration: 'nsw',
    arabicApprox: 'ن + س + و (نسو — ملك)',
    phoneticEn: 'Biliteral/Ideogram "nsw" (King of Upper Egypt)',
    category: 'numeral-royal',
    functionNote: {
      ar: 'رمز مملكة الجنوب (الصعيد) وكلمة «ملِك»، ويجتمع مع النحلة (𓆤) لتكوين اللقب الملكي «نسو-بيتي» (ملك مصر العليا والسفلى)، وفي صيغة القرابين يتقدم للاحترام الكتابي (Honorific Transposition).',
      en: 'Emblem of Upper Egypt meaning "King"; pairs with the bee (𓆤) in nsw-bjtj ("King of Upper and Lower Egypt").',
    },
    exampleWord: {
      glyphs: '𓇓𓏏𓆤',
      transliteration: 'nsw-bjtj',
      meaning: { ar: 'ملك مصر العليا والسفلى', en: 'King of Upper and Lower Egypt' },
    },
    artifactPhoto: '/era-photos/early-dynastic/01-narmer-palette-front.jpg',
    artifactCaption: {
      ar: 'توحيد مصر العليا والسفلى هو الأساس التاريخي للقب «نسو-بيتي»',
      en: 'Unification of Upper and Lower Egypt immortalized on the Narmer Palette',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Sign List M23 & §73',
  },
  {
    id: 'z1',
    gardinerCode: 'Z1',
    glyph: '𓏺',
    name: { ar: 'الشرطة الرأسية (العدد ١)', en: 'Single Stroke (1)' },
    depiction: { ar: 'خط رأسي مفرد', en: 'Single vertical stroke' },
    transliteration: 'wꜥ (1)',
    arabicApprox: 'العدد ١ (أو علامة التصوير)',
    phoneticEn: 'Numeral 1 / Ideogram marker',
    category: 'numeral-royal',
    functionNote: {
      ar: 'تمثل العدد 1 في نظام العد العشري المصري، كما تُوضع بعد العلامة لتنبه القارئ أن العلامة هنا مقصودة بذاتها (ككلمة) لا كصوت فقط.',
      en: 'Represents the numeral 1 in the Egyptian decimal system, and also marks an ideogram meant for the object itself.',
    },
    exampleWord: {
      glyphs: '𓏺𓏺𓏺',
      transliteration: '3',
      meaning: { ar: 'ثلاثة (نظام عشري تجميعي)', en: 'Three (additive decimal tally)' },
    },
    artifactPhoto: '/era-photos/early-dynastic/05-king-den-ivory-label.jpg',
    artifactCaption: {
      ar: 'أنظمة الترقيم وإحصاء السنوات والمحاصيل ظهرت منذ الأسرة الأولى',
      en: 'Early numeral tallying from 1st Dynasty royal records',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, Lesson 19 (§259) & Sign List Z1',
  },
  {
    id: 'v20',
    gardinerCode: 'V20',
    glyph: '𓎆',
    name: { ar: 'عقال الماشية (العدد ١٠)', en: 'Cattle Hobble (10)' },
    depiction: { ar: 'حبل مقوّس لربط الماشية', en: 'Inverted U-shaped rope hobble' },
    transliteration: 'mḏw (10)',
    arabicApprox: 'العدد ١٠ (عشرة)',
    phoneticEn: 'Numeral 10 (mḏw)',
    category: 'numeral-royal',
    functionNote: {
      ar: 'يمثل العدد 10 في الحساب المصري القديم؛ ويمكن تكراره حتى 9 مرات لتمثيل العشرات (مثل 𓎆𓎆𓎆 = 30).',
      en: 'Represents 10 in the non-positional decimal system; repeated up to nine times for tens.',
    },
    exampleWord: {
      glyphs: '𓎆𓎆𓏺',
      transliteration: '21',
      meaning: { ar: 'واحد وعشرون', en: 'Twenty-one' },
    },
    artifactPhoto: '/era-photos/middle-kingdom/03-beni-hasan-khety.jpg',
    artifactCaption: {
      ar: 'مشاهد إحصاء الماشية والحسابات اليومية في مقابر بني حسن بالمنيا',
      en: 'Cattle census and daily-life wall scenes at Beni Hasan tombs, Minya',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, §259 & Sign List V20',
  },
  {
    id: 'v1',
    gardinerCode: 'V1',
    glyph: '𓍢',
    name: { ar: 'لفة الحبل (العدد ١٠٠)', en: 'Coil of Rope (100)' },
    depiction: { ar: 'حبل ملفوف حلزونيًا', en: 'Spiraled coil of measuring rope' },
    transliteration: 'št (100)',
    arabicApprox: 'العدد ١٠٠ (مائة)',
    phoneticEn: 'Numeral 100 (št)',
    category: 'numeral-royal',
    functionNote: {
      ar: 'يمثل العدد 100 في النقوش والبرديات الحسابية المصرية (مثل بردية ريند الرياضية).',
      en: 'Represents 100 on temple tally walls and mathematical papyri like the Rhind Papyrus.',
    },
    exampleWord: {
      glyphs: '𓍢𓎆',
      transliteration: '110',
      meaning: { ar: 'مائة وعشرة (العمر المثالي في الأدب المصري)', en: '110 (the traditional ideal lifespan)' },
    },
    artifactPhoto: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    artifactCaption: {
      ar: 'قوائم القرابين الملكية المسجلة بالمئات والآلاف على جدران معبد الكرنك',
      en: 'Temple offering lists recording hundreds and thousands at Karnak',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, §259 & Sign List V1',
  },
  {
    id: 'm12',
    gardinerCode: 'M12',
    glyph: '𓆼',
    name: { ar: 'زهرة اللوتس (العدد ١٠٠٠)', en: 'Lotus Plant (1,000)' },
    depiction: { ar: 'نبتة لوتس بساقها وأوراقها', en: 'Lotus flower with stem and rhizome' },
    transliteration: 'ḫꜣ (1000)',
    arabicApprox: 'العدد ١٠٠٠ (ألف — خا)',
    phoneticEn: 'Numeral 1,000 (ḫꜣ)',
    category: 'numeral-royal',
    functionNote: {
      ar: 'يمثل العدد 1000، ويشتهر في لوحات القرابين الجنائزية: «ألف من الخبز، وألف من الجعة، وألف من الثيران والطيور...».',
      en: 'Represents 1,000; iconic in funerary offering lists ("a thousand of bread, a thousand of beer...").',
    },
    exampleWord: {
      glyphs: '𓆼𓏏𓏐𓏊',
      transliteration: 'ḫꜣ m t ḥnqt',
      meaning: { ar: 'ألف من الخبز والجعة', en: 'A thousand of bread and beer' },
    },
    artifactPhoto: '/era-photos/first-intermediate/04-stela-ituerneheh.jpg',
    artifactCaption: {
      ar: 'علامة اللوتس 𓆼 تتكرر في لوحات القرابين لتأمين الآلاف من الخيرات للمتوفى',
      en: 'Lotus numeral 1,000 inscribed in funerary stela offering lists',
    },
    source: 'Alan H. Gardiner, Egyptian Grammar, §259 & Sign List M12',
  },
];

export const HIEROGLYPH_LEVELS: HieroglyphLevel[] = [
  {
    id: 'level-1',
    order: 1,
    title: { ar: 'المستوى الأول: اكتشف الهيروغليفية', en: 'Level 1: Discover Hieroglyphs' },
    subtitle: { ar: 'الأساسيات والاتجاه وتصنيف العلامات', en: 'Foundations, Directions & Sign Roles' },
    description: {
      ar: 'ابدأ من الصفر: كيف نشأت الكتابة المصرية، كيف تعرف اتجاه القراءة من نظرة الطيور والوجوه، وما الفرق بين الصوت والدلالة.',
      en: 'Start from zero: the origins of Egyptian writing, reading direction from animal gaze, and how sound signs combine with silent meaning markers.',
    },
    badgeId: 'hieroglyph-initiate',
    badgeName: { ar: 'ناسخ البداية', en: 'Scribe Initiate' },
    coverPhoto: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
    lessons: [
      {
        id: 'l1-origins',
        levelId: 'level-1',
        order: 1,
        title: { ar: 'ما هي الهيروغليفية ومراحل تطورها؟', en: 'Origins & Stages of Egyptian Writing' },
        durationMinutes: 6,
        summary: {
          ar: 'سماها المصريون «مدو نتر» أي كلمات الله المقدسة، وسماها الإغريق «هيروغليفيكا» أي النقش المقدس.',
          en: 'Egyptians called it mdw-nṯr ("God’s words"); Greeks termed it hieroglyphika ("sacred carvings").',
        },
        keyPoints: [
          {
            ar: 'ظهرت بوادرها الأولى نحو 3200 ق.م (مقبرة U-j بأبيدوس ولوحة نعرمر)، واستمر استخدامها أكثر من 3500 عام.',
            en: 'Earliest attested examples date around 3200 BCE (Abydos Tomb U-j and Narmer Palette) across more than 3,500 years.',
          },
          {
            ar: 'تُكتب اللغة المصرية عبر أربعة خطوط رئيسية: الهيروغليفية (للنقوش الرسمية)، الهيراطيقية (للبرديات والكتابة السريعة)، الديموطيقية (الشعبية المتأخرة)، ثم القبطية (حروف يونانية مع 7 علامات ديموطيقية).',
            en: 'Four scripts existed: Hieroglyphic (monumental), Hieratic (priestly cursive), Demotic (late administrative), and Coptic.',
          },
          {
            ar: 'الهيروغليفية ليست «صورًا صامتة» فقط، بل نظام كتابة لغوي متكامل يجمع بين الأصوات الساكنة والمعاني والترتيب الجمالي.',
            en: 'Hieroglyphs are not mere picture writing: they form a full linguistic system combining phonetic consonants and semantic classifiers.',
          },
        ],
        signIds: ['d46', 'r8', 'g1'],
        examples: [
          {
            glyphs: '𓊹𓌃',
            gardinerCodes: ['R8', 'S43'],
            transliteration: 'mdw-nṯr',
            literalMeaning: { ar: 'كلمات الإله', en: 'Words of God' },
            contextualMeaning: { ar: 'الكتابة الهيروغليفية المقدسة', en: 'Sacred Hieroglyphic Script' },
            note: {
              ar: 'لاحظ التقديم التشريفي: توضع علامة «نتر» (الإله 𓊹) في المقدمة تقديسًا رغم أنها تُقرأ بعد كلمة «مدو».',
              en: 'Honorific transposition: nṯr (god 𓊹) is placed visually first out of reverence.',
            },
          },
        ],
        artifactPhoto: '/era-photos/early-dynastic/01-narmer-palette-front.jpg',
        artifactCaption: {
          ar: 'لوحة نعرمر (نحو 3100 ق.م) — أقدم الوثائق الملكية التي تجمع الرمز والصوت في اسم الملك',
          en: 'Narmer Palette (c. 3100 BCE) combining phonetic signs to spell the king’s name',
        },
        sources: [
          'Alan H. Gardiner, Egyptian Grammar (1957), Introduction §§1–10',
          'James P. Allen, Middle Egyptian (2014), Lesson 1',
        ],
        quiz: [
          {
            id: 'q-l1-1-a',
            kind: 'meaning',
            glyphDisplay: '𓊹𓌃',
            question: {
              ar: 'ماذا أطلق المصريون القدماء على الكتابة الهيروغليفية؟',
              en: 'What did the Ancient Egyptians call hieroglyphs in their own language?',
            },
            options: {
              ar: ['مدو نتر (كلمات الإله)', 'خط الملوك فقط', 'الأبجدية الصامتة', 'نصوص سقارة'],
              en: ['mdw-nṯr (God’s Words)', 'Royal Pictures Only', 'Silent Alphabet', 'Saqqara Script'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'سمى المصريون الهيروغليفية «مدو نتر» (كلمات الله)، بينما صاغ الإغريق كلمة Hieroglyphs لاحقًا بمعنى النقش المقدس.',
              en: 'Egyptians called the script mdw-nṯr ("God’s words"); Greeks later named it hieroglyphika ("sacred carvings").',
            },
            source: 'Gardiner, Egyptian Grammar, §1',
          },
          {
            id: 'q-l1-1-b',
            kind: 'sign-type',
            question: {
              ar: 'أي من الآتي يصف الخط الديموطيقي بدقة علمية؟',
              en: 'Which statement accurately describes the Demotic script?',
            },
            options: {
              ar: [
                'خط مصري متأخر أكثر اختصارًا استُخدم في الإدارة والعقود وحجر رشيد',
                'أقدم خط استخدمه الملك خوفو في الأهرامات',
                'لغة أجنبية لا صلة لها بالمصرية القديمة',
                'خط يعتمد على الحروف اللاتينية',
              ],
              en: [
                'A late cursive Egyptian script used for daily administration and carved on the Rosetta Stone',
                'The oldest monumental script carved inside Khufu’s pyramid',
                'An unrelated foreign Mediterranean language',
                'A script written using Latin letters',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: 'الديموطيقية (من اليونانية بمعنى الشعبي) هي مرحلة متأخرة شديدة الاختصار من الكتابة المصرية، وظهرت في القسم الأوسط من حجر رشيد.',
              en: 'Demotic is a late cursive Egyptian script for contracts and daily records, featured as the middle band of the Rosetta Stone.',
            },
            source: 'British Museum — Rosetta Stone Curatorial Notes; Allen, Lesson 1',
          },
        ],
      },
      {
        id: 'l1-directions',
        levelId: 'level-1',
        order: 2,
        title: { ar: 'اتجاه القراءة والكتابة وتنظيم المربعات', en: 'Reading Direction & Quadrat Layout' },
        durationMinutes: 5,
        summary: {
          ar: 'القاعدة الذهبية لمعرفة اتجاه القراءة في أي نقش مصري في العالم: انظر إلى اتجاه وجوه الطيور والحيوانات والبشر.',
          en: 'The golden rule of reading direction: look where the birds, animals, and human figures are facing.',
        },
        keyPoints: [
          {
            ar: 'إذا كانت الطيور والبشر تنظر نحو اليمين → ابدأ القراءة من اليمين إلى اليسار (وهذا هو الاتجاه التقليدي الأشهر).',
            en: 'If figures face RIGHT → read from right to left (the classical default direction).',
          },
          {
            ar: 'إذا كانت تنظر نحو اليسار → ابدأ القراءة من اليسار إلى اليمين (مما يتيح تناسق النقوش على جانبي أبواب المعابد).',
            en: 'If figures face LEFT → read from left to right (used for symmetrical temple doorways).',
          },
          {
            ar: 'في الأعمدة الرأسية: نقرأ دائمًا من الأعلى إلى الأسفل، مع مراعاة أن الوجوه تحدد أي عمود يأتي أولًا (يمينًا أم يسارًا).',
            en: 'In vertical columns: always read top to bottom; figure orientation tells you which column comes first.',
          },
          {
            ar: 'تُرتّب العلامات في وحدات مربعة متوازنة تسمى «الكوادرات» (Quadrat) بحيث تتكدس العلامات الأفقية والصغيرة معًا لتجنب الفراغات.',
            en: 'Signs are grouped harmoniously into invisible square blocks ("quadrats") rather than strung unevenly.',
          },
        ],
        signIds: ['g17', 'g43', 'a1'],
        examples: [
          {
            glyphs: '𓊵𓏏𓊪',
            gardinerCodes: ['R4', 'X1', 'Q3'],
            transliteration: 'ḥtp',
            literalMeaning: { ar: 'يرضى / سلام', en: 'Be pleased / Peace' },
            contextualMeaning: { ar: 'ترتيب الكوادرات: 𓊵 فوق 𓏏 و 𓊪', en: 'Quadrat grouping: 𓊵 over 𓏏 + 𓊪' },
            note: {
              ar: 'العلامات القصيرة العريضة تتجمع فوق أو بجانب بعضها داخل مربع واحد حفاظًا على التوازن البصري.',
              en: 'Compact signs nest inside a single balanced square block.',
            },
          },
        ],
        directionNote: {
          ar: 'تذكّر: القارئ «يواجه» الشخصيات والحيوانات المرسومة؛ فأنت تقرأ باتجاه وجوهها لا نحو ظهورها.',
          en: 'Rule of thumb: you read INTO the faces of animals and humans, never from behind their backs.',
        },
        artifactPhoto: '/era-photos/middle-kingdom/02-white-chapel-karnak.jpg',
        artifactCaption: {
          ar: 'الأعمدة الرأسية المتناظرة على دعامات المقصورة البيضاء بالكرنك',
          en: 'Symmetrical vertical columns on the White Chapel pillars at Karnak',
        },
        sources: ['Alan H. Gardiner, Egyptian Grammar, §§18–19', 'James P. Allen, Middle Egyptian, §1.5–1.7'],
        quiz: [
          {
            id: 'q-l1-2-a',
            kind: 'inscription-analysis',
            glyphDisplay: '𓅓𓂋𓀀',
            question: {
              ar: 'عندما تشاهد نقشًا في معبد تتجه فيه وجوه البومة والصقر والرجل الجالس نحو اليسار، من أين تبدأ القراءة؟',
              en: 'If an inscription shows birds and human figures facing LEFT, where do you begin reading?',
            },
            options: {
              ar: ['من اليسار إلى اليمين', 'من اليمين إلى اليسار', 'من الأسفل إلى الأعلى', 'عشوائيًا'],
              en: ['From left to right', 'From right to left', 'From bottom to top', 'In any direction'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'الهيروغليفية تُقرأ دائمًا مواجهةً لاتجاه نظر الكائنات الحية؛ فإذا نظرت لليسار نبدأ من اليسار.',
              en: 'Hieroglyphs are always read facing into the animals and human figures; facing left means left-to-right.',
            },
            source: 'Gardiner, Egyptian Grammar, §18',
          },
          {
            id: 'q-l1-2-b',
            kind: 'meaning',
            question: {
              ar: 'ما المقصود بمصطلح «الكوادرات» (Quadrat) في كتابة الهيروغليفية؟',
              en: 'What does "Quadrat" refer to in Egyptian hieroglyphic layout?',
            },
            options: {
              ar: [
                'تجميع العلامات داخل مربعات متناسقة بصريًا',
                'ختم ملكي بيضاوي حول اسم الفرعون',
                'كتابة الحروف المتحركة فقط',
                'نوع من الحبر الأحمر',
              ],
              en: [
                'Arranging signs neatly inside balanced square blocks',
                'The oval royal frame around a king’s name',
                'Writing vowels only',
                'A type of red mineral ink',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: 'كان الكاتب المصري يرتب العلامات الطويلة والعريضة والصغيرة داخل وحدات مربعة متجانسة لضمان جمال السطر والعمود.',
              en: 'Egyptian scribes arranged tall, flat, and small signs into balanced square blocks for harmony.',
            },
            source: 'Allen, Middle Egyptian, §1.7',
          },
        ],
      },
      {
        id: 'l1-sign-classes',
        levelId: 'level-1',
        order: 3,
        title: { ar: 'الأصوات مقابل المعاني (الصوتية والدلالية)', en: 'Sound Signs vs. Meaning Signs' },
        durationMinutes: 6,
        summary: {
          ar: 'تنقسم العلامات الهيروغليفية وظيفيًا إلى علامات صوتية (Phonograms)، وعلامات معنى (Ideograms)، ومُخصِّصات دلالية (Determinatives).',
          en: 'Hieroglyphs serve three core functions: Phonograms (sound), Ideograms/Logograms (word), and Determinatives (silent semantic classifiers).',
        },
        keyPoints: [
          {
            ar: 'العلامات الصوتية (Phonograms): تمثل صوتًا ساكنًا واحدًا (أحادي) أو اثنين (ثنائي) أو ثلاثة (ثلاثي)، ولا تكتب حروف العلة القصيرة مثل الفتحة والضمة والكسرة (مثل العربية غير المشكولة).',
            en: 'Phonograms encode 1, 2, or 3 consonants. Like unvocalized Arabic, hieroglyphs generally omit short vowels.',
          },
          {
            ar: 'علامات المعنى (Ideograms / Logograms): تمثل الكلمة نفسها مباشرة، وغالبًا تتبعها شرطة رأسية 𓏺 (مثل 𓇳𓏺 = الشمس/رع أو 𓉐𓏺 = بيت).',
            en: 'Ideograms denote the depicted object directly, frequently marked with stroke Z1 (𓏺), e.g., 𓉐𓏺 for house.',
          },
          {
            ar: 'المُخصِّصات الدلالية (Determinatives): علامات تأتي في نهاية الكلمة وتظل «صامتة» لا تُنطق، لكنها تمنع اللبس بين الكلمات المتشابهة في الحروف الساكنة.',
            en: 'Determinatives sit silently at word ends to classify meaning and separate homographs sharing the same consonants.',
          },
        ],
        signIds: ['n5', 'a1', 'o1', 'z1'],
        examples: [
          {
            glyphs: '𓊪𓏏𓇯',
            gardinerCodes: ['Q3', 'X1', 'N1'],
            transliteration: 'pt',
            literalMeaning: { ar: 'سماء', en: 'Sky' },
            contextualMeaning: { ar: '𓊪 (p) + 𓏏 (t) صوتيان + 𓇯 مخصّص السماء الصامت', en: 'p + t (phonetic) + sky sign N1 (silent determinative)' },
            note: {
              ar: 'العلامة الأخيرة تحدد أن الكلمة تتعلق بالسماء، ولا نضيف لها صوتًا جديدًا عند القراءة.',
              en: 'The final sky ceiling sign classifies the meaning silently.',
            },
          },
        ],
        artifactPhoto: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
        artifactCaption: {
          ar: 'استخدم شامبليون فهمه لتعاضد الصوت والمُخصِّص في فك رموز حجر رشيد عام 1822',
          en: 'Champollion deciphered the Rosetta Stone in 1822 by proving hieroglyphs combine sound and meaning',
        },
        sources: ['Alan H. Gardiner, Egyptian Grammar, §§15–24', 'University of Chicago Oriental Institute'],
        quiz: [
          {
            id: 'q-l1-3-a',
            kind: 'sign-type',
            glyphDisplay: '𓀀',
            question: {
              ar: 'ما وظيفة علامة الرجل الجالس (A1: 𓀀) في نهاية الأسماء والمهن المصرية؟',
              en: 'What is the role of the seated man sign (A1: 𓀀) at the end of male names and occupations?',
            },
            options: {
              ar: [
                'مُخصِّص دلالي صامت يحدد فئة الكلمة',
                'حرف علة يُنطق كالضمة',
                'علامة ثلاثية الصوت بمعنى «ملك»',
                'العدد 1000',
              ],
              en: [
                'A silent determinative classifying the word’s semantic category',
                'A vowel pronounced "u"',
                'A triliteral sign meaning "king"',
                'The numeral 1,000',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: 'توضع علامة A1 في نهاية الكلمات الدالة على الرجال أو المهن أو الضمير لتحديد الفئة الدلالية دون نطق إضافي.',
              en: 'A1 acts as a silent semantic determinative classifying male nouns and human roles.',
            },
            source: 'Gardiner, Egyptian Grammar, Sign List A1',
          },
          {
            id: 'q-l1-3-b',
            kind: 'meaning',
            question: {
              ar: 'هل تُكتب حروف العلة القصيرة (الفتحة والضمة والكسرة) عادةً في الكتابة الهيروغليفية؟',
              en: 'Were short vowels typically written out in Ancient Egyptian hieroglyphs?',
            },
            options: {
              ar: [
                'لا، تركز الهيروغليفية على الحروف الساكنة مثل العربية غير المشكولة',
                'نعم، كل كلمة تحتوي على علامات خاصة لكل فتحة وضمة',
                'تُكتب الحركات فقط في عصر البطالمة',
                'لم تكن اللغة المصرية تحتوي على حروف علة في النطق',
              ],
              en: [
                'No, hieroglyphs generally wrote consonants only, much like unvocalized Arabic',
                'Yes, every single vowel was always marked',
                'Only during the Ptolemaic Period',
                'Spoken Egyptian had no vowels at all',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: 'المتحدثون كانوا ينطقون الحروف المتحركة بطبيعتهم، أما الكتابة فسجلت البنية الساكنة (والأنصاف الصائتة) تاركةً التشكيل للخبرة اللغوية.',
              en: 'Ancient speakers pronounced vowels naturally, while the script recorded consonantal skeletons.',
            },
            source: 'Allen, Middle Egyptian, §2.2',
          },
        ],
      },
    ],
    finalExam: [
      {
        id: 'fe-l1-1',
        kind: 'inscription-analysis',
        glyphDisplay: '𓅭𓇳',
        question: {
          ar: 'في نقش يحمل طائر البطة (𓅭) متجهًا إلى اليمين ثم قرص الشمس (𓇳)، من أي جهة تبدأ القراءة؟',
          en: 'In an inscription where the pintail duck (𓅭) faces RIGHT followed by the sun disk (𓇳), which side do you read from?',
        },
        options: {
          ar: ['من اليمين إلى اليسار', 'من اليسار إلى اليمين', 'من الأسفل للأعلى', 'قرص الشمس أولًا مهما كان الاتجاه'],
          en: ['From right to left', 'From left to right', 'From bottom to top', 'The sun disk always goes first regardless of edge'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'القاعدة البصرية في الهيروغليفية أننا نقرأ باتجاه نظر الطائر؛ فبما أنه ينظر لليمين تبدأ القراءة من اليمين.',
          en: 'Living figures face the start of the text; facing right means reading right-to-left.',
        },
        source: 'Gardiner, §18',
      },
      {
        id: 'fe-l1-2',
        kind: 'sign-type',
        glyphDisplay: '𓊪𓏏𓇯',
        question: {
          ar: 'في كلمة «بت» (𓊪𓏏𓇯 = سماء)، ما نوع العلامة الأخيرة 𓇯؟',
          en: 'In the word pt (𓊪𓏏𓇯 = sky), what is the function of the final sign 𓇯?',
        },
        options: {
          ar: ['مُخصِّص دلالي صامت (Determinative)', 'متمم صوتي لـ p', 'علامة ثلاثية الصوت', 'رقم حسابي'],
          en: ['Silent determinative', 'Phonetic complement for p', 'Triliteral sound sign', 'Numeral'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'النطق أُعطي بـ p (𓊪) و t (𓏏)، بينما جاءت علامة السماء 𓇯 في النهاية كمُخصِّص يثبّت المعنى دون نطق.',
          en: 'The sounds p and t are spelled out first; the final sky sign is a silent determinative.',
        },
        source: 'Allen, Middle Egyptian, §1.6',
      },
      {
        id: 'fe-l1-3',
        kind: 'meaning',
        question: {
          ar: 'ماذا يعني وجود الشرطة الرأسية (Z1: 𓏺) بعد علامة بيت (𓉐) في كلمة 𓉐𓏺؟',
          en: 'What does the single vertical stroke Z1 (𓏺) indicate after the house plan 𓉐 in 𓉐𓏺?',
        },
        options: {
          ar: [
            'ينبه القارئ إلى أن العلامة هنا تُقرأ ككلمة ومعنى كامل (البيت نفسه)',
            'يضاعف الكلمة للجمع',
            'يمثل حرف التاء المؤنثة',
            'يعني أن العلامة لا تُقرأ مطلقًا',
          ],
          en: [
            'Marks the sign as an ideogram denoting the object itself ("house")',
            'Marks plural number',
            'Represents feminine "-t"',
            'Means the sign is deleted',
          ],
        },
        correctIndex: 0,
        explanation: {
          ar: 'الشرطة الرأسية Z1 تشير إلى أن العلامة تعمل هنا كرمز للمعنى المباشر (Ideogram) وليس مجرد قيمة صوتية عابرة.',
          en: 'Stroke Z1 flags a sign as an ideogram representing the very object depicted.',
        },
        source: 'Gardiner, Sign List Z1 & §25',
      },
      {
        id: 'fe-l1-4',
        kind: 'phonetic',
        glyphDisplay: '𓈖',
        question: {
          ar: 'ما الصوت التقريبي لعلامة موجة الماء (N35: 𓈖)؟',
          en: 'What phonetic value does the water ripple sign (N35: 𓈖) carry?',
        },
        options: {
          ar: ['n (نون)', 'm (ميم)', 'r (راء)', 'b (باء)'],
          en: ['n', 'm', 'r', 'b'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'موجة الماء (N35) تمثل حرف النون (n)، وتعمل أيضًا حرف جر بمعنى «لـ / إلى».',
          en: 'Water ripple N35 represents the consonant "n" and also serves as the dative preposition "to/for".',
        },
        source: 'Gardiner, Sign List N35',
      },
    ],
  },
  {
    id: 'level-2',
    order: 2,
    title: { ar: 'المستوى الثاني: تعلم العلامات', en: 'Level 2: Master the Signs' },
    subtitle: { ar: 'الأحاديات والثنائيات والثلاثيات والأرقام', en: 'Uniliterals, Biliterals, Triliterals & Numerals' },
    description: {
      ar: 'أتقن «الأبجدية الصوتية» المصرية (الأحاديات)، ثم انتقل إلى العلامات الثنائية والثلاثية وكيف تحفظ المتممات الصوتية قراءتها الصحيحة.',
      en: 'Master core uniliteral consonants, biliteral and triliteral signs, phonetic complements, and Egyptian numerals.',
    },
    badgeId: 'phonetic-keeper',
    badgeName: { ar: 'حافظ العلامات', en: 'Keeper of Signs' },
    coverPhoto: '/era-photos/middle-kingdom/02-white-chapel-karnak.jpg',
    lessons: [
      {
        id: 'l2-uniliterals',
        levelId: 'level-2',
        order: 1,
        title: { ar: 'العلامات أحادية الصوت (الأبجدية الصوتية)', en: 'Uniliteral Signs (Single Consonants)' },
        durationMinutes: 8,
        summary: {
          ar: 'تمتلك المصرية القديمة مجموعة من ~24 علامة أحادية الصوت تمثل كل منها حرفًا ساكنًا واحدًا، وتتشابه مخارجها كثيرًا مع اللغة العربية.',
          en: 'Egyptian uses roughly 24 uniliteral signs, each encoding one consonant—many matching Arabic articulation closely (such as ع, ح, خ, ق).',
        },
        keyPoints: [
          {
            ar: 'العلامات الحلقية والأمامية تتقارب بوضوح مع العربية: 𓂝 (ع)، 𓎛 (ح)، 𓐍 (خ)، 𓈎 (ق).',
            en: 'Afroasiatic roots give Egyptian consonants clear parallels in Arabic: 𓂝 (ꜥ / ع), 𓎛 (ḥ / ح), 𓐍 (ḫ / خ), 𓈎 (q / ق).',
          },
          {
            ar: 'علامات الطيور والحيوانات تتكرر كثيرًا: 𓄿 (أ)، 𓅱 (و)، 𓅓 (م)، 𓆑 (ف)، 𓆓 (ج/دج).',
            en: 'Common animal uniliterals include 𓄿 (ꜣ), 𓅱 (w), 𓅓 (m), 𓆑 (f), and 𓆓 (ḏ).',
          },
          {
            ar: 'معرفة هذه الأحاديات هي مفتاح قراءة أي متمم صوتي في الكلمات المصرية.',
            en: 'Knowing these uniliterals unlocks phonetic complements across all longer words.',
          },
        ],
        signIds: ['g1', 'm17', 'd36', 'g43', 'd58', 'q3', 'i9', 'g17', 'n35', 'd21', 'v28', 'aa1', 's29', 'x1'],
        examples: [
          {
            glyphs: '𓂋𓈖',
            gardinerCodes: ['D21', 'N35'],
            transliteration: 'rn',
            literalMeaning: { ar: 'اسم', en: 'Name' },
            contextualMeaning: { ar: 'تهجئة صوتية خالصة: ر (𓂋) + ن (𓈖)', en: 'Pure phonetic spelling: r (𓂋) + n (𓈖)' },
            note: {
              ar: 'كلمة «رن» تعني الاسم؛ وقد اعتبر المصري بقاء اسمه منقوشًا شرطًا لاستمرار وجوده.',
              en: 'rn means "name"—preserving one’s name in stone was essential to memory and afterlife.',
            },
          },
        ],
        artifactPhoto: '/era-photos/old-kingdom/07-pyramid-of-unas.jpg',
        artifactCaption: {
          ar: 'وضوح الحفر الغائر للحروف الصوتية الأحادية في نصوص هرم أوناس',
          en: 'Crisply carved uniliteral signs in the Pyramid of Unas',
        },
        sources: ['Gardiner, Egyptian Grammar, §27 (Table of Uniliterals)', 'Allen, Middle Egyptian, Lesson 2'],
        quiz: [
          {
            id: 'q-l2-1-a',
            kind: 'phonetic',
            glyphDisplay: '𓂝',
            question: {
              ar: 'ما الصوت الذي تمثله علامة الساعد (D36: 𓂝)؟',
              en: 'Which consonant sound does the forearm sign (D36: 𓂝) represent?',
            },
            options: {
              ar: ['ع (ꜥ / ayin)', 'ف (f)', 'م (m)', 'ت (t)'],
              en: ['ꜥ (ayin)', 'f', 'm', 't'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'الساعد D36 يمثل حرف العين الحلقية (ꜥ) كما في «عنخ» و«رع».',
              en: 'Forearm D36 represents the pharyngeal consonant ꜥ (Arabic ‘ayn), as in ꜥnḫ and rꜥ.',
            },
            source: 'Gardiner, Sign List D36',
          },
          {
            id: 'q-l2-1-b',
            kind: 'phonetic',
            glyphDisplay: '𓆑',
            question: {
              ar: 'أي حرف ساكن تمثله الأفعى المقرنة (I9: 𓆑)؟',
              en: 'Which consonant is encoded by the horned viper (I9: 𓆑)?',
            },
            options: {
              ar: ['f (فاء)', 's (سين)', 'n (نون)', 'b (باء)'],
              en: ['f', 's', 'n', 'b'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'الأفعى المقرنة I9 تمثل حرف الفاء (f) وتعمل كذلك ضمير غائب مذكر «ـه».',
              en: 'Horned viper I9 encodes "f" and is the 3rd-person masculine suffix pronoun.',
            },
            source: 'Gardiner, Sign List I9',
          },
        ],
      },
      {
        id: 'l2-biliterals',
        levelId: 'level-2',
        order: 2,
        title: { ar: 'العلامات ثنائية الصوت والمتممات الصوتية', en: 'Biliterals & Phonetic Complements' },
        durationMinutes: 7,
        summary: {
          ar: 'العلامة الثنائية تحمل صوتين معًا (مثل pr 𓉐 أو mn 𓏠)، وغالبًا يُكتب بعدها الحرف الثاني لتأكيد النطق دون تكراره!',
          en: 'Biliteral signs carry two consonants at once (like pr 𓉐), often reinforced by writing the second consonant after them without doubling the sound.',
        },
        keyPoints: [
          {
            ar: 'مثال واضح: علامة البيت 𓉐 قيمتها «بر» (pr). عند كتابة 𓉐𓂋 لا تُقرأ «بر-ر» بل تُقرأ «بر» فقط، فحرف الراء 𓂋 هنا مجرد «متمم صوتي» (Phonetic Complement).',
            en: 'Example: house plan 𓉐 = pr. Writing 𓉐𓂋 still reads "pr", NOT "prr"; 𓂋 acts purely as a phonetic complement.',
          },
          {
            ar: 'من أشهر الثنائيات: 𓉐 (pr بيت/يخرج)، 𓅭 (zꜣ/sꜣ ابن)، 𓌸 (mr محبوب)، 𓌷 (mꜣꜥ حق/صدق)، 𓇓 (nsw ملك).',
            en: 'Essential biliterals: 𓉐 (pr), 𓅭 (sꜣ), 𓌸 (mr), 𓌷 (mꜣꜥ), and 𓇓 (nsw).',
          },
        ],
        signIds: ['o1', 'g39', 'u7', 'aa11', 'm23'],
        examples: [
          {
            glyphs: '𓉐𓂋𓂻',
            gardinerCodes: ['O1', 'D21', 'D54'],
            transliteration: 'prj',
            literalMeaning: { ar: 'يخرج', en: 'To go forth / come out' },
            contextualMeaning: { ar: '𓉐 (pr) + 𓂋 (متمم r) + 𓂻 (مخصّص الحركة)', en: 'pr (biliteral) + r (complement) + walking legs (determinative)' },
            note: {
              ar: 'انظر كيف تحولت علامة «البيت» إلى فعل «يخرج» بمجرد إضافة مخصّص الساقين الماشيتين 𓂻!',
              en: 'Adding the walking-legs determinative shifts the biliteral root pr from "house" to the verb "go forth".',
            },
          },
        ],
        artifactPhoto: '/museum-photos/hatshepsut-cairo.jpg',
        artifactCaption: {
          ar: 'المتممات الصوتية تساعد القارئ على نطق الألقاب الملكية بدقة تامة',
          en: 'Phonetic complements help clarify royal titles across statues and reliefs',
        },
        sources: ['James P. Allen, Middle Egyptian, Lesson 3 (Biliteral Signs)', 'Gardiner, §30'],
        quiz: [
          {
            id: 'q-l2-2-a',
            kind: 'complete-word',
            glyphDisplay: '𓉐 _ 𓂻',
            question: {
              ar: 'عند كتابة الفعل «بري» (يخرج = prj) بالعلامة 𓉐، أي متمم صوتي يُكتب لتأكيد الحرف الثاني (r)؟',
              en: 'In spelling prj ("to go forth") with biliteral 𓉐 (pr), which uniliteral confirms the "r" as a phonetic complement?',
            },
            options: {
              ar: ['𓂋 (D21 — الفم)', '𓅓 (G17 — البومة)', '𓈖 (N35 — الماء)', '𓃀 (D58 — القدم)'],
              en: ['𓂋 (D21 — Mouth)', '𓅓 (G17 — Owl)', '𓈖 (N35 — Water)', '𓃀 (D58 — Foot)'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'تُكتب 𓉐 متبوعةً بـ 𓂋 (r) كمتمم صوتي دون تكرار الراء في النطق، ثم مخصّص المشي 𓂻.',
              en: '𓉐 (pr) takes 𓂋 (r) as its phonetic complement without pronouncing a double r.',
            },
            source: 'Allen, Middle Egyptian, §3.3',
          },
          {
            id: 'q-l2-2-b',
            kind: 'meaning',
            glyphDisplay: '𓌸',
            question: {
              ar: 'ما القيمة الصوتية ومعنى العلامة الثنائية U7 (𓌸 — الفأس الزراعية)؟',
              en: 'What is the reading and meaning of biliteral U7 (𓌸 — hoe)?',
            },
            options: {
              ar: ['mr — يُحب / محبوب', 'pr — بيت', 'nsw — ملك', 'ḏt — أبدية'],
              en: ['mr — love / beloved', 'pr — house', 'nsw — king', 'ḏt — eternity'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'الفأس الزراعية U7 قيمتها الصوتية mr وتدل على المحبة (كما في مري آمون).',
              en: 'U7 reads mr ("love/beloved"), common in epithets like mrj-jmn.',
            },
            source: 'Gardiner, Sign List U7',
          },
        ],
      },
      {
        id: 'l2-triliterals-numerals',
        levelId: 'level-2',
        order: 3,
        title: { ar: 'العلامات ثلاثية الصوت ونظام الأرقام العشري', en: 'Triliteral Signs & Egyptian Numerals' },
        durationMinutes: 7,
        summary: {
          ar: 'العلامات الثلاثية تختصر ثلاثة حروف ساكنة في رمز واحد شهير (مثل 𓋹 عنخ، 𓄤 نفر، 𓆣 خبر، 𓊵 حتب)، بينما يعتمد نظام العد على جمع قوى العشرة.',
          en: 'Triliterals encode three consonants in one iconic sign (𓋹 ꜥnḫ, 𓄤 nfr, 𓆣 ḫpr, 𓊵 ḥtp), while Egyptian numerals add powers of ten.',
        },
        keyPoints: [
          {
            ar: 'عند كتابة 𓊵𓏏𓊪 تُقرأ الكلمة «حتب» (ḥtp) فقط؛ لأن 𓏏 (t) و𓊪 (p) هما متممان صوتيان لحرفَي العلامة الثلاثية الأخيرَين.',
            en: 'Writing 𓊵𓏏𓊪 still reads "ḥtp" because t (𓏏) and p (𓊪) simply spell out the final two consonants of 𓊵.',
          },
          {
            ar: 'نظام الأرقام المصري عشري غير موضعي: 1 = 𓏺 (شرطة)، 10 = 𓎆 (عقال)، 100 = 𓍢 (حبل ملفوف)، 1000 = 𓆼 (لوتس).',
            en: 'Decimal additive system: 1 = 𓏺 (stroke), 10 = 𓎆 (hobble), 100 = 𓍢 (coil of rope), 1,000 = 𓆼 (lotus).',
          },
        ],
        signIds: ['s34', 'f35', 'l1', 'r4', 'z1', 'v20', 'v1', 'm12'],
        examples: [
          {
            glyphs: '𓆼𓍢𓎆𓏺',
            gardinerCodes: ['M12', 'V1', 'V20', 'Z1'],
            transliteration: '1111',
            literalMeaning: { ar: '١٠٠٠ + ١٠٠ + ١٠ + ١', en: '1,000 + 100 + 10 + 1' },
            contextualMeaning: { ar: 'العدد ١١١١ (بالنظام العشري الجمعي)', en: 'The number 1,111 in additive Egyptian numerals' },
            note: {
              ar: 'الأرقام الأكبر تأتي أولًا في اتجاه القراءة، ولا يحتاج النظام إلى صفر (لعدم وجود خانات مكانية).',
              en: 'Larger powers come first in reading direction; no zero symbol is needed in an additive system.',
            },
          },
        ],
        artifactPhoto: '/museum-photos/tut-shrine-cairo.jpg',
        artifactCaption: {
          ar: 'الرموز الثلاثية المقدسة مثل عنخ 𓋹 ونفر 𓄤 وحتب 𓊵 تزين مقاصير توت عنخ آمون',
          en: 'Iconic triliterals 𓋹, 𓄤, and 𓊵 engraved across Tutankhamun’s gilded shrine',
        },
        sources: ['Gardiner, Egyptian Grammar, §§33, 259', 'Rhind Mathematical Papyrus (British Museum)'],
        quiz: [
          {
            id: 'q-l2-3-a',
            kind: 'phonetic',
            glyphDisplay: '𓊵𓏏𓊪',
            question: {
              ar: 'كيف تُقرأ مجموعة العلامات 𓊵𓏏𓊪 قراءة علمية صحيحة؟',
              en: 'How is the glyph group 𓊵𓏏𓊪 correctly transliterated?',
            },
            options: {
              ar: ['ḥtp (حتب — دون تكرار التاء والباء)', 'ḥtp-t-p', 'nfr-t-p', 'ꜥnḫ-t-p'],
              en: ['ḥtp (without doubling t or p)', 'ḥtptp', 'nfrtp', 'ꜥnḫtp'],
            },
            correctIndex: 0,
            explanation: {
              ar: '𓊵 علامة ثلاثية قيمتها ḥtp، وتأتي 𓏏 (t) و𓊪 (p) بعدها كمتممات صوتية تؤكد آخر حرفين ولا تضيفهما.',
              en: '𓊵 is already the triliteral ḥtp; t (𓏏) and p (𓊪) are silent phonetic complements confirming its ending.',
            },
            source: 'Allen, Middle Egyptian, §3.4',
          },
          {
            id: 'q-l2-3-b',
            kind: 'meaning',
            glyphDisplay: '𓆼𓎆𓎆𓏺',
            question: {
              ar: 'ما القيمة العددية للرمز الرقمي 𓆼𓎆𓎆𓏺؟',
              en: 'What numeric value does 𓆼𓎆𓎆𓏺 represent?',
            },
            options: {
              ar: ['١٠٢١ (1021)', '١٢١ (121)', '٢٠١١ (2011)', '١٠٠٢١ (10021)'],
              en: ['1,021', '121', '2,011', '10,021'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'زهرة اللوتس 𓆼 = 1000، وكل عقال 𓎆 = 10 (×2 = 20)، والشرطة 𓏺 = 1؛ المجموع 1021.',
              en: 'Lotus 𓆼 = 1,000, two hobbles 𓎆𓎆 = 20, one stroke 𓏺 = 1; total = 1,021.',
            },
            source: 'Gardiner, Egyptian Grammar, §259',
          },
        ],
      },
    ],
    finalExam: [
      {
        id: 'fe-l2-1',
        kind: 'phonetic',
        glyphDisplay: '𓎛',
        question: {
          ar: 'أي حرف عربي يقابل العلامة أحادية الصوت V28 (𓎛 — فتيل الكتان)؟',
          en: 'Which consonant sound is represented by the twisted flax sign V28 (𓎛)?',
        },
        options: {
          ar: ['ح (ḥ الحلقية)', 'س (s)', 'خ (ḫ)', 'ن (n)'],
          en: ['ḥ (pharyngeal h)', 's', 'ḫ', 'n'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'فتيل الكتان V28 يمثل صوت الحاء الحلقية (ḥ) كما في «حتب» (ḥtp).',
          en: 'Twisted flax V28 encodes pharyngeal ḥ as in ḥtp.',
        },
        source: 'Gardiner, Sign List V28',
      },
      {
        id: 'fe-l2-2',
        kind: 'sign-type',
        glyphDisplay: '𓆣',
        question: {
          ar: 'ما تصنيف وقراءة علامة الجُعل (L1: 𓆣)؟',
          en: 'What is the classification and reading of the scarab beetle sign (L1: 𓆣)?',
        },
        options: {
          ar: ['علامة ثلاثية الصوت — ḫpr (خبر: يصير/يتحول)', 'علامة أحادية — k', 'مُخصِّص صامت للطيور', 'العدد ١٠٠'],
          en: ['Triliteral sign — ḫpr ("come into being")', 'Uniliteral — k', 'Silent bird determinative', 'Numeral 100'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'الجُعل L1 علامة ثلاثية الصوت تُنطق ḫpr وترتبط بمفاهيم الخلق والتحول وتكوين أسماء التتويج الملكية.',
          en: 'Scarab L1 is the triliteral ḫpr ("transform/manifest"), central to royal throne names.',
        },
        source: 'Gardiner, Sign List L1',
      },
      {
        id: 'fe-l2-3',
        kind: 'complete-word',
        glyphDisplay: '𓋹 _ 𓐍',
        question: {
          ar: 'لإكمال الكتابة التقليدية لكلمة «عنخ» (𓋹 _ 𓐍)، ما المتمم الصوتي الناقص بين العلامتين؟',
          en: 'To complete the traditional spelling of ꜥnḫ (𓋹 _ 𓐍 = life), which phonetic complement is missing?',
        },
        options: {
          ar: ['𓈖 (N35 — n)', '𓂋 (D21 — r)', '𓅱 (G43 — w)', '𓃀 (D58 — b)'],
          en: ['𓈖 (N35 — n)', '𓂋 (D21 — r)', '𓅱 (G43 — w)', '𓃀 (D58 — b)'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'الكلمة الثلاثية ꜥnḫ تأخذ متممَيها الأخيرين n (𓈖) وḫ (𓐍) فتُكتب عادةً: 𓋹𓈖𓐍.',
          en: 'Triliteral ꜥnḫ is regularly written with its complements n (𓈖) and ḫ (𓐍): 𓋹𓈖𓐍.',
        },
        source: 'Allen, Middle Egyptian, Lesson 3',
      },
      {
        id: 'fe-l2-4',
        kind: 'meaning',
        glyphDisplay: '𓍢𓍢𓎆',
        question: {
          ar: 'كم تساوي القيمة العددية لـ 𓍢𓍢𓎆؟',
          en: 'What number is written as 𓍢𓍢𓎆?',
        },
        options: {
          ar: ['٢١٠ (210)', '٢١ (21)', '١٢٠ (120)', '٢٠١٠ (2010)'],
          en: ['210', '21', '120', '2,010'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'كل لفة حبل 𓍢 = 100 (×2 = 200) والعقال 𓎆 = 10، فيكون المجموع 210.',
          en: 'Two coils of rope (2 × 100 = 200) plus one hobble (10) equals 210.',
        },
        source: 'Gardiner, §259',
      },
    ],
  },
  {
    id: 'level-3',
    order: 3,
    title: { ar: 'المستوى الثالث: تكوين الكلمات', en: 'Level 3: Word Building & Phrases' },
    subtitle: { ar: 'التركيب الصوتي، التأنيث، والضمائر المتصلة', en: 'Word Assembly, Feminine Nouns & Suffix Pronouns' },
    description: {
      ar: 'ادمج العلامات لتكوين كلمات مصرية حقيقية موثقة، وأضف تاء التأنيث والضمائر المتصلة وصِغ جملًا وعبارات بسيطة.',
      en: 'Assemble authentic Egyptian words from phonetic roots, complements, and determinatives, and construct simple phrases.',
    },
    badgeId: 'word-architect',
    badgeName: { ar: 'بنّاء الكلمات', en: 'Word Architect' },
    coverPhoto: '/museum-photos/papyrus-cairo.jpg',
    lessons: [
      {
        id: 'l3-word-assembly',
        levelId: 'level-3',
        order: 1,
        title: { ar: 'بنية الكلمة المصرية: الجذر + المتمم + المخصّص', en: 'Anatomy of an Egyptian Word' },
        durationMinutes: 7,
        summary: {
          ar: 'تتبع معظم الكلمات المصرية نمطًا ثابتًا: العلامة الصوتية الأساسية ← المتمم الصوتي ← المُخصِّص الدلالي.',
          en: 'Most Egyptian words follow a clean sequence: phonetic core -> phonetic complement(s) -> silent determinative.',
        },
        keyPoints: [
          {
            ar: 'عند رؤية كلمة غير مألوفة: افصل أولًا العلامات الصوتية في البداية، وتجاهل تكرار المتمم الصوتي، ثم استخدم المخصّص الأخير لتحديد المجال الدلالي (ماء، إنسان، بناء، حركة، زمن).',
            en: 'When decoding a word: read the leading phonetics, merge phonetic complements, and check the final determinative for semantic domain.',
          },
          {
            ar: 'من أوائل الكلمات التي يقرأها الدارس بسهولة: 𓉐𓏺 (pr بيت)، 𓂋𓈖 (rn اسم)، 𓅓𓅱𓈗 (mw ماء)، 𓄤𓆑𓂋 (nfr جميل/صالح)، 𓌷𓂝𓏏 (mꜣꜥt حق/عدل).',
            en: 'Core words to recognize instantly: pr (house), rn (name), mw (water), nfr (good), and mꜣꜥt (truth/order).',
          },
        ],
        signIds: ['o1', 'n35', 'd21', 'n35a', 'f35', 'aa11'],
        examples: [
          {
            glyphs: '𓄤𓆑𓂋',
            gardinerCodes: ['F35', 'I9', 'D21'],
            transliteration: 'nfr',
            literalMeaning: { ar: 'حسن / جميل / تام', en: 'Good / Beautiful' },
            contextualMeaning: { ar: '𓄤 (nfr) + 𓆑 (f) + 𓂋 (r)', en: 'nfr triliteral + f + r complements' },
            note: {
              ar: 'هذه هي الكتابة القياسية الأكثر شيوعًا لكلمة «نفر» في جميع عصور اللغة المصرية.',
              en: 'Standard orthography for nfr across Old and Middle Egyptian.',
            },
          },
        ],
        artifactPhoto: '/era-photos/middle-kingdom/05-sithathoryunet-pectoral.jpg',
        artifactCaption: {
          ar: 'تركيب العلامات داخل الحلي الملكية يجمع التوازن الجمالي والصوتي',
          en: 'Royal jewelry integrates phonetic word assembly with heraldic balance',
        },
        sources: ['James P. Allen, Middle Egyptian, Lesson 3 & Vocabulary', 'Thesaurus Linguae Aegyptiae'],
        quiz: [
          {
            id: 'q-l3-1-a',
            kind: 'complete-word',
            glyphDisplay: '𓂋 _',
            question: {
              ar: 'أكمل كتابة كلمة «رن» (اسم = rn) بعد علامة الفم 𓂋:',
              en: 'Complete the Egyptian word rn ("name") after the mouth sign 𓂋:',
            },
            options: {
              ar: ['𓈖 (N35 — موجة الماء)', '𓄿 (G1 — الرخمة)', '𓋹 (S34 — عنخ)', '𓊹 (R8 — نتر)'],
              en: ['𓈖 (N35 — Water ripple)', '𓄿 (G1 — Vulture)', '𓋹 (S34 — Ankh)', '𓊹 (R8 — Netjer)'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'كلمة «رن» تُكتب صوتيًا: ر (𓂋) + ن (𓈖).',
              en: 'rn ("name") is spelled phonetically: r (𓂋) + n (𓈖).',
            },
            source: 'Allen, Middle Egyptian, Vocabulary',
          },
          {
            id: 'q-l3-1-b',
            kind: 'meaning',
            glyphDisplay: '𓅓𓅱𓈗',
            question: {
              ar: 'ما معنى الكلمة 𓅓𓅱𓈗 (mw)؟',
              en: 'What does the Egyptian word 𓅓𓅱𓈗 (mw) mean?',
            },
            options: {
              ar: ['ماء', 'جبل', 'ذهب', 'قصر'],
              en: ['Water', 'Mountain', 'Gold', 'Palace'],
            },
            correctIndex: 0,
            explanation: {
              ar: '𓅓 (m) + 𓅱 (w) + مخصّص أمواج الماء الثلاث 𓈗 تعني «ماء» (mw).',
              en: 'm + w followed by three water ripples N35A means "water" (mw).',
            },
            source: 'Gardiner, Sign List N35A',
          },
        ],
      },
      {
        id: 'l3-suffix-phrases',
        levelId: 'level-3',
        order: 2,
        title: { ar: 'التأنيث والضمائر المتصلة والعبارات القصيرة', en: 'Feminine Nouns, Suffix Pronouns & Phrases' },
        durationMinutes: 7,
        summary: {
          ar: 'تتصل الضمائر بنهاية الاسم للتعبير عن الملكية تمامًا مثل العربية: بيتُه (pr.f)، اسمُك (rn.k).',
          en: 'Suffix pronouns attach directly to nouns for possession—just like Arabic—and feminine nouns take -t (𓏏).',
        },
        keyPoints: [
          {
            ar: 'تاء التأنيث 𓏏 (t): مثل sꜣ (ابن 𓅭) ← sꜣt (ابنة 𓅭𓏏)؛ nṯr (إله 𓊹) ← nṯrt (إلهة 𓊹𓏏).',
            en: 'Feminine marker -t (𓏏): sꜣ ("son") becomes sꜣt ("daughter"); nṯr ("god") becomes nṯrt ("goddess").',
          },
          {
            ar: 'أهم الضمائر المتصلة: ـي 𓇋𓀀 (-j للمتكلم)، ـك 𓎡 (-k للمخاطب)، ـه 𓆑 (-f للغائب المذكر)، ـها 𓋴 (-s للغائبة المؤنثة).',
            en: 'Key suffix pronouns: -j 𓇋𓀀 (my), -k 𓎡 (your m.), -f 𓆑 (his), -s 𓋴 (her).',
          },
          {
            ar: 'تكوين عبارة اسمية/جرية بسيطة: «في بيته» = m pr.f (𓅓 𓉐𓏺𓆑)؛ «بسلام» = m ḥtp (𓅓 𓊵𓏏𓊪).',
            en: 'Simple prepositional phrases: m pr.f ("in his house"), m ḥtp ("in peace").',
          },
        ],
        signIds: ['x1', 'i9', 'v31', 'g17', 's29', 'o1'],
        examples: [
          {
            glyphs: '𓉐𓏺𓆑',
            gardinerCodes: ['O1', 'Z1', 'I9'],
            transliteration: 'pr.f',
            literalMeaning: { ar: 'بيتُه (بيت + هو)', en: 'His house' },
            contextualMeaning: { ar: 'نسبة الملكية بالضمير المتصل 𓆑 (-f)', en: 'Possession via 3rd-person masc. suffix -f' },
            note: {
              ar: 'لاحظ التوافق اللافت مع التركيب العربي في الضمائر المتصلة بالأسماء.',
              en: 'A clear Afroasiatic structural parallel to Arabic suffix pronouns.',
            },
          },
          {
            glyphs: '𓅓𓊵𓏏𓊪',
            gardinerCodes: ['G17', 'R4', 'X1', 'Q3'],
            transliteration: 'm ḥtp',
            literalMeaning: { ar: 'في سلام', en: 'In peace' },
            contextualMeaning: { ar: 'تعبير ترحيبي أو ختامي مشهور في النقوش', en: 'Classic greeting and funerary blessing phrase' },
            note: {
              ar: '«إي م حتب» (مقدم بسلام) أصل الاسم الشهير «إمحوتب».',
              en: 'The famous name Imhotep (jj-m-ḥtp) literally means "He who comes in peace".',
            },
          },
        ],
        artifactPhoto: '/era-photos/old-kingdom/02-djoser-step-pyramid.jpg',
        artifactCaption: {
          ar: 'مجموعة سقارة الهرمية التي صممها المهندس الحكيم إمحوتب («الذي يأتي بسلام»)',
          en: 'Step Pyramid complex at Saqqara designed by Imhotep ("He who comes in peace")',
        },
        sources: ['James P. Allen, Middle Egyptian, Lessons 4–5', 'Gardiner, §§34, 38'],
        quiz: [
          {
            id: 'q-l3-2-a',
            kind: 'meaning',
            glyphDisplay: '𓉐𓏺𓆑',
            question: {
              ar: 'ماذا تعني العبارة 𓉐𓏺𓆑 (pr.f)؟',
              en: 'What does the phrase 𓉐𓏺𓆑 (pr.f) mean?',
            },
            options: {
              ar: ['بيتُه', 'بيتي أنا', 'اسمه', 'ملِكهم'],
              en: ['His house', 'My house', 'His name', 'Their king'],
            },
            correctIndex: 0,
            explanation: {
              ar: '𓉐𓏺 تعني «بيت» (pr) والضمير المتصل 𓆑 (-f) يعني «هو»، فيكون المعنى «بيتُه».',
              en: '𓉐𓏺 = house (pr), and suffix 𓆑 (-f) = his, yielding "his house".',
            },
            source: 'Allen, Middle Egyptian, §5.2',
          },
          {
            id: 'q-l3-2-b',
            kind: 'complete-word',
            glyphDisplay: '𓅭 _',
            question: {
              ar: 'بما أن 𓅭 (zꜣ) تعني «ابن»، أي علامة تضيفها لتحويلها إلى «ابنة» (zꜣt)؟',
              en: 'Since 𓅭 (sꜣ) means "son", which sign is added to form "daughter" (sꜣt)?',
            },
            options: {
              ar: ['𓏏 (X1 — تاء التأنيث)', '𓅱 (G43 — w)', '𓂋 (D21 — r)', '𓎡 (V31 — k)'],
              en: ['𓏏 (X1 — feminine -t)', '𓅱 (G43 — w)', '𓂋 (D21 — r)', '𓎡 (V31 — k)'],
            },
            correctIndex: 0,
            explanation: {
              ar: 'العلامة X1 (𓏏) هي علامة التأنيث الأساسية في الأسماء والصفات المصرية.',
              en: 'Bread loaf X1 (𓏏) marks grammatical feminine nouns and adjectives.',
            },
            source: 'Gardiner, §26',
          },
        ],
      },
    ],
    finalExam: [
      {
        id: 'fe-l3-1',
        kind: 'meaning',
        glyphDisplay: '𓂋𓈖𓎡',
        question: {
          ar: 'حلل العبارة 𓂋𓈖𓎡 (rn.k) إلى معناها الصحيح:',
          en: 'Translate the phrase 𓂋𓈖𓎡 (rn.k):',
        },
        options: {
          ar: ['اسمُك (للمخاطب المذكر)', 'اسمه', 'بيتُك', 'صحتُها'],
          en: ['Your name (masculine)', 'His name', 'Your house', 'Her health'],
        },
        correctIndex: 0,
        explanation: {
          ar: '𓂋𓈖 = rn (اسم)، والضمير المتصل 𓎡 = -k (كاف المخاطب المذكر)، فتكون الترجمة «اسمُك».',
          en: 'rn (name) + 2nd-person masculine suffix -k = "your name".',
        },
        source: 'Allen, Middle Egyptian, Lesson 5',
      },
      {
        id: 'fe-l3-2',
        kind: 'complete-word',
        glyphDisplay: '𓌷𓂝 _',
        question: {
          ar: 'لإكمال كلمة «ماعت» (الحق والعدل والنظام = mꜣꜥt)، أي علامة تكمل النهاية المؤنثة 𓌷𓂝 _؟',
          en: 'To complete mꜣꜥt ("Truth/Cosmic Order"), which sign provides the feminine ending in 𓌷𓂝 _?',
        },
        options: {
          ar: ['𓏏 (X1 — t)', '𓅓 (G17 — m)', '𓆑 (I9 — f)', '𓈖 (N35 — n)'],
          en: ['𓏏 (X1 — t)', '𓅓 (G17 — m)', '𓆑 (I9 — f)', '𓈖 (N35 — n)'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'كلمة mꜣꜥt اسم مؤنث ينتهي بتاء التأنيث 𓏏 (X1)، وغالبًا ما يُتبع بمخصّص ريشة الحقيقة 𓆄 أو الإلهة.',
          en: 'mꜣꜥt is a feminine noun ending in -t (𓏏).',
        },
        source: 'Gardiner, Sign List Aa11 & X1',
      },
      {
        id: 'fe-l3-3',
        kind: 'inscription-analysis',
        glyphDisplay: '𓅓𓊵𓏏𓊪',
        question: {
          ar: 'ماذا تعني الصيغة 𓅓𓊵𓏏𓊪 (m ḥtp) عند ختام المراسيم والرحلات؟',
          en: 'What does 𓅓𓊵𓏏𓊪 (m ḥtp) mean in inscriptions?',
        },
        options: {
          ar: ['بسلام / في سلام', 'في البيت', 'إلى السماء', 'ابن الشمس'],
          en: ['In peace', 'In the house', 'Toward the sky', 'Son of the sun'],
        },
        correctIndex: 0,
        explanation: {
          ar: '𓅓 حرف الجر (في/بـ) و𓊵𓏏𓊪 هي كلمة «حتب» (سلام/رضى).',
          en: 'Preposition m ("in") + noun ḥtp ("peace/satisfaction") = "in peace".',
        },
        source: 'Allen, Middle Egyptian, §8.2',
      },
      {
        id: 'fe-l3-4',
        kind: 'phonetic',
        glyphDisplay: '𓋴𓈖𓃀',
        question: {
          ar: 'ما القراءة الصوتية ومعنى الكلمة 𓋴𓈖𓃀؟',
          en: 'What is the reading and meaning of 𓋴𓈖𓃀?',
        },
        options: {
          ar: ['snb — صحة وعافية', 'rn — اسم', 'nb — سيد', 'pr — بيت'],
          en: ['snb — health / well-being', 'rn — name', 'nb — lord', 'pr — house'],
        },
        correctIndex: 0,
        explanation: {
          ar: '𓋴 (s) + 𓈖 (n) + 𓃀 (b) تكوّن كلمة snb وتعني الصحة والعافية.',
          en: 's + n + b spells snb ("health").',
        },
        source: 'Gardiner, Sign List S29',
      },
    ],
  },
  {
    id: 'level-4',
    order: 4,
    title: { ar: 'المستوى الرابع: قراءة النقوش والآثار', en: 'Level 4: Read Real Inscriptions' },
    subtitle: { ar: 'الخراطيش الملكية وصيغة القرابين ونقوش المعابد', en: 'Royal Cartouches, Offering Formula & Temple Walls' },
    description: {
      ar: 'طبّق ما تعلمته على نقوش أثرية حقيقية: اقرأ خراطيش خوفو وتحتمس الثالث وتوت عنخ آمون، وحلّل أشهر سطر في الفن الجنائزي المصري.',
      en: 'Apply your skills directly to real monuments: read the cartouches of Khufu, Thutmose III, and Tutankhamun, and decode the classic offering formula.',
    },
    badgeId: 'inscription-reader',
    badgeName: { ar: 'قارئ النقوش', en: 'Reader of Inscriptions' },
    coverPhoto: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
    lessons: [
      {
        id: 'l4-cartouches',
        levelId: 'level-4',
        order: 1,
        title: { ar: 'قراءة الخراطيش الملكية والألقاب الخمسة', en: 'Reading Royal Cartouches & Titles' },
        durationMinutes: 8,
        summary: {
          ar: 'الخرطوش (شنو 𓍷) هو حبل حماية دائري يحيط بأهم اسمين للملك: اسم التتويج (نسو-بيتي) واسم الميلاد (سا-رع).',
          en: 'The cartouche (šnw) is a protective loop of rope encircling the king’s two main names: throne name (nsw-bjtj) and birth name (sꜣ-rꜥ).',
        },
        keyPoints: [
          {
            ar: 'خوفو (𓐍𓅱𓆑𓅱 = ḫwfw): تهجئة صوتية واضحة بأربعة أحاديات: خ (𓐍) + و (𓅱) + ف (𓆑) + و (𓅱).',
            en: 'Khufu (ḫwfw): spelled purely with four uniliterals: ḫ (𓐍) + w (𓅱) + f (𓆑) + w (𓅱).',
          },
          {
            ar: 'تحتمس الثالث — اسم التتويج «من-خبر-رع» (𓇳𓏠𓈖𓆣): انتبه! يوضع قرص الشمس رع 𓇳 في أول الخرطوش تكريمًا لكنه يُنطق في النهاية: من-خبر-رع.',
            en: 'Thutmose III’s throne name Menkheperre (mn-ḫpr-rꜥ): written with Ra (𓇳) first by honorific transposition, yet pronounced last.',
          },
          {
            ar: 'توت عنخ آمون (𓇋𓏠𓈖𓏏𓅱𓏏𓋹𓋾𓉺𓇓): يتقدم اسم «آمون» داخل الخرطوش احترامًا، ويُقرأ: توت-عنخ-آمون (الصورة الحية لآمون) حاكم عين شمس الجنوبية (طيبة).',
            en: 'Tutankhamun: Amun (𓇋𓏠𓈖) stands visually first out of reverence, reading twt-ꜥnḫ-jmn ("Living Image of Amun").',
          },
        ],
        signIds: ['aa1', 'g43', 'i9', 'l1', 'n5', 'm17', 's34', 'g39', 'm23'],
        examples: [
          {
            glyphs: '𓐍𓅱𓆑𓅱',
            gardinerCodes: ['Aa1', 'G43', 'I9', 'G43'],
            transliteration: 'ḫwfw',
            literalMeaning: { ar: 'خوفو (حاميّه الإله خنوم — اختصار لخنوم-خو-إف-وي)', en: 'Khufu (short for "Khnum protects me")' },
            contextualMeaning: { ar: 'أبسط خرطوش ملكي للقراءة المباشرة للمبتدئين', en: 'One of the clearest royal names for beginners to sound out' },
            note: {
              ar: 'يمكنك تمييز خرطوش خوفو فورًا بمجرد معرفة أربع علامات فقط!',
              en: 'You can spot Khufu’s name on Giza blocks with just four uniliterals.',
            },
          },
          {
            glyphs: '𓇳𓏠𓈖𓆣',
            gardinerCodes: ['N5', 'Y5', 'N35', 'L1'],
            transliteration: 'mn-ḫpr-rꜥ',
            literalMeaning: { ar: 'مُستقرُّ تجلي رع', en: 'Enduring is the manifestation of Ra' },
            contextualMeaning: { ar: 'اسم التتويج الشهير للملك تحتمس الثالث', en: 'Throne name of Pharaoh Thutmose III' },
            note: {
              ar: 'مثال كلاسيكي على قاعدة «التقديم التشريفي» لاسم الإله رع 𓇳.',
              en: 'Classic textbook example of honorific transposition for the sun god Ra.',
            },
          },
        ],
        artifactPhoto: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
        artifactCaption: {
          ar: 'القناع الذهبي لتوت عنخ آمون — اسمه يعني «الصورة الحية لآمون»',
          en: 'Golden Mask of Tutankhamun ("Living Image of Amun")',
        },
        sources: ['Jürgen von Beckerath, Handbuch der ägyptischen Königsnamen (1999)', 'Allen, Middle Egyptian, Lesson 6'],
        quiz: [
          {
            id: 'q-l4-1-a',
            kind: 'inscription-analysis',
            glyphDisplay: '𓇳𓏠𓈖𓆣',
            question: {
              ar: 'لماذا يظهر قرص الشمس 𓇳 (رع) في أعلى خرطوش تحتمس الثالث (من-خبر-رع) رغم نطقه في نهاية الاسم؟',
              en: 'Why is the sun disk 𓇳 (Ra) placed first inside Thutmose III’s cartouche (mn-ḫpr-rꜥ) even though it is pronounced last?',
            },
            options: {
              ar: [
                'بسبب قاعدة التقديم التشريفي لأسماء الآلهة',
                'لأن العلامة الأولى لا تُنطق مطلقًا',
                'بسبب خطأ إملائي من النحات',
                'لأنه يُقرأ دائمًا من اليسار لليمين',
              ],
              en: [
                'Due to honorific transposition placing divine names first out of respect',
                'Because the first sign is always silent',
                'It was a sculptor’s spelling mistake',
                'Because cartouches are read backwards',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: 'كان النساخ المصريون يضعون اسم الإله (مثل رع أو آمون) في صدر الكلمة أو الخرطوش تكريمًا، بينما يحتفظ القارئ بترتيب النطق الحقيقي.',
              en: 'Scribes wrote divine elements first out of reverence (honorific transposition) while speaking them in grammatical order.',
            },
            source: 'Allen, Middle Egyptian, §6.2',
          },
          {
            id: 'q-l4-1-b',
            kind: 'phonetic',
            glyphDisplay: '𓐍𓅱𓆑𓅱',
            question: {
              ar: 'اقرأ هذا الخرطوش صوتيًا علامةً علامة (𓐍 + 𓅱 + 𓆑 + 𓅱):',
              en: 'Read this royal name sign by sign (𓐍 + 𓅱 + 𓆑 + 𓅱):',
            },
            options: {
              ar: ['خوفو (ḫwfw)', 'رع-مس-سو (رمسيس)', 'أحمس', 'إمحوتب'],
              en: ['Khufu (ḫwfw)', 'Ramesses', 'Ahmose', 'Imhotep'],
            },
            correctIndex: 0,
            explanation: {
              ar: '𓐍 (ḫ) + 𓅱 (w) + 𓆑 (f) + 𓅱 (w) = ḫwfw، الملك خوفو صاحب الهرم الأكبر.',
              en: 'ḫ + w + f + w spells ḫwfw (King Khufu).',
            },
            source: 'Gardiner, Uniliteral Spelling; Giza Inscriptions',
          },
        ],
      },
      {
        id: 'l4-offering-formula',
        levelId: 'level-4',
        order: 2,
        title: { ar: 'صيغة القرابين الأشهر: «حتب-دي-نسو»', en: 'The Classic Offering Formula (ḥtp-dj-nsw)' },
        durationMinutes: 8,
        summary: {
          ar: 'ستجد هذه الجملة على الغالبية العظمى من اللوحات والتوابيت في متاحف العالم: «قربانٌ يقدمه الملك (أو ليكن الملك متفضلًا) ليعطي أوزوريس...».',
          en: 'Found on nearly every funerary stela and coffin in Egypt: ḥtp-dj-nsw ("An offering which the king gives...").',
        },
        keyPoints: [
          {
            ar: 'تبدأ بثلاث كلمات ثابتة رغم اختلاف ترتيبها البصري: 𓇓𓏏𓊵𓏙 (تُكتب «نسو» 𓇓 أولًا تكريمًا، وتُقرأ: حتب-دي-نسو).',
            en: 'Opens with three fixed words: 𓇓𓏏𓊵𓏙 (nsw stands visually first for honor, but reads ḥtp-dj-nsw).',
          },
          {
            ar: 'يليها اسم الإله الذي يُدعى له (غالبًا أوزيريس 𓁹𓊨𓀭 أو أنوبيس 𓃢) ثم كلمة «برت-خرو» (قرابين صوتية من الخبز والجعة والثيران والطيور) لروح المتوفى.',
            en: 'Followed by a deity (often Osiris or Anubis) granting prt-ḫrw ("invocation offerings" of bread, beer, oxen, and fowl) to the deceased.',
          },
          {
            ar: 'تُختتم غالبًا بـ «ماع خرو» (صادق الصوت / مبرَّأ) قبل اسم صاحب اللوحة.',
            en: 'Concludes with mꜣꜥ-ḫrw ("true of voice / justified") after the deceased’s name.',
          },
        ],
        signIds: ['m23', 'r4', 'x1', 'd4', 'm12', 'aa11'],
        examples: [
          {
            glyphs: '𓇓𓏏𓊵𓏙',
            gardinerCodes: ['M23', 'X1', 'R4', 'X8'],
            transliteration: 'ḥtp-dj-nsw',
            literalMeaning: { ar: 'عطيةٌ/تقدمةٌ يهبها الملك', en: 'An offering which the king gives' },
            contextualMeaning: { ar: 'مفتاح استهلال اللوحات الجنائزية عبر كل العصور', en: 'Universal opening line of Egyptian funerary stelae' },
            note: {
              ar: 'بمجرد حفظ هذا الشكل 𓇓𓏏𓊵𓏙 ستتمكن من تحديد بداية السطر الأول في مئات الآثار بالمتحف المصري.',
              en: 'Learning to spot 𓇓𓏏𓊵𓏙 lets you locate the opening line of hundreds of museum stelae immediately.',
            },
          },
        ],
        artifactPhoto: '/era-photos/first-intermediate/04-stela-ituerneheh.jpg',
        artifactCaption: {
          ar: 'لوحة جنائزية مصرية أصلية تبدأ بسطر صيغة القرابين الملكية',
          en: 'Authentic Egyptian funerary stela opening with the ḥtp-dj-nsw offering band',
        },
        sources: ['James P. Allen, Middle Egyptian, Lesson 24 (§24.1–24.5)', 'Gardiner, Excursus B'],
        quiz: [
          {
            id: 'q-l4-2-a',
            kind: 'inscription-analysis',
            glyphDisplay: '𓇓𓏏𓊵𓏙',
            question: {
              ar: 'ماذا تعني صيغة 𓇓𓏏𓊵𓏙 التي تفتتح معظم اللوحات الجنائزية المصرية؟',
              en: 'What is the reading and meaning of 𓇓𓏏𓊵𓏙 at the start of Egyptian funerary stelae?',
            },
            options: {
              ar: [
                'ḥtp-dj-nsw — قربانٌ يقدمه الملك (استهلال القرابين)',
                'sn-nfr — الأخ الصالح',
                'pr-ꜥꜣ — القصر الملكي',
                'mdw-nṯr — اسم الكاتب',
              ],
              en: [
                'ḥtp-dj-nsw — "An offering which the king gives"',
                'sn-nfr — "The good brother"',
                'pr-ꜥꜣ — "The great house"',
                'mdw-nṯr — "Name of the scribe"',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: 'تقرأ ḥtp-dj-nsw مع تقديم كلمة «نسو» (ملك 𓇓) خطيًا للاحترام الملكي، وتفتح الدعاء بالقرابين للروح.',
              en: 'Read ḥtp-dj-nsw (with nsw visually fronted by honorific transposition), invoking funerary sustenance.',
            },
            source: 'Allen, Middle Egyptian, Lesson 24',
          },
          {
            id: 'q-l4-2-b',
            kind: 'meaning',
            glyphDisplay: '𓌷𓂝𓏏𓆄',
            question: {
              ar: 'ما معنى الصفة «ماع خرو» التي تُذكر بعد اسم المتوفى على اللوحات الجنائزية؟',
              en: 'What does the epithet mꜣꜥ-ḫrw mean after a deceased person’s name?',
            },
            options: {
              ar: [
                'صادق الصوت / مبرَّأ في المحاكمة',
                'عظيم البنيان',
                'قائد الجيش الملكي',
                'كاهن معبد إدفو',
              ],
              en: [
                'True of voice / Justified before the tribunal',
                'Master of architecture',
                'Commander of the army',
                'Priest of Edfu Temple',
              ],
            },
            correctIndex: 0,
            explanation: {
              ar: '«ماع خرو» تعني «صادق الصوت»، أي الذي اجتاز وزن القلب بالحق أمام أوزيريس.',
              en: 'mꜣꜥ-ḫrw literally means "true of voice", signifying vindication in the Hall of Ma’at.',
            },
            source: 'TLA; Allen, Middle Egyptian Glossary',
          },
        ],
      },
    ],
    finalExam: [
      {
        id: 'fe-l4-1',
        kind: 'inscription-analysis',
        glyphDisplay: '𓇓𓏏𓊵𓏙',
        question: {
          ar: 'في نقش جنائزي يبدأ بـ 𓇓𓏏𓊵𓏙 ثم اسم الإله، ما القراءة العلمية الدقيقة لهذا المطلع؟',
          en: 'What is the exact transliteration of the stela opening 𓇓𓏏𓊵𓏙?',
        },
        options: {
          ar: ['ḥtp-dj-nsw', 'nsw-ḥtp-dj', 'dj-nsw-ḥtp', 'pr-ꜥꜣ-ḥtp'],
          en: ['ḥtp-dj-nsw', 'nsw-ḥtp-dj', 'dj-nsw-ḥtp', 'pr-ꜥꜣ-ḥtp'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'رغم تقدم نبتة السعد 𓇓 (nsw) كتابيًا تكريمًا للملك، فالنطق النحوي للصيغة هو ḥtp-dj-nsw.',
          en: 'Despite nsw appearing visually first, the spoken grammar reads ḥtp-dj-nsw.',
        },
        source: 'Allen, Middle Egyptian, Lesson 24',
      },
      {
        id: 'fe-l4-2',
        kind: 'meaning',
        glyphDisplay: '𓅭𓇳',
        question: {
          ar: 'أي من الألقاب الملكية الخمسة تمثله العلامتان 𓅭𓇳 (sꜣ-rꜥ) قبل اسم الميلاد؟',
          en: 'Which royal title precedes the birth-name cartouche via 𓅭𓇳 (sꜣ-rꜥ)?',
        },
        options: {
          ar: ['ابن رع', 'حورس الذهبي', 'سيد التاجين', 'الأرض السوداء'],
          en: ['Son of Ra', 'Golden Horus', 'Lord of the Two Lands', 'The Black Land'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'البطة (𓅭 = sꜣ) تعني ابن، وقرص الشمس (𓇳 = rꜥ) هو الإله رع، فتُقرأ «سا-رع» (ابن رع).',
          en: 'Duck sꜣ ("son") + sun disk rꜥ ("Ra") = "Son of Ra".',
        },
        source: 'Gardiner, §74',
      },
      {
        id: 'fe-l4-3',
        kind: 'phonetic',
        glyphDisplay: '𓐍𓅱𓆑𓅱',
        question: {
          ar: 'أي ملك مصري يطابق هذا التهجئة الصوتية 𓐍𓅱𓆑𓅱؟',
          en: 'Which Egyptian pharaoh matches the spelling 𓐍𓅱𓆑𓅱?',
        },
        options: {
          ar: ['خوفو (Khufu)', 'توت عنخ آمون', 'تحتمس الثالث', 'رمسيس الثاني'],
          en: ['Khufu', 'Tutankhamun', 'Thutmose III', 'Ramesses II'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'الأحاديات 𓐍 (ḫ) + 𓅱 (w) + 𓆑 (f) + 𓅱 (w) تكتب اسم الملك خوفو.',
          en: 'ḫ + w + f + w spells Khufu.',
        },
        source: 'Beckerath, Königsnamen',
      },
      {
        id: 'fe-l4-4',
        kind: 'complete-word',
        glyphDisplay: '𓋹 𓈖 _',
        question: {
          ar: 'في لقب الملك توت «عنخ» آمون، أي علامة تكمل كلمة «عنخ» (𓋹𓈖 _ )؟',
          en: 'In Tutankhamun’s name, which uniliteral completes ꜥnḫ in 𓋹 𓈖 _?',
        },
        options: {
          ar: ['𓐍 (Aa1 — ḫ)', '𓂋 (D21 — r)', '𓏏 (X1 — t)', '𓃀 (D58 — b)'],
          en: ['𓐍 (Aa1 — ḫ)', '𓂋 (D21 — r)', '𓏏 (X1 — t)', '𓃀 (D58 — b)'],
        },
        correctIndex: 0,
        explanation: {
          ar: 'علامة الغربال Aa1 (𓐍) تكمل الحرف الثالث من «عنخ» (ꜥ-n-ḫ).',
          en: 'Sieve Aa1 (𓐍) provides the final consonant ḫ in ꜥnḫ.',
        },
        source: 'Gardiner, Sign List S34 & Aa1',
      },
    ],
  },
];

export const REAL_INSCRIPTIONS: RealInscriptionSample[] = [
  {
    id: 'ins-offering-formula',
    title: { ar: 'صيغة القرابين الجنائزية الملكية', en: 'The Funerary Offering Formula' },
    monument: { ar: 'لوحة جنائزية من عصر الانتقال الأول', en: 'First Intermediate Period Funerary Stela' },
    era: { ar: 'حوالي 2150–2050 ق.م', en: 'c. 2150–2050 BCE' },
    languageStage: { ar: 'المصرية الوسطى (الكلاسيكية)', en: 'Classical Middle Egyptian' },
    photo: '/era-photos/first-intermediate/04-stela-ituerneheh.jpg',
    glyphs: '𓇓𓏏𓊵𓏙',
    gardinerSequence: ['M23', 'X1', 'R4', 'X8'],
    transliteration: 'ḥtp-dj-nsw',
    literalTranslation: {
      ar: 'قربانٌ يعطيه الملك (ومنه لـ أوزوريس...)',
      en: 'An offering which the king gives (to Osiris...)',
    },
    contextualMeaning: {
      ar: 'دعاء جنائزي قياسي يضمن للمتوفى استمرار القرابين والذكر الطيب باسم الملك والإله.',
      en: 'Ritual invocation assuring perpetual sustenance and commemoration for the deceased.',
    },
    scholarlyNote: {
      ar: 'تظهر كلمة «نسو» (ملك 𓇓) في البداية من باب التقديم التشريفي بينما يُقرأ «حتب-دي-نسو».',
      en: 'Demonstrates honorific transposition: nsw (king) sits visually first.',
    },
    source: 'James P. Allen, Middle Egyptian (3rd ed.), Lesson 24',
  },
  {
    id: 'ins-khufu-cartouche',
    title: { ar: 'اسم الملك خوفو (الأسرة الرابعة)', en: 'Royal Name of Pharaoh Khufu' },
    monument: { ar: 'هضبة الجيزة — الهرم الأكبر', en: 'Giza Plateau — Great Pyramid' },
    era: { ar: 'الدولة القديمة (نحو 2589–2566 ق.م)', en: 'Old Kingdom (c. 2589–2566 BCE)' },
    languageStage: { ar: 'المصرية القديمة', en: 'Old Egyptian' },
    photo: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
    glyphs: '𓐍𓅱𓆑𓅱',
    gardinerSequence: ['Aa1', 'G43', 'I9', 'G43'],
    transliteration: 'ḫwfw',
    literalTranslation: {
      ar: 'خوفو (مختصر عن: الإله خنوم يحميني)',
      en: 'Khufu (abbreviated from Khnum-khufwi: "Khnum protects me")',
    },
    contextualMeaning: {
      ar: 'الاسم الشخصي لصاحب الهرم الأكبر مكتوبًا بأربع علامات صوتية أحادية خالصة.',
      en: 'Birth name of the builder of the Great Pyramid written in four pure uniliterals.',
    },
    scholarlyNote: {
      ar: 'يُعد من أوضح الأسماء الملكية التي تُظهر الطبيعة الأبجدية للأحاديات عند كتابة الأسماء.',
      en: 'Highlights the purely phonetic spelling of Old Kingdom royal names.',
    },
    source: 'Jürgen von Beckerath, Handbuch der ägyptischen Königsnamen',
  },
  {
    id: 'ins-menkheperre',
    title: { ar: 'اسم تتويج تحتمس الثالث: من-خبر-رع', en: 'Throne Name of Thutmose III: Menkheperre' },
    monument: { ar: 'جدران ومسلات معبد الكرنك', en: 'Karnak Temple Reliefs & Obelisks' },
    era: { ar: 'الدولة الحديثة — الأسرة 18 (1479–1425 ق.م)', en: 'New Kingdom — 18th Dynasty' },
    languageStage: { ar: 'المصرية الوسطى في النقوش الملكية', en: 'Royal Middle Egyptian' },
    photo: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
    glyphs: '𓇳𓏠𓈖𓆣',
    gardinerSequence: ['N5', 'Y5', 'N35', 'L1'],
    transliteration: 'mn-ḫpr-rꜥ',
    literalTranslation: {
      ar: 'ثابتٌ تجلّي الإله رع',
      en: 'Enduring is the manifestation of Ra',
    },
    contextualMeaning: {
      ar: 'الاسم الملكي الرسمي لتحتمس الثالث داخل الخرطوش في نصوص الكرنك وحولياته.',
      en: 'Official throne name of Thutmose III inscribed across Karnak’s Annals.',
    },
    scholarlyNote: {
      ar: 'مثال ممتاز على الجمع بين علامة الجُعل الثلاثية (𓆣 ḫpr) والتقديم التشريفي لقرص الشمس (𓇳 rꜥ).',
      en: 'Combines triliteral ḫpr (𓆣) with honorific placement of Ra (𓇳).',
    },
    source: 'Karnak Annals; University of Chicago Epigraphic Survey',
  },
  {
    id: 'ins-rosetta-mdw-ntr',
    title: { ar: 'تسمية الخط المقدس في حجر رشيد', en: 'Naming the Sacred Script on the Rosetta Stone' },
    monument: { ar: 'مرسوم ممفيس (حجر رشيد — 196 ق.م)', en: 'Decree of Memphis (Rosetta Stone, 196 BCE)' },
    era: { ar: 'العصر البطلمي (بطليموس الخامس)', en: 'Ptolemaic Period (Ptolemy V)' },
    languageStage: { ar: 'الهيروغليفية المتأخرة / البطلمية', en: 'Late / Ptolemaic Hieroglyphic' },
    photo: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
    glyphs: '𓊹𓌃',
    gardinerSequence: ['R8', 'S43'],
    transliteration: 'mdw-nṯr',
    literalTranslation: {
      ar: 'كلمات الإله',
      en: 'Words of the God',
    },
    contextualMeaning: {
      ar: 'في السطر الأخير من حجر رشيد أُمر بنقش المرسوم بثلاثة خطوط أولها «كتابة كلمات الإله» (الهيروغليفية).',
      en: 'The Rosetta Stone closes by ordering the decree carved in three scripts, starting with mdw-nṯr (hieroglyphs).',
    },
    scholarlyNote: {
      ar: 'تتغير بعض قواعد الإملاء في العصر البطلمي وتكثر العلامات المركبة مقارنة بالمصرية الوسطى الكلاسيكية.',
      en: 'Ptolemaic hieroglyphs expanded sign inventories considerably compared to Middle Egyptian.',
    },
    source: 'British Museum EA24; Gardiner §1',
  },
];

export const WRITING_LAB_PRESETS: WritingLabPreset[] = [
  {
    id: 'preset-ankh',
    label: { ar: 'حياة (عنخ)', en: 'Life (ꜥnḫ)' },
    signIds: ['s34', 'n35', 'aa1'],
    isCartouche: false,
    transliteration: 'ꜥnḫ',
    literal: { ar: 'حياة / يحيا', en: 'Life / To live' },
    contextual: { ar: 'علامة عنخ الثلاثية متبوعة بالمتممَين الصوتيين n و ḫ.', en: 'Triliteral ꜥnḫ followed by phonetic complements n and ḫ.' },
    note: { ar: 'مثال قياسي للمتممات الصوتية.', en: 'Textbook phonetic complement spelling.' },
  },
  {
    id: 'preset-khufu',
    label: { ar: 'خرطوش خوفو', en: 'Cartouche of Khufu' },
    signIds: ['aa1', 'g43', 'i9', 'g43'],
    isCartouche: true,
    transliteration: 'ḫwfw',
    literal: { ar: 'خوفو', en: 'Khufu' },
    contextual: { ar: 'الاسم الملكي لصاحب الهرم الأكبر بالجيزة مكتوبًا بالأحاديات.', en: 'Royal name of the Great Pyramid builder in pure uniliterals.' },
    note: { ar: 'تهجئة صوتية كاملة.', en: 'Full uniliteral royal spelling.' },
  },
  {
    id: 'preset-nfr',
    label: { ar: 'جميل / صالح (نفر)', en: 'Good / Beautiful (nfr)' },
    signIds: ['f35', 'i9', 'd21'],
    isCartouche: false,
    transliteration: 'nfr',
    literal: { ar: 'جميل / حسن / تام', en: 'Good / Beautiful / Complete' },
    contextual: { ar: 'أشهر صفة إيجابية في اللغة المصرية القديمة.', en: 'The most iconic Egyptian adjective of goodness and beauty.' },
    note: { ar: 'ثلاثي الصوت + متممَين.', en: 'Triliteral + two complements.' },
  },
  {
    id: 'preset-m-htp',
    label: { ar: 'بسلام (م حتب)', en: 'In Peace (m ḥtp)' },
    signIds: ['g17', 'r4', 'x1', 'q3'],
    isCartouche: false,
    transliteration: 'm ḥtp',
    literal: { ar: 'في سلام / برضى', en: 'In peace' },
    contextual: { ar: 'عبارة سلام ودعاء كلاسيكية في النقوش الجنائزية والملكية.', en: 'Classical greeting and funerary blessing phrase.' },
    note: { ar: 'حرف الجر m + كلمة ḥtp.', en: 'Preposition m + ḥtp.' },
  },
  {
    id: 'preset-sa-ra',
    label: { ar: 'لقب: ابن رع', en: 'Title: Son of Ra' },
    signIds: ['g39', 'n5'],
    isCartouche: false,
    transliteration: 'sꜣ-rꜥ',
    literal: { ar: 'ابن رع', en: 'Son of Ra' },
    contextual: { ar: 'اللقب الملكي الخامس الذي يسبق خرطوش اسم الميلاد للملوك.', en: '5th royal title introducing the king’s birth-name cartouche.' },
    note: { ar: 'يُقرأ غالبًا خارج الخرطوش مباشرة قبله.', en: 'Positioned right before the birth-name cartouche.' },
  },
];
