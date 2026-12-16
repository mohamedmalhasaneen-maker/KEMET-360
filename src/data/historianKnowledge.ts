export interface KnowledgeRecord {
  id: string;
  title: { ar: string; en: string };
  category:
    | 'eras'
    | 'rulers'
    | 'monuments'
    | 'dailylife'
    | 'religion'
    | 'language'
    | 'archaeology'
    | 'disputed';
  content: { ar: string; en: string };
  sourceName: { ar: string; en: string };
  sourceUrl: string;
  lastUpdated: string;
  confidence: number; // 0 to 1
}

export const HISTORIAN_KNOWLEDGE_BASE: KnowledgeRecord[] = [
  {
    id: 'kb-khufu',
    title: { ar: 'الملك خوفو وبناء الهرم الأكبر', en: 'King Khufu and the Great Pyramid' },
    category: 'rulers',
    content: {
      ar: 'الملك خوفو (سرخس) هو ثاني ملوك الأسرة الرابعة في الدولة القديمة (حوالي 2589–2566 ق.م). شيد الهرم الأكبر بالجيزة، وهو أطول صرح حجري شيده الإنسان لأكثر من 3800 عام. وثقت برديات وادي الجرف (اكتشاف بيير تاليه) تفاصيل نقل كتل الحجر الجيري من محاجر طرة عبر النيل إلى الهضبة بواسطة فرق عمالية منظمة.',
      en: 'King Khufu (Khnum-khuf) was the second pharaoh of the 4th Dynasty during the Old Kingdom (c. 2589–2566 BCE). He commissioned the Great Pyramid of Giza, the tallest human-made structure for over 3,800 years. The Wadi el-Jarf papyri (discovered by Pierre Tallet) document limestone block transport from Tura quarries by organized labor crews.',
    },
    sourceName: { ar: 'برديات وادي الجرف ومجلس الآثار المصري', en: 'Wadi el-Jarf Papyri & Egyptian Ministry of Antiquities' },
    sourceUrl: 'https://egymonuments.gov.eg/',
    lastUpdated: '2026-01-15',
    confidence: 1.0,
  },
  {
    id: 'kb-hatshepsut',
    title: { ar: 'الملكة حتشبسوت وعصر الازدهار التجاري', en: 'Queen Hatshepsut and Maritime Trade' },
    category: 'rulers',
    content: {
      ar: 'حتشبسوت ماعت كارع هي خامس فراعنة الأسرة الثامنة عشرة في الدولة الحديثة (حوالي 1473–1458 ق.م). حكمت كفراعنة كامل الصلاحيات وأقامت بعثة بحرية عظيمة إلى بلاد بونت لجلب اللبان والبخور والأخشاب النادرة، وشيدت معبدها الجنائزي الفريد (جسر جسرو) في الدير البحري.',
      en: 'Hatshepsut Maatkare was the fifth pharaoh of the 18th Dynasty in the New Kingdom (c. 1473–1458 BCE). Ruling with full pharaonic prerogatives, she dispatched a celebrated maritime expedition to the Land of Punt for frankincense, myrrh, and ebony, and erected Djeser-Djeseru at Deir el-Bahari.',
    },
    sourceName: { ar: 'متحف المتروبوليتان للفنون وهيئة الآثار', en: 'The Metropolitan Museum of Art & Egyptian Antiquities' },
    sourceUrl: 'https://www.metmuseum.org/',
    lastUpdated: '2026-01-15',
    confidence: 1.0,
  },
  {
    id: 'kb-rosetta',
    title: { ar: 'حجر رشيد وفك رموز الهيروغليفية', en: 'The Rosetta Stone and Decipherment of Hieroglyphs' },
    category: 'language',
    content: {
      ar: 'حجر رشيد هو لوح من الجرانودايوريت عُثر عليه عام 1799 في رشيد، ومكتوب بثلاث خطوط: الهيروغليفية، الديموطيقية، واليونانية القديمة. مكّن العالم الفرنسي جان فرانسوا شامبليون عام 1822 من فك رموز الكتابة المصرية القديمة من خلال مقارنة الأسماء الملكية (الخراطيش).',
      en: 'The Rosetta Stone is a granodiorite stele discovered in 1799 at Rashid, inscribed with three scripts: Hieroglyphic, Demotic, and Ancient Greek. It enabled Jean-François Champollion in 1822 to decipher Egyptian hieroglyphs by comparing royal cartouches.',
    },
    sourceName: { ar: 'المتحف البريطاني ومنشورات شامبليون الأكاديمية', en: 'The British Museum & Champollion Epigraphic Corpus' },
    sourceUrl: 'https://www.britishmuseum.org/',
    lastUpdated: '2026-01-15',
    confidence: 1.0,
  },
  {
    id: 'kb-mummification',
    title: { ar: 'أسرار التحنيط وطقوس العبور', en: 'Mummification and Funerary Rites' },
    category: 'religion',
    content: {
      ar: 'التحنيط في مصر القديمة كان عملية علمية ودينية متقدمة تهدف للحفاظ على الجسد ليحيا المتوفى في العالم الآخر. شملت إزالة الأحشاء وتجفيف الجسم بملح النترات لمدة 40 يومًا ثم لفه بالكتان المقدس مع تعويذات كتاب الموتى.',
      en: 'Mummification in ancient Egypt was an advanced scientific and religious process designed to preserve the body for the afterlife. It involved evisceration, desiccation with natron salts for 40 days, and wrapping in sacred linen inscribed with spells from the Book of the Dead.',
    },
    sourceName: { ar: 'المتحف المصري بالتحرير ومعهد غريفيث أكسفورد', en: 'Egyptian Museum Cairo & Griffith Institute Oxford' },
    sourceUrl: 'https://griffith.institute.ox.ac.uk/',
    lastUpdated: '2026-01-15',
    confidence: 1.0,
  },
  {
    id: 'kb-ramesses-ii',
    title: { ar: 'الملك رمسيس الثاني ومعاهدة قادش', en: 'King Ramesses II and the Treaty of Kadesh' },
    category: 'rulers',
    content: {
      ar: 'رمسيس الثاني (وسير ماعت رع ستب إن رع) هو ثالث ملوك الأسرة التاسعة عشرة (حوالي 1279–1213 ق.م). قاد معركة قادش ضد الحيثيين وأبرم أول معاهدة سلام موثقة في التاريخ مع ختوسيلي الثالث. شيد معبدي أبو Simbel ومعبد الرامسيوم.',
      en: 'Ramesses II (Usermaatre Setepenre) was the third pharaoh of the 19th Dynasty (c. 1279–1213 BCE). He fought the Hittites at Kadesh and concluded history’s first documented peace treaty with Hattusili III, while commissioning Abu Simbel and the Ramesseum.',
    },
    sourceName: { ar: 'وزارة السياحة والآثار المصرية واليونسكو', en: 'Egyptian Ministry of Tourism and Antiquities & UNESCO' },
    sourceUrl: 'https://egymonuments.gov.eg/',
    lastUpdated: '2026-01-15',
    confidence: 1.0,
  },
  {
    id: 'kb-pyramids-purpose',
    title: { ar: 'الهدف المعماري والديني للأهرامات', en: 'Architectural and Religious Purpose of Pyramids' },
    category: 'monuments',
    content: {
      ar: 'الأهرامات المصرية لم تكن مجرد مقابر، بل كانت صروحًا مقدسة ترمز إلى التل الأزلي (بن بن) الذي ظهر عند الخلق، ومصاعد روحية تساعد الملك المتوفى على الصعود إلى النجوم الأبدية بجانب الإله رع.',
      en: 'Egyptian pyramids were not mere tombs; they were sacred monuments symbolizing the primeval mound (benben) from creation and spiritual ascent machines helping the deceased pharaoh reach the imperishable stars alongside Ra.',
    },
    sourceName: { ar: 'مارك لينهر، مشروع رسم خريطة الجيزة', en: 'Mark Lehner, Giza Plateau Mapping Project' },
    sourceUrl: 'https://www.aeraweb.org/',
    lastUpdated: '2026-01-15',
    confidence: 1.0,
  },
];

export function searchHistorianKnowledge(query: string): KnowledgeRecord[] {
  const q = query.toLowerCase();
  const matched = HISTORIAN_KNOWLEDGE_BASE.filter((record) => {
    return (
      record.title.ar.toLowerCase().includes(q) ||
      record.title.en.toLowerCase().includes(q) ||
      record.content.ar.toLowerCase().includes(q) ||
      record.content.en.toLowerCase().includes(q)
    );
  });
  return matched.length > 0 ? matched : HISTORIAN_KNOWLEDGE_BASE.slice(0, 3);
}
