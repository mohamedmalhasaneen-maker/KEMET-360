import type { EraPhoto } from '../types';

export interface EraPhotoBundle {
  cover: EraPhoto;
  gallery: EraPhoto[];
}

export const ERA_PHOTO_BUNDLES: Record<string, EraPhotoBundle> = {
  predynastic: {
    cover: {
      id: 'pre-cover-boats-jar',
      src: '/era-photos/predynastic/01-naqada-boats-jar.jpg',
      isCover: true,
      title: {
        ar: 'إناء فخاري مزخرف بمراكب النيل — حضارة نقادة الثانية',
        en: 'Decorated Ware Jar Depicting Nile Boats (Naqada II)',
      },
      description: {
        ar: 'جرة فخارية مرسومة من حضارة نقادة الثانية توثق القوارب ذات المجاديف الكثيرة والرايات القبلية المبكرة على ضفاف النيل.',
        en: 'Painted marl clay vessel from the Naqada II culture showing multi-oared Nile boats with early standards.',
      },
      periodOrDate: {
        ar: 'نقادة الثانية (حوالي 3500 – 3300 ق.م)',
        en: 'Naqada II Period (c. 3500 – 3300 BCE)',
      },
      sourceName: {
        ar: 'متحف المتروبوليتان للفنون · ويكيميديا كومنز',
        en: 'The Metropolitan Museum of Art via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Decorated_ware_jar_depicting_boats_MET_DP248671.jpg',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      attribution: 'The Metropolitan Museum of Art',
    },
    gallery: [
      {
        id: 'pre-black-topped-jar',
        src: '/era-photos/predynastic/02-black-topped-jar.jpg',
        title: {
          ar: 'جرة فخارية حمراء ذات حافة سوداء — نقادة الأولى/الثانية',
          en: 'Black-Topped Red Ware Jar (Naqada I–II)',
        },
        description: {
          ar: 'نموذج أصيل للفخار المصري ما قبل الأسرات المصقول بالحصى والمحروق بتقنية الأكسدة والاختزال للحصول على الحافة السوداء اللامعة.',
          en: 'Characteristic Predynastic burnished red pottery with a blackened rim produced through controlled kiln reduction.',
        },
        periodOrDate: {
          ar: 'حوالي 3800 – 3400 ق.م',
          en: 'c. 3800 – 3400 BCE',
        },
        sourceName: {
          ar: 'متحف المتروبوليتان للفنون · ويكيميديا كومنز',
          en: 'The Metropolitan Museum of Art via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Black-topped_red_ware_jar_MET_DP249146.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'The Metropolitan Museum of Art',
      },
      {
        id: 'pre-gebel-el-arak',
        src: '/era-photos/predynastic/03-gebel-el-arak-knife.jpg',
        title: {
          ar: 'سكين جبل العرك العاجي والصواني — أبيدوس',
          en: 'Gebel el-Arak Ivory & Flint Knife (Abydos)',
        },
        description: {
          ar: 'سكين احتفالي بنصل صواني منحوت بدقة ومقبض من عاج فرس النهر يصور معارك برية ونهرية مبكرة من أواخر ما قبل الأسرات.',
          en: 'Ceremonial rippled flint blade with carved hippopotamus-ivory handle depicting early Predynastic combat and boats.',
        },
        periodOrDate: {
          ar: 'نقادة الثالثة (حوالي 3300 – 3200 ق.م)',
          en: 'Naqada III (c. 3300 – 3200 BCE)',
        },
        sourceName: {
          ar: 'متحف اللوفر · ويكيميديا كومنز',
          en: 'Louvre Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gebel_el-Arak_Knife._Both_sides.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Ismoon (Wikimedia Commons)',
      },
      {
        id: 'pre-scorpion-macehead',
        src: '/era-photos/predynastic/04-scorpion-macehead.jpg',
        title: {
          ar: 'رأس مقمعة الملك العقرب الثاني — هيراكونبوليس (نخن)',
          en: 'Scorpion Macehead of King Scorpion II (Hierakonpolis)',
        },
        description: {
          ar: 'رأس مقمعة ملكية من الحجر الجيري تُظهر حاكمًا من الأسرة الصفر يرتدي التاج الأبيض ويفتتح أعمال الري والزراعة.',
          en: 'Limestone ceremonial macehead from Hierakonpolis depicting Dynasty 0 ruler Scorpion II inaugurating irrigation works.',
        },
        periodOrDate: {
          ar: 'أواخر نقادة الثالثة (حوالي 3100 ق.م)',
          en: 'Late Naqada III (c. 3100 BCE)',
        },
        sourceName: {
          ar: 'متحف أشموليان أكسفورد · ويكيميديا كومنز',
          en: 'Ashmolean Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ashmolean_Museum_2022-05-06l.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Djehouty',
      },
      {
        id: 'pre-nubian-ostriches-vessel',
        src: '/era-photos/predynastic/05-naqada-ostriches-vessel.jpg',
        title: {
          ar: 'إناء نقادة الثانية برسوم النعام والخطوط المتموجة — متحف النوبة',
          en: 'Naqada II Vessel with Boats & Ostriches (Nubian Museum)',
        },
        description: {
          ar: 'إناء أثري معروض في متحف النوبة بأسوان يجمع بين مشاهد القوارب والطيور والخطوط المائية المتموجة.',
          en: 'Painted Predynastic pottery displaying stylized Nile craft, ostriches, and undulating water lines.',
        },
        periodOrDate: {
          ar: 'نقادة الثانية (حوالي 3500 – 3200 ق.م) · تصوير 2024',
          en: 'Naqada II (c. 3500 – 3200 BCE) · Photo 2024',
        },
        sourceName: {
          ar: 'متحف النوبة بأسوان · ويكيميديا كومنز',
          en: 'Nubian Museum, Aswan via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Showcase_Naqada_II_culture_-_pottery_vessel_with_depictions_of_boats_and_ostriches_-_Nubian_Museum.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Marsupium',
      },
      {
        id: 'pre-badarian-tools',
        src: '/era-photos/predynastic/06-badarian-flint-bone.jpg',
        title: {
          ar: 'أدوات صوانية وعظمية من حضارة البداري — أسيوط',
          en: 'Badarian Culture Flint & Bone Tools (Upper Egypt)',
        },
        description: {
          ar: 'مجموعة أدوات ونصال صوانية وإبر عظمية تعكس بدايات الاستقرار الزراعي والصناعات الحرفية في صعيد مصر.',
          en: 'Early farming-era flint blades, arrowheads, and worked bone implements from the Badari culture.',
        },
        periodOrDate: {
          ar: 'حضارة البداري (حوالي 4400 – 4000 ق.م)',
          en: 'Badarian Culture (c. 4400 – 4000 BCE)',
        },
        sourceName: {
          ar: 'مجموعة أرشيفية متحفية · ويكيميديا كومنز',
          en: 'Archival Museum Collection via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Flint_and_bone_tools_and_weapons,_Badari_culture.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Wikimedia Commons Archive',
      },
      {
        id: 'pre-bird-palette',
        src: '/era-photos/predynastic/07-naqada-bird-palette.jpg',
        title: {
          ar: 'صلايات حجرية بشكل طيور وسمكة — حضارة نقادة الثانية',
          en: 'Zoomorphic Siltstone Cosmetic Palettes (Naqada II)',
        },
        description: {
          ar: 'صلايات من حجر الجرينواك نُحتت على هيئة طيور مزدوجة الرأس وأسماك لطحن الكحل والأصباغ في الطقوس والزينة.',
          en: 'Double bird-head and fish-shaped siltstone palettes used for grinding pigments during the Naqada II period.',
        },
        periodOrDate: {
          ar: 'حوالي 3600 – 3300 ق.م · تصوير 2009',
          en: 'c. 3600 – 3300 BCE · Photo 2009',
        },
        sourceName: {
          ar: 'متحف مايكل سي كارلوس · ويكيميديا كومنز',
          en: 'Michael C. Carlos Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Double_Bird-Head_Palette_%26_Fish_Palette,_Naqada_II.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'Gary Todd',
      },
    ],
  },

  'early-dynastic': {
    cover: {
      id: 'ed-cover-narmer',
      src: '/era-photos/early-dynastic/01-narmer-palette-front.jpg',
      isCover: true,
      title: {
        ar: 'صلاية الملك نعرمر (الوجه الأمامي) — المتحف المصري بالتحرير',
        en: 'The Narmer Palette (Obverse) — Egyptian Museum, Cairo',
      },
      description: {
        ar: 'اللوحة الحجرية الأشهر لتخليد توحيد القطرين على يد الملك نعرمر، وتظهر فيها بدايات الكتابة الهيروغليفية الملكية.',
        en: 'Monumental siltstone palette commemorating King Narmer’s unification of Upper and Lower Egypt.',
      },
      periodOrDate: {
        ar: 'بداية الأسرة الأولى (حوالي 3100 – 3000 ق.م)',
        en: 'Early 1st Dynasty (c. 3100 – 3000 BCE)',
      },
      sourceName: {
        ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
        en: 'Egyptian Museum, Cairo via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Narmer_Palette,_early_First_Dynasty,_ca._3000_BCE;_Egyptian_Museum,_Cairo_(1).jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      attribution: 'Richard Mortel',
    },
    gallery: [
      {
        id: 'ed-narmer-reverse',
        src: '/era-photos/early-dynastic/02-narmer-palette-reverse.jpg',
        title: {
          ar: 'الوجه الخلفي لصلاية نعرمر — موكب النصر وتاج الدلتا',
          en: 'Narmer Palette (Reverse Face) — Royal Procession',
        },
        description: {
          ar: 'يظهر الملك نعرمر مرتديًا التاج الأحمر للدلتا في موكب احتفالي تعلوه السيروباردات المتعانقة رمزًا لوحدة البلاد.',
          en: 'Reverse side showing Narmer wearing the Red Crown of Lower Egypt above intertwined serpopards.',
        },
        periodOrDate: {
          ar: 'الأسرة الأولى (حوالي 3100 ق.م) · تصوير 2002',
          en: '1st Dynasty (c. 3100 BCE) · Photo 2002',
        },
        sourceName: {
          ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
          en: 'Egyptian Museum, Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Palette_of_King_Narmer,_Slate,_Hierakonpolis,_3150-3125_BC_(9797312834).jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'Gary Todd',
      },
      {
        id: 'ed-shunet-el-zebib',
        src: '/era-photos/early-dynastic/03-shunet-el-zebib.jpg',
        title: {
          ar: 'شونة الزبيب — حظيرة الطقوس الجنائزية للملك خع سخموي بأبيدوس',
          en: 'Shunet el-Zebib Funerary Enclosure of Khasekhemwy (Abydos)',
        },
        description: {
          ar: 'أضخم بناء من الطوب اللبن المتبقي من الأسرة الثانية، شيده الملك خع سخموي بالقرب من جبانة أم القعاب بأبيدوس.',
          en: 'Massive 2nd Dynasty mudbrick funerary enclosure erected by Khasekhemwy at Abydos.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية (حوالي 2690 ق.م) · تصوير 2017',
          en: '2nd Dynasty (c. 2690 BCE) · Photo 2017',
        },
        sourceName: {
          ar: 'موقع أبيدوس الأثري بسوهاج · ويكيميديا كومنز',
          en: 'Abydos Archaeological Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Enceinte_de_khasekhemouy.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Soutekh67',
      },
      {
        id: 'ed-khasekhemwy-statue',
        src: '/era-photos/early-dynastic/04-khasekhemwy-statue.jpg',
        title: {
          ar: 'تمثال الملك خع سخموي جالسًا — هيراكونبوليس',
          en: 'Seated Statue of King Khasekhemwy (Egyptian Museum, Cairo)',
        },
        description: {
          ar: 'أقدم تمثال ملكي حجري محفوظ بهذا الحجم من نهاية الأسرة الثانية، عُثر عليه في نخن ويرتدي رداء عيد الحب-سد.',
          en: 'Early royal limestone sculpture of Khasekhemwy wearing the Sed-festival cloak and White Crown.',
        },
        periodOrDate: {
          ar: 'نهاية الأسرة الثانية (حوالي 2690 ق.م) · تصوير 2023',
          en: 'Late 2nd Dynasty (c. 2690 BCE) · Photo 2023',
        },
        sourceName: {
          ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
          en: 'Egyptian Museum, Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Statue_of_Khasekhemwy.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Darer101',
      },
      {
        id: 'ed-den-label',
        src: '/era-photos/early-dynastic/05-king-den-ivory-label.jpg',
        title: {
          ar: 'لوحة عاجية للملك دن — مقبرة أبيدوس (المتحف البريطاني)',
          en: 'Ivory Sandal Label of King Den from Abydos (British Museum)',
        },
        description: {
          ar: 'بطاقة أرشيفية ملكية من العاج تعود للملك دن (الأسرة الأولى) توثق السجلات الحولية والكتابة الهيروغليفية المبكرة.',
          en: 'Inscribed 1st Dynasty ivory year-label of King Den excavated at Umm el-Qaab, Abydos.',
        },
        periodOrDate: {
          ar: 'الأسرة الأولى (حوالي 2985 ق.م) · تصوير 2008',
          en: '1st Dynasty (c. 2985 BCE) · Photo 2008',
        },
        sourceName: {
          ar: 'المتحف البريطاني · ويكيميديا كومنز',
          en: 'British Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:IvoryLabelOfDen-BritishMuseum-August19-08.jpg',
        license: 'CC BY 2.5',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.5',
        attribution: 'CaptMondo',
      },
      {
        id: 'ed-siltstone-goblet',
        src: '/era-photos/early-dynastic/06-siltstone-goblet.jpg',
        title: {
          ar: 'كأس رقيق الجدران من حجر الشست — عصر الأسرات المبكرة',
          en: 'Early Dynastic Thin-Walled Siltstone Goblet',
        },
        description: {
          ar: 'كأس محفور بمهارة فائقة من حجر الغرين الصلب يحاكي الأواني المعدنية في بداية الأسرة الأولى.',
          en: 'Finely hollowed siltstone vessel illustrating early dynastic stone-carving mastery.',
        },
        periodOrDate: {
          ar: 'حوالي 3000 ق.م · تصوير 2017',
          en: 'c. 3000 BCE · Photo 2017',
        },
        sourceName: {
          ar: 'مجموعة متحفية أوروبية · ويكيميديا كومنز',
          en: 'Museum Antiquities Collection via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Early_dynastic_silt_stone_goblet.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'ArchaiOptix',
      },
      {
        id: 'ed-thinite-vessels',
        src: '/era-photos/early-dynastic/07-thinite-stone-vessels.jpg',
        title: {
          ar: 'أوانٍ وأطباق حجرية من العصر العتيق — متحف اللوفر',
          en: 'Thinite Period Carved Stone Vessels (Louvre Museum)',
        },
        description: {
          ar: 'مجموعة أوانٍ من المرمر والبورفيري والبازلت استُخدمت في تجهيز المقابر الملكية والنبيلة بالأسرتين الأولى والثانية.',
          en: 'Calcite, porphyry, and stone vases carved for elite burials of Dynasties 1–2.',
        },
        periodOrDate: {
          ar: 'الأسرتان الأولى والثانية (حوالي 3100 – 2686 ق.م)',
          en: 'Dynasties 1–2 (c. 3100 – 2686 BCE)',
        },
        sourceName: {
          ar: 'متحف اللوفر · ويكيميديا كومنز',
          en: 'Louvre Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancient_Egypt_Thinite_Period_Stone_Vessels_(27810162114).jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'Gary Todd',
      },
    ],
  },

  'old-kingdom': {
    cover: {
      id: 'ok-cover-giza',
      src: '/era-photos/old-kingdom/01-giza-pyramids.jpg',
      isCover: true,
      title: {
        ar: 'أهرامات الجيزة الثلاثة: خوفو وخفرع ومنكاورع',
        en: 'The Great Pyramids of Giza: Khufu, Khafre & Menkaure',
      },
      description: {
        ar: 'بانوراما حقيقية لهضبة الجيزة تضم أهرامات الأسرة الرابعة وأهرامات الملكات على حافة الصحراء الغربية.',
        en: 'Full panoramic photograph of the Fourth Dynasty pyramid complex on the Giza Plateau.',
      },
      periodOrDate: {
        ar: 'الأسرة الرابعة (حوالي 2589 – 2504 ق.م) · تصوير 2006',
        en: '4th Dynasty (c. 2589 – 2504 BCE) · Photo 2006',
      },
      sourceName: {
        ar: 'هضبة الجيزة الأثرية · ويكيميديا كومنز',
        en: 'Giza Plateau UNESCO Site via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      attribution: 'Ricardo Liberato',
    },
    gallery: [
      {
        id: 'ok-djoser-step',
        src: '/era-photos/old-kingdom/02-djoser-step-pyramid.jpg',
        title: {
          ar: 'هرم زوسر المدرج — سقارة (الأسرة الثالثة)',
          en: 'Step Pyramid of Djoser at Saqqara (3rd Dynasty)',
        },
        description: {
          ar: 'أول بناء حجري هرمي ضخم في التاريخ الإنساني، صممه المعماري إمحوتب للملك زوسر في سقارة.',
          en: 'Designed by Imhotep for Pharaoh Djoser, marking the earliest monumental cut-stone architecture.',
        },
        periodOrDate: {
          ar: 'الأسرة الثالثة (حوالي 2667 – 2648 ق.م) · تصوير 2007',
          en: '3rd Dynasty (c. 2667 – 2648 BCE) · Photo 2007',
        },
        sourceName: {
          ar: 'جبانة سقارة الأثرية · ويكيميديا كومنز',
          en: 'Saqqara Necropolis via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saqqara,_Pyramid_of_Djoser,_Ancient_Egypt.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Vyacheslav Argenberg',
      },
      {
        id: 'ok-great-sphinx',
        src: '/era-photos/old-kingdom/03-great-sphinx-giza.jpg',
        title: {
          ar: 'أبو الهول العظيم بالجيزة وأمامه معبد الوادي',
          en: 'The Great Sphinx of Giza',
        },
        description: {
          ar: 'تمثال ضخم منحوت في صخر هضبة الجيزة يجمع بين جسد الأسد وملامح الملك، منسوب في الأرجح للملك خفرع.',
          en: 'Monolithic limestone statue carved from Giza bedrock, generally attributed to Pharaoh Khafre.',
        },
        periodOrDate: {
          ar: 'الأسرة الرابعة (حوالي 2550 ق.م) · تصوير 2023',
          en: '4th Dynasty (c. 2550 BCE) · Photo 2023',
        },
        sourceName: {
          ar: 'منطقة آثار الهرم · ويكيميديا كومنز',
          en: 'Giza Plateau via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Great_Sphinx_of_Giza_(%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D9%87%D9%88%D9%84).jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Petar Milošević',
      },
      {
        id: 'ok-bent-pyramid',
        src: '/era-photos/old-kingdom/04-bent-pyramid-dahshur.jpg',
        title: {
          ar: 'الهرم المنحني للملك سنفرو — دهشور',
          en: 'Bent Pyramid of Sneferu at Dahshur',
        },
        description: {
          ar: 'أحد أهرامات الملك سنفرو التجريبية في دهشور ويتميز باحتفاظه بنسبة كبيرة من الكساء الجيري الأبيض الأصلي.',
          en: 'Sneferu’s transitional pyramid at Dahshur preserving much of its original polished Tura limestone casing.',
        },
        periodOrDate: {
          ar: 'الأسرة الرابعة (حوالي 2600 ق.م) · تصوير 2012',
          en: '4th Dynasty (c. 2600 BCE) · Photo 2012',
        },
        sourceName: {
          ar: 'منطقة دهشور الأثرية · ويكيميديا كومنز',
          en: 'Dahshur Royal Necropolis via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bent_Pyramid_featuring_the_original_polished_limestone_outer_casing_that_the_pyramids_used_to_have_(14616487960).jpg',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
        attribution: 'Jorge Láscar',
      },
      {
        id: 'ok-khafre-enthroned',
        src: '/era-photos/old-kingdom/05-khafre-enthroned.jpg',
        title: {
          ar: 'تمثال الملك خفرع من الديوريت — المتحف المصري بالقاهرة',
          en: 'Khafre Enthroned in Diorite — Egyptian Museum, Cairo',
        },
        description: {
          ar: 'تحفة النحت الملكي في الدولة القديمة؛ يُظهر الملك خفرع على عرشه ويحتضن رأسه الصقر حورس بجناحيه.',
          en: 'Masterpiece of Old Kingdom sculpture in anorthosite gneiss showing Horus sheltering Khafre’s head.',
        },
        periodOrDate: {
          ar: 'الأسرة الرابعة (حوالي 2550 ق.م) · تصوير 2015',
          en: '4th Dynasty (c. 2550 BCE) · Photo 2015',
        },
        sourceName: {
          ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
          en: 'Egyptian Museum, Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Khafre_Enthroned,_three-quarter_view.JPG',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'A. Parrot',
      },
      {
        id: 'ok-seated-scribe',
        src: '/era-photos/old-kingdom/06-seated-scribe-louvre.jpg',
        title: {
          ar: 'تمثال الكاتب الجالس — سقارة (متحف اللوفر)',
          en: 'The Seated Scribe from Saqqara (Louvre Museum)',
        },
        description: {
          ar: 'تمثال من الحجر الجيري الملون ذو عيون مطعمة بالبلور الصخري، يُجسّد مكانة الكاتب والإداري في الدولة القديمة.',
          en: 'Painted limestone statue with rock-crystal inlaid eyes celebrating the scribal profession at Saqqara.',
        },
        periodOrDate: {
          ar: 'الأسرة الرابعة أو الخامسة (حوالي 2600 – 2350 ق.م) · تصوير 2009',
          en: '4th–5th Dynasty (c. 2600 – 2350 BCE) · Photo 2009',
        },
        sourceName: {
          ar: 'متحف اللوفر · ويكيميديا كومنز',
          en: 'Louvre Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Seated_Scribe_at_the_Louvre,_Paris_16_April_2009.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Gbaotic',
      },
      {
        id: 'ok-unas-pyramid',
        src: '/era-photos/old-kingdom/07-pyramid-of-unas.jpg',
        title: {
          ar: 'هرم الملك أوناس بسقارة — مهد متون الأهرام',
          en: 'Pyramid of Unas at Saqqara (5th Dynasty)',
        },
        description: {
          ar: 'شُيّد لآخر ملوك الأسرة الخامسة، واحتوت حجرته الداخلية على أول نسخة منقوشة من متون الأهرام الجنائزية.',
          en: 'Fifth Dynasty pyramid whose subterranean chambers preserve the earliest carved Pyramid Texts.',
        },
        periodOrDate: {
          ar: 'نهاية الأسرة الخامسة (حوالي 2350 ق.م) · تصوير 2023',
          en: 'Late 5th Dynasty (c. 2350 BCE) · Photo 2023',
        },
        sourceName: {
          ar: 'جبانة سقارة الأثرية · ويكيميديا كومنز',
          en: 'Saqqara Necropolis via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pyramid_of_Unas_at_Saqqara.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Darer101',
      },
    ],
  },

  'first-intermediate': {
    cover: {
      id: 'fi-cover-mesehti',
      src: '/era-photos/first-intermediate/01-mesehti-soldiers.jpg',
      isCover: true,
      title: {
        ar: 'نموذج خشبي لكتيبة جنود من مقبرة مسحتي — أسيوط',
        en: 'Wooden Model Soldiers from the Tomb of Mesehti (Asyut)',
      },
      description: {
        ar: 'نماذج خشبية ملونة لصف من الجنود المصريين بالرماح والدروع من مقبرة حاكم إقليم أسيوط في نهاية العصر الانتقالي الأول.',
        en: 'Painted wooden funerary troop model from the nomarch tomb of Mesehti at Asyut, reflecting regional power.',
      },
      periodOrDate: {
        ar: 'الأسرتان العاشرة/الحادية عشرة (حوالي 2100 – 2040 ق.م)',
        en: '10th–11th Dynasty (c. 2100 – 2040 BCE)',
      },
      sourceName: {
        ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
        en: 'Egyptian Museum, Cairo via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mesehtisoldiers.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      attribution: 'Udimu',
    },
    gallery: [
      {
        id: 'fi-moalla-tomb',
        src: '/era-photos/first-intermediate/02-moalla-ankhtifi-tomb.jpg',
        title: {
          ar: 'المقبرة الصخرية لحاكم الإقليم عنخ تيفي — المعلا (جنوب الأقصر)',
          en: 'Rock-Cut Tomb of Nomarch Ankhtifi at El-Mo’alla',
        },
        description: {
          ar: 'المدخل الصخري لمقبرة عنخ تيفي الذي سجل على جدرانها سيرة حكمه للأقاليم الجنوبية ومجاعات العصر الانتقالي الأول.',
          en: 'Cliffside necropolis tomb of Ankhtifi, famous for his autobiographical inscriptions during regional division.',
        },
        periodOrDate: {
          ar: 'الأسرتان التاسعة والعاشرة (حوالي 2100 ق.م) · تصوير 2009',
          en: '9th–10th Dynasty (c. 2100 BCE) · Photo 2009',
        },
        sourceName: {
          ar: 'موقع المعلا الأثري بالأقصر · ويكيميديا كومنز',
          en: 'El-Mo’alla Archaeological Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MoallaTombAnkhtifi.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Roland Unger',
      },
      {
        id: 'fi-moalla-interior',
        src: '/era-photos/first-intermediate/03-moalla-ankhtifi-interior.jpg',
        title: {
          ar: 'الأعمدة والنقوش الملونة داخل مقبرة عنخ تيفي بالمعلا',
          en: 'Painted Pillars Inside the Tomb of Ankhtifi',
        },
        description: {
          ar: 'صالة الأعمدة الصخرية غير المنتظمة والنقوش الإقليمية المميزة لفنون الأقاليم المصرية خلال العصر الانتقالي الأول.',
          en: 'Rock-cut pillared hall preserving vivid provincial wall paintings characteristic of the First Intermediate Period.',
        },
        periodOrDate: {
          ar: 'حوالي 2100 ق.م · تصوير 2009',
          en: 'c. 2100 BCE · Photo 2009',
        },
        sourceName: {
          ar: 'موقع المعلا الأثري بالأقصر · ويكيميديا كومنز',
          en: 'El-Mo’alla Archaeological Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MoallaTombAnkhtifiInside2.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Roland Unger',
      },
      {
        id: 'fi-ituerneheh-stela',
        src: '/era-photos/first-intermediate/04-stela-ituerneheh.jpg',
        title: {
          ar: 'لوحة جنائزية للعمدة إيتوإرنحح — نجع الدير (سوهاج)',
          en: 'Painted Limestone Stela of Mayor Ituerneheh (Naga el-Deir)',
        },
        description: {
          ar: 'لوحة من الحجر الجيري الملون توثق النمط الفني الإقليمي في صعيد مصر خلال العصر الانتقالي الأول.',
          en: 'Provincial limestone funerary stela from Naga el-Deir demonstrating distinctive First Intermediate iconography.',
        },
        periodOrDate: {
          ar: 'حوالي 2120 – 2040 ق.م · تصوير 2016',
          en: 'c. 2120 – 2040 BCE · Photo 2016',
        },
        sourceName: {
          ar: 'متحف هارفارد للشرق الأدنى القديم · ويكيميديا كومنز',
          en: 'Harvard Museum of the Ancient Near East via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stela_of_the_mayor_Ituerneheh,_Egypt,_possibly_from_Naga-ed-Deir,_First_Intermediate_Period,_c._210-2040_BC,_painted_limestone_-_Harvard_Semitic_Museum_-_Cambridge,_MA_-_DSC06206.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/licenses/',
        attribution: 'Daderot',
      },
      {
        id: 'fi-mery-stela-turin',
        src: '/era-photos/first-intermediate/05-stela-of-mery-turin.jpg',
        title: {
          ar: 'لوحة مري الجنائزية من الحجر الجيري — المتحف المصري بتورينو',
          en: 'Funerary Stela of Mery — Museo Egizio, Turin',
        },
        description: {
          ar: 'لوحة من الحجر الجيري المنحوت بنقش غائر تعبر عن التطور الشخصي لنصوص القرابين في العصر الانتقالي الأول.',
          en: 'Carved limestone offering stela from Upper Egypt preserved in the Museo Egizio collection.',
        },
        periodOrDate: {
          ar: 'حوالي 2150 – 2055 ق.م',
          en: 'c. 2150 – 2055 BCE',
        },
        sourceName: {
          ar: 'المتحف المصري بتورينو · ويكيميديا كومنز',
          en: 'Museo Egizio, Turin via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stela_of_Mery,_limestone_-_Museo_Egizio,_Turin_S_1269_p01.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'Museo Egizio Torino Archive',
      },
      {
        id: 'fi-anhurnakht-stela',
        src: '/era-photos/first-intermediate/06-stela-anhurnakht-bm.jpg',
        title: {
          ar: 'لوحة أنحور نخت وزوجته — نجع الدير (المتحف البريطاني)',
          en: 'Tomb Stela of Anhurnakht from Naga el-Deir (British Museum)',
        },
        description: {
          ar: 'لوحة جنائزية من القرن الحادي والعشرين ق.م تصور المتوفى مع زوجته والخدم وهم يقدمون القرابين.',
          en: 'Twenty-first century BCE limestone tomb stela depicting Anhurnakht, his wife, and offering bearers.',
        },
        periodOrDate: {
          ar: 'القرن 21 ق.م (العصر الانتقالي الأول)',
          en: '21st Century BCE (First Intermediate Period)',
        },
        sourceName: {
          ar: 'المتحف البريطاني · ويكيميديا كومنز',
          en: 'British Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tomb_stela_of_Anhurnakht,_First_Intermediate_Period,_21st_century_BCE,_Naga_el-Deir,_British_Museum.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'SpeakingArch',
      },
    ],
  },

  'middle-kingdom': {
    cover: {
      id: 'mk-cover-mentuhotep',
      src: '/era-photos/middle-kingdom/01-mentuhotep-deir-el-bahari.jpg',
      isCover: true,
      title: {
        ar: 'المعبد الجنائزي للملك منتوحتب الثاني — الدير البحري بالأقصر',
        en: 'Mortuary Temple of Mentuhotep II at Deir el-Bahari',
      },
      description: {
        ar: 'أطلال المعبد ذي المدرجات الذي شيده منتوحتب الثاني بعد إعادة توحيد مصر، وألهم العمارة المصرية لقرون.',
        en: 'Terraced mortuary complex erected by Mentuhotep II after reunifying Egypt around 2055 BCE.',
      },
      periodOrDate: {
        ar: 'الأسرة الحادية عشرة (حوالي 2055 – 2004 ق.م) · تصوير 2009',
        en: '11th Dynasty (c. 2055 – 2004 BCE) · Photo 2009',
      },
      sourceName: {
        ar: 'البر الغربي بالأقصر · ويكيميديا كومنز',
        en: 'Theban Necropolis via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mentuhotep_II_Deir_el-Bahari.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      attribution: 'Rémih',
    },
    gallery: [
      {
        id: 'mk-white-chapel',
        src: '/era-photos/middle-kingdom/02-white-chapel-karnak.jpg',
        title: {
          ar: 'المقصورة البيضاء للملك سنوسرت الأول — المتحف المفتوح بالكرنك',
          en: 'White Chapel of Senusret I (Karnak Open Air Museum)',
        },
        description: {
          ar: 'مقصورة احتفالية رائعة من الحجر الجيري شُيدت لعيد الحب-سد، وتنقش أعمدتها قائمة أقاليم مصر ومقاييس النيل.',
          en: 'Reconstructed limestone jubilee kiosk featuring exquisite reliefs listing Egyptian nomes and Nile flood cubits.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية عشرة (حوالي 1950 ق.م) · تصوير 2024',
          en: '12th Dynasty (c. 1950 BCE) · Photo 2024',
        },
        sourceName: {
          ar: 'معابد الكرنك بالأقصر · ويكيميديا كومنز',
          en: 'Karnak Open Air Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:White_Chapel_of_Senusret_I_in_Karnak_Open_Air_Museum_01.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Marsupium',
      },
      {
        id: 'mk-beni-hasan',
        src: '/era-photos/middle-kingdom/03-beni-hasan-khety.jpg',
        title: {
          ar: 'مقبرة خيتي الصخرية ذات الأعمدة — بني حسن بالمنيا',
          en: 'Rock-Cut Tomb of Khety at Beni Hasan (Minya)',
        },
        description: {
          ar: 'نموذج شهير لمقابر حكام أقاليم الدولة الوسطى المنحوتة في الجبل الشرقي وتتميز بأعمدتها البروتودورية ونقوش الرياضة والحياة اليومية.',
          en: 'Governor tomb carved into the cliffs of Middle Egypt with lotus columns and daily-life wall scenes.',
        },
        periodOrDate: {
          ar: 'الأسرة الحادية عشرة/الثانية عشرة (حوالي 2000 ق.م)',
          en: '11th–12th Dynasty (c. 2000 BCE)',
        },
        sourceName: {
          ar: 'مقابر بني حسن بالمنيا · ويكيميديا كومنز',
          en: 'Beni Hasan Necropolis via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beni_hasan_tomb_of_khety.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Udimu',
      },
      {
        id: 'mk-senusret-iii',
        src: '/era-photos/middle-kingdom/04-senusret-iii-bm.jpg',
        title: {
          ar: 'ثلاثة تماثيل من الجرانيت الأسود للملك سنوسرت الثالث',
          en: 'Three Black Granite Statues of Senusret III (British Museum)',
        },
        description: {
          ar: 'تماثيل من معبد الدير البحري تجسد الواقعية النفسية العميقة في نحت ملامح الملك سنوسرت الثالث خلال الأسرة الثانية عشرة.',
          en: 'Granite royal sculptures from Deir el-Bahari renowned for the psychological realism of Middle Kingdom portraiture.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية عشرة (حوالي 1870 – 1831 ق.م) · تصوير 2025',
          en: '12th Dynasty (c. 1870 – 1831 BCE) · Photo 2025',
        },
        sourceName: {
          ar: 'المتحف البريطاني · ويكيميديا كومنز',
          en: 'British Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Statues_of_Senusret_III,_British_Museum_01.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: '14GTR',
      },
      {
        id: 'mk-pectoral-lahun',
        src: '/era-photos/middle-kingdom/05-sithathoryunet-pectoral.jpg',
        title: {
          ar: 'صدرية وقلادة الأميرة سات حتحور يونت باسم سنوسرت الثاني — اللاهون',
          en: 'Pectoral of Princess Sithathoriunet with Cartouche of Senusret II',
        },
        description: {
          ar: 'تحفة صياغة الذهب المطعمة بالعقيق واللازورد والفيروز من كنز اللاهون بالفيوم في عهد الأسرة الثانية عشرة.',
          en: 'Gold cloisonné pectoral inlaid with carnelian, turquoise, and lapis lazuli excavated from El-Lahun.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية عشرة (حوالي 1887 – 1878 ق.م)',
          en: '12th Dynasty (c. 1887 – 1878 BCE)',
        },
        sourceName: {
          ar: 'متحف المتروبوليتان للفنون · ويكيميديا كومنز',
          en: 'The Metropolitan Museum of Art via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pectoral_and_Necklace_of_Sithathoryunet_with_the_Name_of_Senwosret_II_MET_16.1.3a_b_EGDP019658.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'The Metropolitan Museum of Art',
      },
      {
        id: 'mk-hawara-pyramid',
        src: '/era-photos/middle-kingdom/06-hawara-pyramid.jpg',
        title: {
          ar: 'هرم أمنمحات الثالث بالهوارة — الفيوم',
          en: 'Pyramid of Amenemhat III at Hawara (Fayoum)',
        },
        description: {
          ar: 'بُني قلبه من الطوب اللبن المغطى قديمًا بالحجر الجيري إلى جانب معبده الجنائزي الضخم المعروف تاريخيًا باللابيرنث.',
          en: 'Late 12th Dynasty mudbrick-core pyramid built by Amenemhat III beside the famed Labyrinth complex.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية عشرة (حوالي 1855 – 1808 ق.م) · تصوير 2006',
          en: '12th Dynasty (c. 1855 – 1808 BCE) · Photo 2006',
        },
        sourceName: {
          ar: 'منطقة هوارة بالفيوم · ويكيميديا كومنز',
          en: 'Hawara Archaeological Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hawara_Pyramid_05.JPG',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Einsamer Schütze',
      },
    ],
  },

  'second-intermediate': {
    cover: {
      id: 'si-cover-kamose',
      src: '/era-photos/second-intermediate/01-kamose-victory-stele.jpg',
      isCover: true,
      title: {
        ar: 'لوحة انتصار الملك كامس — متحف الأقصر',
        en: 'Second Victory Stele of King Kamose — Luxor Museum',
      },
      description: {
        ar: 'لوحة تاريخية من الحجر الجيري عُثر عليها بالكرنك وتسجل حملات الملك كامس الطيبي لتحرير مصر من الهكسوس في أواريس.',
        en: 'Limestone victory stele from Karnak narrating Pharaoh Kamose’s war of liberation against the Hyksos at Avaris.',
      },
      periodOrDate: {
        ar: 'نهاية الأسرة السابعة عشرة (حوالي 1555 – 1550 ق.م) · تصوير 2019',
        en: 'Late 17th Dynasty (c. 1555 – 1550 BCE) · Photo 2019',
      },
      sourceName: {
        ar: 'متحف الأقصر · ويكيميديا كومنز',
        en: 'Luxor Museum via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kamose_Siegesstele_Luxor_Museum_01.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
      attribution: 'Olaf Tausch',
    },
    gallery: [
      {
        id: 'si-tell-el-daba',
        src: '/era-photos/second-intermediate/02-tell-el-daba-avaris.jpg',
        title: {
          ar: 'موقع تل الضبعة الأثري (أواريس القديمة) — الشرقية',
          en: 'Archaeological Site of Tell el-Dab’a (Ancient Avaris)',
        },
        description: {
          ar: 'الموقع الأثري لعاصمة الهكسوس القديمة في شرق الدلتا حيث كشفت الحفائر عن القصور والمعابد ومخازن التجارة المتوسطية.',
          en: 'Excavation site of ancient Avaris in the Eastern Nile Delta, capital of the 15th Hyksos Dynasty.',
        },
        periodOrDate: {
          ar: 'الأسرة الخامسة عشرة (حوالي 1650 – 1550 ق.م) · تصوير 2013',
          en: '15th Dynasty (c. 1650 – 1550 BCE) · Photo 2013',
        },
        sourceName: {
          ar: 'تل الضبعة بمحافظة الشرقية · ويكيميديا كومنز',
          en: 'Tell el-Dab’a Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tell_el-Daba.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Didia',
      },
      {
        id: 'si-khayan-scarab',
        src: '/era-photos/second-intermediate/03-khayan-scarab.jpg',
        title: {
          ar: 'جعران حجري يحمل اسم الملك الهكسوسي خيان — متحف المتروبوليتان',
          en: 'Steatite Scarab of Hyksos King Khayan',
        },
        description: {
          ar: 'ختم جعراني من الحجر الصابوني يحمل اللقب الملكي للملك خيان من الأسرة الخامسة عشرة بالهيروغليفية.',
          en: 'Inscribed steatite scarab seal bearing the royal throne name of 15th Dynasty Hyksos ruler Khayan.',
        },
        periodOrDate: {
          ar: 'الأسرة الخامسة عشرة (حوالي 1610 – 1580 ق.م)',
          en: '15th Dynasty (c. 1610 – 1580 BCE)',
        },
        sourceName: {
          ar: 'متحف المتروبوليتان للفنون · ويكيميديا كومنز',
          en: 'The Metropolitan Museum of Art via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Scarab_with_the_Name_of_the_Hyksos_King_Khayan_MET_D_457_bottom.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'The Metropolitan Museum of Art',
      },
      {
        id: 'si-rishi-coffin',
        src: '/era-photos/second-intermediate/04-rishi-coffin-met.jpg',
        title: {
          ar: 'تابوت ريشي مزخرف بالأجنحة — طيبة (الأسرة السابعة عشرة)',
          en: 'Feathered Rishi Coffin from Thebes (17th Dynasty)',
        },
        description: {
          ar: 'طراز التوابيت الخشبية المميزة للأسرة السابعة عشرة بطيبة والمزينة بأجنحة حماية ملونة تحيط بالمتوفى.',
          en: 'Distinctive 17th Dynasty anthropoid coffin adorned with protective feathered wing motifs from Thebes.',
        },
        periodOrDate: {
          ar: 'الأسرة السابعة عشرة (حوالي 1640 – 1550 ق.م)',
          en: '17th Dynasty (c. 1640 – 1550 BCE)',
        },
        sourceName: {
          ar: 'متحف المتروبوليتان للفنون · ويكيميديا كومنز',
          en: 'The Metropolitan Museum of Art via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rishi_coffin_MET_14.10.1_223941_16-bit.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'The Metropolitan Museum of Art',
      },
      {
        id: 'si-sobekemsaf',
        src: '/era-photos/second-intermediate/05-sobekemsaf-statue.jpg',
        title: {
          ar: 'تمثال من الجرانيت الأحمر للملك سوبك إم ساف الأول',
          en: 'Red Granite Seated Statue of King Sobekemsaf I',
        },
        description: {
          ar: 'تمثال ملكي جرانيتي يوضح استمرارية تقاليد النحت الملكي في طيبة خلال العصر الانتقالي الثاني.',
          en: 'Granite royal statue of Sobekemsaf I demonstrating continuity of Theban royal workshop traditions.',
        },
        periodOrDate: {
          ar: 'العصر الانتقالي الثاني (حوالي 1630 ق.م) · تصوير 2023',
          en: 'Second Intermediate Period (c. 1630 BCE) · Photo 2023',
        },
        sourceName: {
          ar: 'المتحف البريطاني · ويكيميديا كومنز',
          en: 'British Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Red_granite_seated_statue_of_Sobekemsaf_I.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Sanjay ach',
      },
      {
        id: 'si-intef-crown',
        src: '/era-photos/second-intermediate/06-intef-diadem-crown.jpg',
        title: {
          ar: 'تاج وإكليل فضي مذهب للملك نب خبر رع إنتف — الأسرة 17',
          en: 'Silver & Gold Diadem of Nubkheperre Intef (17th Dynasty)',
        },
        description: {
          ar: 'إكليل ملكي من الفضة يتقدمه صِلّ ذهبي مطعم من ذراع النيل بطيبة خلال عصر كفاح الأسرة السابعة عشرة.',
          en: 'Royal silver diadem with inlaid gold uraeus associated with 17th Dynasty Theban Pharaoh Nubkheperre Intef.',
        },
        periodOrDate: {
          ar: 'الأسرة السابعة عشرة (حوالي 1570 ق.م) · تصوير 2009',
          en: '17th Dynasty (c. 1570 BCE) · Photo 2009',
        },
        sourceName: {
          ar: 'المتحف الوطني للآثار في ليدن · ويكيميديا كومنز',
          en: 'Rijksmuseum van Oudheden via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:17th_Dynasty_Crown_Nubkheperre_Intef.jpg',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
        attribution: 'Rob Koopman',
      },
    ],
  },

  'new-kingdom': {
    cover: {
      id: 'nk-cover-karnak',
      src: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg',
      isCover: true,
      title: {
        ar: 'بهو الأعمدة الكبرى في معابد الكرنك — الأقصر',
        en: 'Great Hypostyle Hall at Karnak Temple, Luxor',
      },
      description: {
        ar: 'قاعة الـ 134 عمودًا من الحجر الرملي المنقوش في قلب معبد آمون بالكرنك، أُنشئت في عهد سيتي الأول ورمسيس الثاني.',
        en: 'Colossal 134-column sandstone hall built under Seti I and Ramesses II within the Precinct of Amun-Ra.',
      },
      periodOrDate: {
        ar: 'الأسرة التاسعة عشرة (حوالي 1290 – 1213 ق.م) · تصوير 2022',
        en: '19th Dynasty (c. 1290 – 1213 BCE) · Photo 2022',
      },
      sourceName: {
        ar: 'مجمع معابد الكرنك بالأقصر · ويكيميديا كومنز',
        en: 'Karnak Temple Complex via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Templo_de_Karnak,_Luxor,_Egipto,_2022-04-03,_DD_142.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      attribution: 'Diego Delso',
    },
    gallery: [
      {
        id: 'nk-hatshepsut',
        src: '/era-photos/new-kingdom/02-hatshepsut-temple.jpg',
        title: {
          ar: 'معبد الملكة حتشبسوت الجنائزي (جسر جسرو) — الدير البحري',
          en: 'Mortuary Temple of Hatshepsut at Deir el-Bahari',
        },
        description: {
          ar: 'المعبد المدرج المندمج في منحدرات جبل القرنة، صممه سننموت ويوثق بعثة بلاد بونت على جدرانه.',
          en: 'Terraced cliffside temple designed by Senenmut, famous for reliefs of the maritime expedition to Punt.',
        },
        periodOrDate: {
          ar: 'الأسرة الثامنة عشرة (حوالي 1473 – 1458 ق.م) · تصوير 2022',
          en: '18th Dynasty (c. 1473 – 1458 BCE) · Photo 2022',
        },
        sourceName: {
          ar: 'الدير البحري بالأقصر · ويكيميديا كومنز',
          en: 'Deir el-Bahari UNESCO Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Templo_funerario_de_Hatshepsut,_Valle_de_las_Reyes,_Luxor,_Egipto,_2022-04-03,_DD_118.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Diego Delso',
      },
      {
        id: 'nk-abu-simbel',
        src: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg',
        title: {
          ar: 'معبد رمسيس الثاني الكبير المنحوت في الصخر — أبو سمبل',
          en: 'Great Rock-Cut Temple of Ramesses II at Abu Simbel',
        },
        description: {
          ar: 'واجهة المعبد الأعظم بتماثيل رمسيس الثاني الأربعة بارتفاع 20 مترًا في النوبة، نُقل في حملة إنقاذ اليونسكو الدولية.',
          en: 'Monumental rock-hewn temple of Ramesses II relocated during UNESCO’s international Nubian salvage campaign.',
        },
        periodOrDate: {
          ar: 'الأسرة التاسعة عشرة (حوالي 1264 – 1244 ق.م) · تصوير 2022',
          en: '19th Dynasty (c. 1264 – 1244 BCE) · Photo 2022',
        },
        sourceName: {
          ar: 'معبد أبو سمبل بأسوان · ويكيميديا كومنز',
          en: 'Abu Simbel UNESCO Monument via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Templo_de_Rams%C3%A9s_II,_Abu_Simbel,_Egipto,_2022-04-02,_DD_03.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Diego Delso',
      },
      {
        id: 'nk-tut-mask',
        src: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg',
        title: {
          ar: 'القناع الجنائزي الذهبي للملك توت عنخ آمون — مقبرة KV62',
          en: 'Gold Funerary Mask of Tutankhamun (Tomb KV62)',
        },
        description: {
          ar: 'أشهر قطعة أثرية من الأسرة الثامنة عشرة؛ مصنوعة من الذهب الخالص المطعم باللازورد والعقيق والكوارتز.',
          en: 'Iconic 11-kilogram solid gold mask inlaid with lapis lazuli, quartz, obsidian, and turquoise.',
        },
        periodOrDate: {
          ar: 'الأسرة الثامنة عشرة (حوالي 1327 ق.م) · تصوير 2003',
          en: '18th Dynasty (c. 1327 BCE) · Photo 2003',
        },
        sourceName: {
          ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
          en: 'Egyptian Museum, Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mask_of_Tutankhamun_2003-12-07.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Bjørn Christian Tørrissen',
      },
      {
        id: 'nk-luxor-temple',
        src: '/era-photos/new-kingdom/05-luxor-temple-pylon.jpg',
        title: {
          ar: 'الصرح الأول وتماثيل رمسيس الثاني — معبد الأقصر',
          en: 'First Pylon & Colossal Statues at Luxor Temple',
        },
        description: {
          ar: 'واجهة معبد الأقصر ومسلة رمسيس الثاني في نهاية طريق الكباش التاريخي شرق النيل.',
          en: 'Monumental entrance pylon, obelisk, and seated colossi of Ramesses II at Luxor Temple.',
        },
        periodOrDate: {
          ar: 'الأسرتان الثامنة عشرة والتاسعة عشرة · تصوير 2022',
          en: '18th–19th Dynasties · Photo 2022',
        },
        sourceName: {
          ar: 'معبد الأقصر · ويكيميديا كومنز',
          en: 'Luxor Temple via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Templo_de_Luxor,_Luxor,_Egipto,_2022-04-01,_DD_02.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Diego Delso',
      },
      {
        id: 'nk-valley-kings',
        src: '/era-photos/new-kingdom/06-valley-of-the-kings.jpg',
        title: {
          ar: 'بانوراما وادي الملوك بالبر الغربي للأقصر',
          en: 'Panoramic View of the Valley of the Kings (Thebes)',
        },
        description: {
          ar: 'الجبانة الملكية لملوك الدولة الحديثة أسفل قمة القرنة الهرمية الطبيعية بالضفة الغربية لطيبة.',
          en: 'Royal necropolis of New Kingdom pharaohs nestled beneath the natural peak of al-Qurn on Luxor’s West Bank.',
        },
        periodOrDate: {
          ar: 'حوالي 1539 – 1075 ق.م · تصوير 2007',
          en: 'c. 1539 – 1075 BCE · Photo 2007',
        },
        sourceName: {
          ar: 'وادي الملوك بالأقصر · ويكيميديا كومنز',
          en: 'Valley of the Kings UNESCO Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Thebes,_Luxor,_Egypt,_Panoramic_view_of_the_Valley_of_the_Kings.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Vyacheslav Argenberg',
      },
      {
        id: 'nk-nefertiti-bust',
        src: '/era-photos/new-kingdom/07-nefertiti-bust.jpg',
        title: {
          ar: 'التمثال النصفي الملون للملكة نفرتيتي — فن تل العمارنة',
          en: 'Painted Limestone Bust of Queen Nefertiti (Amarna Period)',
        },
        description: {
          ar: 'نحت من الحجر الجيري المغطى بالجص الملون من ورشة المثال تحتمس بأخيتاتون في عهد الأسرة الثامنة عشرة.',
          en: 'Stucco-coated limestone bust sculpted in Thutmose’s workshop at Akhetaten (Amarna) during Dynasty 18.',
        },
        periodOrDate: {
          ar: 'عهد أخناتون (حوالي 1345 ق.م) · تصوير 2009',
          en: 'Amarna Period (c. 1345 BCE) · Photo 2009',
        },
        sourceName: {
          ar: 'متحف برلين الجديد · ويكيميديا كومنز',
          en: 'Neues Museum, Berlin via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nofretete_Neues_Museum.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Philip Pikart',
      },
    ],
  },

  'third-intermediate': {
    cover: {
      id: 'ti-cover-psusennes-mask',
      src: '/era-photos/third-intermediate/01-psusennes-gold-mask.jpg',
      isCover: true,
      title: {
        ar: 'القناع الجنائزي الذهبي للملك بسوسنس الأول — تانيس (المتحف المصري)',
        en: 'Gold Funerary Mask of Psusennes I from Tanis (JE 85913)',
      },
      description: {
        ar: 'تحفة ذهبية مطعمة باللازورد من مقبرة الملك بسوسنس الأول السليمة التي اكتشفها بيير مونتيه في تانيس.',
        en: 'Solid gold funerary mask inlaid with lapis lazuli discovered in the intact royal tomb of Psusennes I at Tanis.',
      },
      periodOrDate: {
        ar: 'الأسرة الحادية والعشرون (حوالي 1047 – 1001 ق.م) · تصوير 2025',
        en: '21st Dynasty (c. 1047 – 1001 BCE) · Photo 2025',
      },
      sourceName: {
        ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
        en: 'Egyptian Museum, Cairo via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gold_Funerary_Mask_of_Psusennes_I_%E2%80%94_JE_85913_(55561691618).jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      attribution: 'Nate Loper',
    },
    gallery: [
      {
        id: 'ti-psusennes-silver',
        src: '/era-photos/third-intermediate/02-psusennes-silver-coffin.jpg',
        title: {
          ar: 'التابوت الفضي الخالص للملك بسوسنس الأول — تانيس',
          en: 'Solid Silver Anthropoid Coffin of Psusennes I (Tanis)',
        },
        description: {
          ar: 'يُعرف الملك بسوسنس الأول بالفرعون الفضي لامتلاكه هذا التابوت المصنوع من الفضة النقية التي كانت أندر من الذهب في مصر.',
          en: 'Extraordinary pure silver anthropoid sarcophagus earned Psusennes I the moniker "the Silver Pharaoh."',
        },
        periodOrDate: {
          ar: 'الأسرة الحادية والعشرون (حوالي 1001 ق.م) · تصوير 2025',
          en: '21st Dynasty (c. 1001 BCE) · Photo 2025',
        },
        sourceName: {
          ar: 'المتحف المصري بالقاهرة · ويكيميديا كومنز',
          en: 'Egyptian Museum, Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Silver_Sarcophagus_of_Psusennes_I.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'DrMoschi',
      },
      {
        id: 'ti-tanis-tombs',
        src: '/era-photos/third-intermediate/03-tanis-royal-tombs.jpg',
        title: {
          ar: 'الجبانة الملكية في تانيس (صان الحجر) — مدخل مقبرة بسوسنس',
          en: 'Royal Necropolis of Tanis (San el-Hagar), Eastern Delta',
        },
        description: {
          ar: 'غرف الدفن الملكية المبنية من الكتل الحجرية داخل حرم معبد آمون بتانيس عاصمة الشمال خلال الأسرتين 21 و22.',
          en: 'Stone-lined royal burial chambers inside the Amun temple precinct of Tanis, northern capital of Dynasties 21–22.',
        },
        periodOrDate: {
          ar: 'الأسرتان 21 – 22 (1069 – 715 ق.م) · تصوير 2000',
          en: 'Dynasties 21–22 (1069 – 715 BCE) · Photo 2000',
        },
        sourceName: {
          ar: 'موقع صان الحجر بالشرقية · ويكيميديا كومنز',
          en: 'Tanis Archaeological Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:TanisTombsGroup-Psusen2.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Roland Unger',
      },
      {
        id: 'ti-taharqa-kiosk',
        src: '/era-photos/third-intermediate/04-taharqa-kiosk-karnak.jpg',
        title: {
          ar: 'كشك الملك طهارقا ذو العمود الباقي — الفناء الأول بالكرنك',
          en: 'Kiosk of Kushite Pharaoh Taharqa at Karnak Temple',
        },
        description: {
          ar: 'عمود بردي شاهق يبلغ ارتفاعه نحو 21 مترًا من كشك طهارقا بالكرنك، رمزًا لنهضة الأسرة الخامسة والعشرين.',
          en: 'Monumental 21-meter papyrus column standing from Pharaoh Taharqa’s 25th Dynasty ceremonial kiosk at Karnak.',
        },
        periodOrDate: {
          ar: 'الأسرة الخامسة والعشرون (690 – 664 ق.م) · تصوير 2016',
          en: '25th Dynasty (690 – 664 BCE) · Photo 2016',
        },
        sourceName: {
          ar: 'معابد الكرنك بالأقصر · ويكيميديا كومنز',
          en: 'Karnak Temple via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Taharqa%27s_kiosk._Karnak_Temple.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'EditorfromMars',
      },
      {
        id: 'ti-bubastite-portal',
        src: '/era-photos/third-intermediate/05-bubastite-portal-karnak.jpg',
        title: {
          ar: 'بوابة البوباسطيين (نقوش الملك شيشنق الأول) — الكرنك',
          en: 'Bubastite Portal of King Shoshenq I at Karnak',
        },
        description: {
          ar: 'بوابة ونقش تذكاري يوثق خراطيش وحملات الملك شيشنق الأول مؤسس الأسرة الثانية والعشرين في تل بسطة والكرنك.',
          en: 'Exterior relief gate at Karnak documenting the 22nd Dynasty campaigns and cartouches of Shoshenq I.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية والعشرون (حوالي 943 – 922 ق.م) · تصوير 2006',
          en: '22nd Dynasty (c. 943 – 922 BCE) · Photo 2006',
        },
        sourceName: {
          ar: 'معابد الكرنك بالأقصر · ويكيميديا كومنز',
          en: 'Karnak Temple via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bubastis_portal_at_Karnak.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Markh',
      },
      {
        id: 'ti-karomama-louvre',
        src: '/era-photos/third-intermediate/06-karomama-louvre.jpg',
        title: {
          ar: 'تمثال الزوجة الإلهية لآمون كاروماما مريت موت — برونز مطعم بالذهب',
          en: 'Gold-Inlaid Bronze Statue of Karomama Meritmut (Louvre)',
        },
        description: {
          ar: 'ذروة صناعة البرونز المطعم بالذهب والفضة والإلكتروم في العصر الانتقالي الثالث خلال الأسرة الثانية والعشرين.',
          en: 'Masterwork of 22nd Dynasty metallurgy cast in bronze with gold, silver, and electrum inlays.',
        },
        periodOrDate: {
          ar: 'الأسرة الثانية والعشرون (حوالي 870 – 840 ق.م)',
          en: '22nd Dynasty (c. 870 – 840 BCE)',
        },
        sourceName: {
          ar: 'متحف اللوفر · ويكيميديا كومنز',
          en: 'Louvre Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Karomama_Meritmut-N_500-IMG_2449-gradient.jpg',
        license: 'CC BY-SA 3.0 fr',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/fr/deed.en',
        attribution: 'Rama',
      },
      {
        id: 'ti-sphinx-taharqa',
        src: '/era-photos/third-intermediate/07-taharqa-sphinx-bm.jpg',
        title: {
          ar: 'أبو الهول الجرانيتي للملك طهارقا — كاوا (المتحف البريطاني)',
          en: 'Granite Sphinx of Pharaoh Taharqa (British Museum)',
        },
        description: {
          ar: 'أبو الهول الكوشي المصري من الجرانيت الرمادي يجمع بين الأسلوب النوبي والتقاليد الكلاسيكية للدولة القديمة والوسطى.',
          en: 'Gray granite sphinx from Temple T at Kawa blending Kushite royal regalia with classical Old and Middle Kingdom forms.',
        },
        periodOrDate: {
          ar: 'الأسرة الخامسة والعشرون (حوالي 680 ق.م) · تصوير 2012',
          en: '25th Dynasty (c. 680 BCE) · Photo 2012',
        },
        sourceName: {
          ar: 'المتحف البريطاني · ويكيميديا كومنز',
          en: 'British Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sphinx_of_Taharqo_oblique_view.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'BabelStone',
      },
    ],
  },

  'late-period': {
    cover: {
      id: 'lp-cover-nectanebo-kiosk',
      src: '/era-photos/late-period/01-nectanebo-kiosk-philae.jpg',
      isCover: true,
      title: {
        ar: 'كشك الملك نختنبو الأول — جزيرة فيلة بأسوان',
        en: 'Kiosk of Nectanebo I at Philae Island, Aswan',
      },
      description: {
        ar: 'أقدم صرح معماري قائم في جزيرة فيلة، شيده الملك نختنبو الأول مؤسس الأسرة الثلاثين آخر الأسر المصرية الوطنية.',
        en: 'Oldest standing structure on Philae, erected by Nectanebo I of Egypt’s 30th Dynasty.',
      },
      periodOrDate: {
        ar: 'الأسرة الثلاثون (حوالي 380 – 362 ق.م) · تصوير 2020',
        en: '30th Dynasty (c. 380 – 362 BCE) · Photo 2020',
      },
      sourceName: {
        ar: 'مجمع معابد فيلة بأسوان · ويكيميديا كومنز',
        en: 'Philae Temple Complex via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Kiosk_of_Nectanebo_I,_Philae,_Egypt_(49812293013).jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      attribution: 'Carole Raddato',
    },
    gallery: [
      {
        id: 'lp-nectanebo-relief',
        src: '/era-photos/late-period/02-nectanebo-relief-philae.jpg',
        title: {
          ar: 'نقش الملك نختنبو الأول يقدم القرابين — فيلة (حوالي 370 ق.م)',
          en: 'Relief of Nectanebo I Offering to Osiris, Isis & Horus (Philae)',
        },
        description: {
          ar: 'تفصيل لنقش حجري واضح يظهر الملك نختنبو الأول وهو يقدم البخور أمام أوزيريس وإيزيس وحورس.',
          en: 'Detailed limestone relief inside Nectanebo I’s kiosk depicting royal offerings to the divine triad.',
        },
        periodOrDate: {
          ar: 'الأسرة الثلاثون (حوالي 370 ق.م) · تصوير 2020',
          en: '30th Dynasty (c. 370 BCE) · Photo 2020',
        },
        sourceName: {
          ar: 'معبد فيلة بأسوان · ويكيميديا كومنز',
          en: 'Philae Island Monument via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kiosk_of_Nectanebo_I,_relief_showing_Nectanebo_sacrificing_to_the_gods,_30th_dynasty,_c._370_BC,_Philae,_Egypt_(49812292598).jpg',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
        attribution: 'Carole Raddato',
      },
      {
        id: 'lp-temple-hibis',
        src: '/era-photos/late-period/03-temple-of-hibis.jpg',
        title: {
          ar: 'معبد هيبس في واحة الخارجة — الوادي الجديد',
          en: 'Temple of Hibis in Kharga Oasis (New Valley)',
        },
        description: {
          ar: 'أكمل معبد محفوظ من العصر المتأخر في الصحراء الغربية، أسسه بسماتيك الثاني (الأسرة 26) واكتمل لاحقًا في الأسرة 27.',
          en: 'Best-preserved Late Period temple in Egypt, founded by 26th Dynasty king Psamtik II in Kharga Oasis.',
        },
        periodOrDate: {
          ar: 'الأسرتان 26 – 27 (القرن السادس ق.م) · تصوير 2008',
          en: '26th–27th Dynasties (6th c. BCE) · Photo 2008',
        },
        sourceName: {
          ar: 'واحة الخارجة الأثرية · ويكيميديا كومنز',
          en: 'Kharga Oasis Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Temple_of_Hibis.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'ASartan',
      },
      {
        id: 'lp-serapeum-saqqara',
        src: '/era-photos/late-period/04-serapeum-saqqara.jpg',
        title: {
          ar: 'تابوت جرانيتي ضخم لعجول أبيس — سرابيوم سقارة',
          en: 'Monumental Granite Sarcophagus in the Serapeum of Saqqara',
        },
        description: {
          ar: 'توابيت جرانيتية وبازلتية ضخمة تزن عشرات الأطنان داخل الممرات تحت الأرض بسقارة، بلغت ذروتها في العصر الصاوي والمتأخر.',
          en: 'Monolithic stone sarcophagi housing sacred Apis bulls in subterranean Saqqara galleries expanded in the Saite–Late Period.',
        },
        periodOrDate: {
          ar: 'الأسرات 26 – 30 (664 – 332 ق.م) · تصوير 2021',
          en: 'Dynasties 26–30 (664 – 332 BCE) · Photo 2021',
        },
        sourceName: {
          ar: 'سرابيوم سقارة بالجيزة · ويكيميديا كومنز',
          en: 'Serapeum of Saqqara via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Serapeum_in_Saqqara_6.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Leon petrosyan',
      },
      {
        id: 'lp-berlin-green-head',
        src: '/era-photos/late-period/05-berlin-green-head.jpg',
        title: {
          ar: 'الرأس الأخضر الشهير من حجر الجرينواك — الأسرة الثلاثون',
          en: 'The "Berlin Green Head" Greywacke Portrait (30th Dynasty)',
        },
        description: {
          ar: 'تمثال نصفي شديد الواقعية لكاهن مصري من حجر الجرينواك المصقول دون باروكة، أحد أعظم أعمال النحت الواقعي في العصر المتأخر.',
          en: 'Finely carved greywacke portrait of an Egyptian priest renowned for its uncompromising Late Period realism.',
        },
        periodOrDate: {
          ar: 'الأسرة الثلاثون (حوالي 350 ق.م) · تصوير 2019',
          en: '30th Dynasty (c. 350 BCE) · Photo 2019',
        },
        sourceName: {
          ar: 'المتحف المصري ببرلين · ويكيميديا كومنز',
          en: 'Ägyptisches Museum Berlin via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Berlin_Green_Head-Ancient_Egyptian_statues_in_the_%C3%84gyptisches_Museum_Berlin.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Yair Haklai',
      },
      {
        id: 'lp-tomb-petosiris',
        src: '/era-photos/late-period/06-tomb-of-petosiris.jpg',
        title: {
          ar: 'واجهة مقبرة الكاهن بيتوزيريس — تونة الجبل بالمنيا',
          en: 'Tomb of High Priest Petosiris at Tuna el-Gebel (Minya)',
        },
        description: {
          ar: 'صرح جنائزي بديع لكبير كهنة تحوت بالأشمونين يُظهر المرحلة الانتقالية بين نهاية العصر المتأخر وبداية البطلمي.',
          en: 'Monumental stone tomb-chapel of Thoth’s high priest Petosiris marking the close of the Late Period.',
        },
        periodOrDate: {
          ar: 'نهاية القرن الرابع ق.م · تصوير 2006',
          en: 'Late 4th Century BCE · Photo 2006',
        },
        sourceName: {
          ar: 'تونة الجبل بمحافظة المنيا · ويكيميديا كومنز',
          en: 'Tuna el-Gebel Archaeological Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tomb_of_Petosiris.JPG',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Einsamer Schütze',
      },
    ],
  },

  ptolemaic: {
    cover: {
      id: 'pt-cover-edfu',
      src: '/era-photos/ptolemaic/01-edfu-temple-horus.jpg',
      isCover: true,
      title: {
        ar: 'صرح معبد الإله حورس في إدفو — أسوان',
        en: 'Monumental Entrance Pylon of the Temple of Horus at Edfu',
      },
      description: {
        ar: 'أكمل معبد فرعوني الطراز محفوظًا حتى اليوم؛ بُني في العصر البطلمي بين عهدي بطليموس الثالث وبطليموس الثاني عشر.',
        en: 'Best-preserved ancient Egyptian-style temple, constructed between 237 and 57 BCE under the Ptolemaic dynasty.',
      },
      periodOrDate: {
        ar: 'العصر البطلمي (237 – 57 ق.م) · تصوير 2018',
        en: 'Ptolemaic Period (237 – 57 BCE) · Photo 2018',
      },
      sourceName: {
        ar: 'معبد إدفو بأسوان · ويكيميديا كومنز',
        en: 'Temple of Edfu via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Edfu_Temple_R04.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      attribution: 'Marc Ryckaert',
    },
    gallery: [
      {
        id: 'pt-dendera-hypostyle',
        src: '/era-photos/ptolemaic/02-dendera-hypostyle.jpg',
        title: {
          ar: 'قاعة الأعمدة الحتحورية وسقف الأبراج — معبد دندرة بقنا',
          en: 'Hypostyle Hall of the Temple of Hathor at Dendera',
        },
        description: {
          ar: 'أعمدة ضخمة بتيجان تحمل وجه المعبودة حتحور وسقوف فلكية ملونة محفوظة من أواخر العصر البطلمي.',
          en: 'Sistrum-headed Hathoric columns supporting richly carved astronomical ceilings in Upper Egypt.',
        },
        periodOrDate: {
          ar: 'القرن الأول ق.م – الأول م · تصوير 2015',
          en: '1st c. BCE – 1st c. CE · Photo 2015',
        },
        sourceName: {
          ar: 'مجمع معابد دندرة بقنا · ويكيميديا كومنز',
          en: 'Dendera Temple Complex via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hypostyle_hall_of_the_temple_of_Hathor_at_Dendera.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Hamerani',
      },
      {
        id: 'pt-kom-ombo',
        src: '/era-photos/ptolemaic/03-kom-ombo-temple.jpg',
        title: {
          ar: 'المعبد المزدوج للإلهين سوبك وحروير — كوم أمبو',
          en: 'Double Temple of Sobek and Haroeris at Kom Ombo',
        },
        description: {
          ar: 'معبد متناظر مطل على النيل في أسوان، يضم نقوشًا فريدة للأدوات الجراحية المصرية القديمة ومقياسًا للنيل.',
          en: 'Symmetrical double Ptolemaic temple overlooking the Nile, renowned for its medical instruments relief and nilometer.',
        },
        periodOrDate: {
          ar: 'العصر البطلمي (حوالي 180 – 47 ق.م) · تصوير 2009',
          en: 'Ptolemaic Period (c. 180 – 47 BCE) · Photo 2009',
        },
        sourceName: {
          ar: 'معبد كوم أمبو بأسوان · ويكيميديا كومنز',
          en: 'Temple of Kom Ombo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kom_Ombo_20.jpg',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
        attribution: 'Olaf Tausch',
      },
      {
        id: 'pt-philae-isis',
        src: '/era-photos/ptolemaic/04-philae-temple-isis.jpg',
        title: {
          ar: 'معبد إيزيس الرئيسي — جزيرة فيلة / أجيليكا بأسوان',
          en: 'Ptolemaic Temple of Isis at Philae (Agilkia Island)',
        },
        description: {
          ar: 'أبرز معابد إيزيس في العصر البطلمي، شيد معظمه في عهد بطليموس الثاني ونُقل بالكامل إلى جزيرة أجيليكا في الستينيات.',
          en: 'Heart of the Philae sanctuary built primarily under Ptolemy II Philadelphus and relocated to Agilkia Island.',
        },
        periodOrDate: {
          ar: 'العصر البطلمي (القرن الثالث – الأول ق.م) · تصوير 2013',
          en: 'Ptolemaic Period (3rd–1st c. BCE) · Photo 2013',
        },
        sourceName: {
          ar: 'مجمع فيلة بأسوان · ويكيميديا كومنز',
          en: 'Philae Temple Complex via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Temple_of_Isis_in_Philae.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'M.ramadan2014',
      },
      {
        id: 'pt-rosetta-stone',
        src: '/era-photos/ptolemaic/05-rosetta-stone.jpg',
        title: {
          ar: 'حجر رشيد — مرسوم منف الثلاثي الخطوط (196 ق.م)',
          en: 'The Rosetta Stone (Memphis Decree of 196 BCE)',
        },
        description: {
          ar: 'لوحة من الجرانوديوريت تحمل مرسوم بطليموس الخامس بالهيروغليفية والديموطيقية واليونانية، وكانت مفتاح فك رموز الهيروغليفية.',
          en: 'Granodiorite stele inscribed in Hieroglyphic, Demotic, and Ancient Greek, key to deciphering Egyptian hieroglyphs.',
        },
        periodOrDate: {
          ar: '196 ق.م (عهد بطليموس الخامس) · تصوير 2007',
          en: '196 BCE (Reign of Ptolemy V) · Photo 2007',
        },
        sourceName: {
          ar: 'المتحف البريطاني · ويكيميديا كومنز',
          en: 'British Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Hans Hillewaert',
      },
      {
        id: 'pt-ptolemaic-queen',
        src: '/era-photos/ptolemaic/06-ptolemaic-queen-met.jpg',
        title: {
          ar: 'تمثال ملكة بطلمية (يُرجح كليوباترا السابعة أو أرسينوي) — متحف المتروبوليتان',
          en: 'Marble Statue of a Ptolemaic Queen (Metropolitan Museum)',
        },
        description: {
          ar: 'تمثال هلنستي-مصري لملكة بطلمية يعكس التمازج الفني والثقافي بين الإسكندرية والتقاليد الملكية المصرية.',
          en: 'Carved statue reflecting the Greco-Egyptian synthesis of the late Ptolemaic royal court.',
        },
        periodOrDate: {
          ar: 'حوالي 200 – 30 ق.م',
          en: 'c. 200 – 30 BCE',
        },
        sourceName: {
          ar: 'متحف المتروبوليتان للفنون · ويكيميديا كومنز',
          en: 'The Metropolitan Museum of Art via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Statue_of_a_Ptolemaic_Queen,_perhaps_Cleopatra_VII_MET_89.2.660_EGDP013680.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'The Metropolitan Museum of Art',
      },
    ],
  },

  roman: {
    cover: {
      id: 'ro-cover-trajan',
      src: '/era-photos/roman/01-trajan-kiosk-philae.jpg',
      isCover: true,
      title: {
        ar: 'كشك الإمبراطور تراجان على ضفاف جزيرة فيلة — أسوان',
        en: 'Trajan’s Kiosk at Philae Island, Aswan',
      },
      description: {
        ar: 'صرح مفتوح السقف بأعمدة ذات تيجان مركبة نُقش عليه اسم الإمبراطور تراجان وهو يقدم القرابين لإيزيس وأوزيريس.',
        en: 'Hypaethral stone pavilion featuring floral composite capitals attributed to Roman Emperor Trajan.',
      },
      periodOrDate: {
        ar: 'العصر الروماني (حوالي 98 – 117 م) · تصوير 2022',
        en: 'Roman Period (c. 98 – 117 CE) · Photo 2022',
      },
      sourceName: {
        ar: 'مجمع آثار فيلة بأسوان · ويكيميديا كومنز',
        en: 'Philae Island Site via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:File,_Asu%C3%A1n,_Egipto,_2022-04-01,_DD_142.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      attribution: 'Diego Delso',
    },
    gallery: [
      {
        id: 'ro-kom-el-dikka',
        src: '/era-photos/roman/02-kom-el-dikka-alexandria.jpg',
        title: {
          ar: 'المسرح الروماني بمنطقة كوم الدكة — الإسكندرية',
          en: 'Roman Odeon & Theatre at Kom el-Dikka, Alexandria',
        },
        description: {
          ar: 'المدرج الرخامي الفريد من نوعه في مصر بقلب الإسكندرية، وإلى جواره بقايا الحمامات الرومانية وقاعات الدرس القديمة.',
          en: 'Marble-tiered Roman odeon and surrounding imperial bath and lecture-hall ruins in central Alexandria.',
        },
        periodOrDate: {
          ar: 'القرن الرابع الميلادي',
          en: '4th Century CE',
        },
        sourceName: {
          ar: 'منطقة كوم الدكة بالإسكندرية · ويكيميديا كومنز',
          en: 'Kom el-Dikka Site, Alexandria via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kom_el-Dikka,_Alexandria.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Abdelrhman 1990',
      },
      {
        id: 'ro-pompeys-pillar',
        src: '/era-photos/roman/03-pompeys-pillar.jpg',
        title: {
          ar: 'عمود السواري ومنطقة السيرابيوم الأثرية — الإسكندرية',
          en: 'Pompey’s Pillar at the Serapeum of Alexandria',
        },
        description: {
          ar: 'أضخم عمود تذكاري من الجرانيت الأحمر الأسواني في الإسكندرية، أُقيم حوالي 297م تكريمًا للإمبراطور دقلديانوس.',
          en: 'Monolithic 26.8-meter red Aswan granite triumphal column erected around 297 CE for Emperor Diocletian.',
        },
        periodOrDate: {
          ar: 'حوالي 297 م · تصوير 2017',
          en: 'c. 297 CE · Photo 2017',
        },
        sourceName: {
          ar: 'منطقة عمود السواري بالإسكندرية · ويكيميديا كومنز',
          en: 'Serapeum of Alexandria via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pompey%27s_Pillar_(Archaeological_site_in_Alexandria_2017)_,_photo_by_Hatem_moushir_2.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Hatem Moushir',
      },
      {
        id: 'ro-esna-temple',
        src: '/era-photos/roman/04-esna-temple-khnum.jpg',
        title: {
          ar: 'قاعة الأعمدة المزينة بنقوش الأباطرة الرومان — معبد خنوم بإسنا',
          en: 'Hypostyle Hall of the Temple of Khnum at Esna',
        },
        description: {
          ar: 'بهو أعمدة شاهق احتفظ بسقفه الفلكي ونقوشه الدينية المكتوبة في العصر الروماني وتُظهر أباطرة روما في هيئة فراعنة.',
          en: 'Preserved hypostyle hall carved during Roman rule, showing emperors dressed as Egyptian pharaohs honoring Khnum.',
        },
        periodOrDate: {
          ar: 'القرنان الأول والثالث الميلاديان · تصوير 2018',
          en: '1st–3rd Centuries CE · Photo 2018',
        },
        sourceName: {
          ar: 'معبد إسنا بالأقصر · ويكيميديا كومنز',
          en: 'Temple of Esna via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Esna_Temple_R02.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Marc Ryckaert',
      },
      {
        id: 'ro-fayoum-portrait',
        src: '/era-photos/roman/05-fayoum-mummy-portrait.jpg',
        title: {
          ar: 'بورتريه مومياء من الفيوم مرسوم بالشمع الساخن — العصر الروماني',
          en: 'Fayoum Encaustic Mummy Portrait (Roman Egypt)',
        },
        description: {
          ar: 'لوحة وجهية واقعية مرسومة بألوان الشمع المذاب على لوح خشبي كانت تُثبت على المومياوات في مصر الرومانية.',
          en: 'Lifelike encaustic wax portrait painted on a wooden panel, combining Greco-Roman naturalism with Egyptian burial rites.',
        },
        periodOrDate: {
          ar: 'القرن الثاني الميلادي · تصوير 2015',
          en: '2nd Century CE · Photo 2015',
        },
        sourceName: {
          ar: 'المتحف الأثري الوطني بأثينا · ويكيميديا كومنز',
          en: 'National Archaeological Museum, Athens via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fayum_egyptian_funerary_portrait_1627_NAMAthens.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'Jebulon',
      },
      {
        id: 'ro-babylon-tower',
        src: '/era-photos/roman/06-babylon-roman-tower.jpg',
        title: {
          ar: 'الأبراج الرومانية لحصن بابليون أسفل الكنيسة المعلقة — مصر القديمة',
          en: 'Roman Fortress Tower of Babylon Beneath the Hanging Church, Cairo',
        },
        description: {
          ar: 'الأبراج الدائرية الحجرية لحصن بابليون الروماني المشيدة لحماية مدخل الدلتا، وعليها قامت الكنيسة المعلقة لاحقًا.',
          en: 'Cylindrical stone towers of the Roman Babylon Fortress in Old Cairo that support the historic Hanging Church.',
        },
        periodOrDate: {
          ar: 'أواخر القرن الثالث – الرابع الميلادي · تصوير 2008',
          en: 'Late 3rd–4th Century CE · Photo 2008',
        },
        sourceName: {
          ar: 'مجمع الأديان بمصر القديمة · ويكيميديا كومنز',
          en: 'Old Cairo Heritage Area via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cairo_-_Coptic_area_-_Roman_Tower_from_Hanging_Church.JPG',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Daniel Mayer',
      },
      {
        id: 'ro-saint-catherine',
        src: '/era-photos/roman/07-saint-catherine-sinai.jpg',
        title: {
          ar: 'دير سانت كاترين وجدرانه المحصنة — جنوب سيناء',
          en: 'Monastery of Saint Catherine at Mount Sinai (6th Century CE)',
        },
        description: {
          ar: 'أحد أقدم الأديرة العاملة في العالم؛ أُنشئت أسواره الجرانيتية وكنيسته في العصر البيزنطي خلال عهد جستنيان الأول.',
          en: 'Sixth-century fortified monastery built under Emperor Justinian I, preserving rare early manuscripts and icons.',
        },
        periodOrDate: {
          ar: 'القرن السادس الميلادي (548 – 565 م) · تصوير 2010',
          en: '6th Century CE (548 – 565 CE) · Photo 2010',
        },
        sourceName: {
          ar: 'موقع التراث العالمي بسيناء · ويكيميديا كومنز',
          en: 'Saint Catherine UNESCO Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Katharinenkloster_Sinai_BW_2.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'Berthold Werner',
      },
    ],
  },

  islamic: {
    cover: {
      id: 'is-cover-sultan-hassan',
      src: '/era-photos/islamic/01-sultan-hassan-cairo.jpg',
      isCover: true,
      title: {
        ar: 'مسجد ومدرسة السلطان حسن — القاهرة التاريخية',
        en: 'Mosque-Madrasa of Sultan Hassan, Historic Cairo',
      },
      description: {
        ar: 'أحد أعظم روائع العمارة المملوكية البحرية؛ شُيد بين 1356 و1363 م بإيوانات أربعة تحيط بالصحن المكشوف.',
        en: 'Landmark Mamluk monument constructed 1356–1363 CE featuring four monumental iwans around an open courtyard.',
      },
      periodOrDate: {
        ar: 'العصر المملوكي (1356 – 1363 م) · تصوير 2010',
        en: 'Mamluk Sultanate (1356 – 1363 CE) · Photo 2010',
      },
      sourceName: {
        ar: 'القاهرة التاريخية (اليونسكو) · ويكيميديا كومنز',
        en: 'Historic Cairo UNESCO Heritage via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kairo_Sultan_Hassan_Moschee_BW_1.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
      attribution: 'Berthold Werner',
    },
    gallery: [
      {
        id: 'is-amr-ibn-al-as',
        src: '/era-photos/islamic/02-amr-ibn-al-as.jpg',
        title: {
          ar: 'جامع عمرو بن العاص — الفسطاط بمصر القديمة',
          en: 'Mosque of Amr ibn al-As in Fustat, Cairo',
        },
        description: {
          ar: 'أول جامع تأسس في مصر وإفريقيا عام 641–642 م في قلب مدينة الفسطاط، وشهد توسعات متتابعة عبر العصور.',
          en: 'First mosque built in Egypt and Africa (641–642 CE) at Fustat, later expanded across successive Islamic dynasties.',
        },
        periodOrDate: {
          ar: 'تأسس 641 – 642 م · تصوير 2018',
          en: 'Founded 641 – 642 CE · Photo 2018',
        },
        sourceName: {
          ar: 'منطقة الفسطاط بالقاهرة · ويكيميديا كومنز',
          en: 'Fustat Historic Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Amr_ibn_al-Aas_mosque_(Cairo).jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        attribution: 'Myousry6666',
      },
      {
        id: 'is-ibn-tulun',
        src: '/era-photos/islamic/03-ibn-tulun-minaret.jpg',
        title: {
          ar: 'المئذنة الملوية بجامع أحمد بن طولون — القطائع',
          en: 'Spiral Minaret of the Mosque of Ahmad ibn Tulun, Cairo',
        },
        description: {
          ar: 'ثالث أقدم جامع باقٍ على حالته الأصلية تقريبًا في القاهرة (876–879 م) ويتميز بمئذنته ذات السلم الخارجي الحلزوني.',
          en: 'Tulunid architectural monument (876–879 CE) famous for its unique exterior spiral staircase minaret.',
        },
        periodOrDate: {
          ar: 'الدولة الطولونية (876 – 879 م) · تصوير 2010',
          en: 'Tulunid Era (876 – 879 CE) · Photo 2010',
        },
        sourceName: {
          ar: 'السيدة زينب بالقاهرة · ويكيميديا كومنز',
          en: 'Ibn Tulun Mosque via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kairo_Ibn_Tulun_Moschee_BW_7.jpg',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
        attribution: 'Berthold Werner',
      },
      {
        id: 'is-al-azhar',
        src: '/era-photos/islamic/04-al-azhar-courtyard.jpg',
        title: {
          ar: 'صحن ومآذن الجامع الأزهر الشريف — العصر الفاطمي',
          en: 'Courtyard & Minarets of Al-Azhar Mosque, Cairo',
        },
        description: {
          ar: 'أُسس عام 970 م في قلب القاهرة الفاطمية، وتحول منذ ذلك الحين إلى منارة علمية وجامعة تاريخية ممتدة عبر القرون.',
          en: 'Founded in 970 CE under the Fatimids, serving continuously for over a millennium as a center of Islamic scholarship.',
        },
        periodOrDate: {
          ar: 'تأسس 970 م (العصر الفاطمي) · تصوير 2007',
          en: 'Founded 970 CE (Fatimid Era) · Photo 2007',
        },
        sourceName: {
          ar: 'القاهرة الفاطمية · ويكيميديا كومنز',
          en: 'Al-Azhar Mosque via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Courtyard_of_Al-Azhar_Mosque,_Cairo,_Egypt.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Vyacheslav Argenberg',
      },
      {
        id: 'is-bab-zuweila',
        src: '/era-photos/islamic/05-bab-zuweila.jpg',
        title: {
          ar: 'باب زويلة وأسوار القاهرة الفاطمية — الدرب الأحمر',
          en: 'Bab Zuweila Fatimid City Gate & Twin Minarets, Cairo',
        },
        description: {
          ar: 'أحد الأبواب الجنوبية الضخمة لأسوار القاهرة الفاطمية (1092 م)، وتعلوه مئذنتا مسجد المؤيد شيخ المملوكي.',
          en: 'Monumental 1092 CE Fatimid southern city gate topped by the twin Mamluk minarets of Sultan al-Muayyad.',
        },
        periodOrDate: {
          ar: '1092 م (فاطمي) / 1415 م (مملوكي)',
          en: '1092 CE (Fatimid) / 1415 CE (Mamluk)',
        },
        sourceName: {
          ar: 'القاهرة التاريخية · ويكيميديا كومنز',
          en: 'Historic Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bab_Zuweila,_Cairo_(2)_(52088542636).jpg',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
        attribution: 'Richard Mortel',
      },
      {
        id: 'is-citadel-saladin',
        src: '/era-photos/islamic/06-citadel-of-saladin.jpg',
        title: {
          ar: 'أسوار وبوابة قلعة صلاح الدين الأيوبي — جبل المقطم',
          en: 'Fortified Gates of the Citadel of Saladin, Cairo',
        },
        description: {
          ar: 'شرع صلاح الدين الأيوبي في تشييد القلعة عام 1176 م فوق هضبة المقطم لتكون مقر الحكم والحصن المنيع للقاهرة.',
          en: 'Ayyubid hilltop fortification begun by Salah al-Din in 1176 CE serving as Egypt’s seat of government for centuries.',
        },
        periodOrDate: {
          ar: 'العصر الأيوبي (بدأت 1176 م)',
          en: 'Ayyubid Period (Begun 1176 CE)',
        },
        sourceName: {
          ar: 'قلعة صلاح الدين بالقاهرة · ويكيميديا كومنز',
          en: 'Cairo Citadel via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:One_of_the_Cairo_Citadel_gates_under_restoration_near_Saladin_Square.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/licenses/',
        attribution: 'Hassan Hamdy wahidy',
      },
      {
        id: 'is-muizz-street',
        src: '/era-photos/islamic/07-al-muizz-street.jpg',
        title: {
          ar: 'شارع المعز لدين الله الفاطمي — متحف مفتوح للعمارة الإسلامية',
          en: 'Al-Muizz li-Din Allah Street, Historic Cairo',
        },
        description: {
          ar: 'أعرق شوارع القاهرة التاريخية، يضم تركزًا فريدًا للمدارس والقباب والأسبلة الفاطمية والأيوبية والمملوكية والعثمانية.',
          en: 'UNESCO-listed historic spine lined with Fatimid, Ayyubid, Mamluk, and Ottoman mosques, sabils, and madrasas.',
        },
        periodOrDate: {
          ar: 'القرن العاشر – الثامن عشر الميلادي · تصوير 2007',
          en: '10th–18th Centuries CE · Photo 2007',
        },
        sourceName: {
          ar: 'القاهرة التاريخية (اليونسكو) · ويكيميديا كومنز',
          en: 'Historic Cairo UNESCO Site via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Egypt,_Cairo,_Muizz_Market_Street,_Islamic_Cairo.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        attribution: 'Vyacheslav Argenberg',
      },
    ],
  },

  modern: {
    cover: {
      id: 'mo-cover-muhammad-ali',
      src: '/era-photos/modern/01-muhammad-ali-mosque.jpg',
      isCover: true,
      title: {
        ar: 'مسجد محمد علي باشا (الجامع المرمر) — قلعة القاهرة',
        en: 'Mosque of Muhammad Ali Pasha at the Cairo Citadel',
      },
      description: {
        ar: 'شُيّد بين 1830 و1848 م في عهد محمد علي باشا، وبات من أبرز معالم القاهرة الحديثة بقبابه الفضية ومئذنتيه الرشيقتين.',
        en: 'Built 1830–1848 CE overlooking Cairo, symbolizing the transition into 19th-century modern Egypt.',
      },
      periodOrDate: {
        ar: 'النصف الأول من القرن 19 (1830 – 1848 م) · تصوير 2010',
        en: '1830 – 1848 CE · Photo 2010',
      },
      sourceName: {
        ar: 'قلعة صلاح الدين بالقاهرة · ويكيميديا كومنز',
        en: 'Cairo Citadel via Wikimedia Commons',
      },
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Muhammad_Ali_Mosque_1.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      attribution: 'kallerna',
    },
    gallery: [
      {
        id: 'mo-abdeen-palace',
        src: '/era-photos/modern/02-abdeen-palace.jpg',
        title: {
          ar: 'قصر عابدين التاريخي — وسط القاهرة (العصر الخديوي)',
          en: 'Abdeen Palace in Downtown Cairo (Khedivial Era)',
        },
        description: {
          ar: 'شيده الخديوي إسماعيل بين 1863 و1874 م ليصبح مقر الحكم والإدارة في مصر الحديثة ومتحفًا تاريخيًا يضم وثائق الدولة.',
          en: 'Commissioned by Khedive Ismail (1863–1874 CE) as the official royal residence and center of modern governance.',
        },
        periodOrDate: {
          ar: '1863 – 1874 م · تصوير 2023',
          en: '1863 – 1874 CE · Photo 2023',
        },
        sourceName: {
          ar: 'مجمع متاحف قصر عابدين · ويكيميديا كومنز',
          en: 'Abdeen Palace, Cairo via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abdeen_Palace_Cairo_(52892014274).jpg',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
        attribution: 'Gary Bembridge',
      },
      {
        id: 'mo-baron-palace',
        src: '/era-photos/modern/03-baron-empain-palace.jpg',
        title: {
          ar: 'قصر البارون إمبان — مصر الجديدة (1907 – 1911 م)',
          en: 'Baron Empain Palace in Heliopolis, Cairo',
        },
        description: {
          ar: 'معلم معماري فريد في حي مصر الجديدة الذي تأسس مطلع القرن العشرين بنسيج عمراني حديث بالخرسانة المسلحة.',
          en: 'Early 20th-century reinforced-concrete architectural landmark at the heart of modern Heliopolis.',
        },
        periodOrDate: {
          ar: '1907 – 1911 م · تصوير 2024',
          en: '1907 – 1911 CE · Photo 2024',
        },
        sourceName: {
          ar: 'هيليوبوليس بالقاهرة · ويكيميديا كومنز',
          en: 'Heliopolis Heritage Landmark via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Baron_Empain_Palace_in_Late_2024.jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'BavKraft',
      },
      {
        id: 'mo-cairo-university',
        src: '/era-photos/modern/04-cairo-university-dome.jpg',
        title: {
          ar: 'قبة جامعة القاهرة وبرج الساعة — الجيزة',
          en: 'Main Dome & Clock Tower of Cairo University, Giza',
        },
        description: {
          ar: 'تأسست الجامعة المصرية عام 1908 بمساهمة وطنية وشعبية، وتخرج منها رواد النهضة الفكرية مثل الدكتور طه حسين.',
          en: 'Established in 1908 as Egypt’s first modern secular university, alma mater of Dr. Taha Hussein and modern scholars.',
        },
        periodOrDate: {
          ar: 'تأسست 1908 م · المبنى الرئيسي بالثلاثينيات · تصوير 2008',
          en: 'Founded 1908 CE · Main Hall 1930s · Photo 2008',
        },
        sourceName: {
          ar: 'جامعة القاهرة بالجيزة · ويكيميديا كومنز',
          en: 'Cairo University via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cairouni.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        attribution: 'mmustafa',
      },
      {
        id: 'mo-aswan-dam',
        src: '/era-photos/modern/05-aswan-high-dam.jpg',
        title: {
          ar: 'السد العالي في أسوان — أحد أضخم مشروعات الهندسة الحديثة',
          en: 'The Aswan High Dam (Completed 1970)',
        },
        description: {
          ar: 'مشروع هندسي ضخم للتحكم في فيضان النيل وتوليد الطاقة الكهربائية وإنشاء بحيرة ناصر في النصف الثاني من القرن العشرين.',
          en: 'Landmark 20th-century hydro-engineering project regulating the Nile flood and powering national electrification.',
        },
        periodOrDate: {
          ar: '1960 – 1970 م · تصوير 2008',
          en: '1960 – 1970 CE · Photo 2008',
        },
        sourceName: {
          ar: 'السد العالي بأسوان · ويكيميديا كومنز',
          en: 'Aswan High Dam via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aswan_Dam_21-2-08.jpg',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
        attribution: 'Sigurd Gartmann',
      },
      {
        id: 'mo-bibalex',
        src: '/era-photos/modern/06-bibliotheca-alexandrina.jpg',
        title: {
          ar: 'مكتبة الإسكندرية الجديدة — الواجهة المنحوتة باللغات العالمية',
          en: 'New Bibliotheca Alexandrina Exterior, Alexandria',
        },
        description: {
          ar: 'صرح ثقافي عالمي افتُتح عام 2002 لإحياء روح مكتبة الإسكندرية القديمة، وتزدان جدرانه بحروف لغات العالم.',
          en: 'Inaugurated in 2002 to revive Alexandria’s ancient scholarship tradition, clad in granite engraved with world scripts.',
        },
        periodOrDate: {
          ar: 'افتُتحت 2002 م',
          en: 'Inaugurated 2002 CE',
        },
        sourceName: {
          ar: 'مكتبة الإسكندرية · ويكيميديا كومنز',
          en: 'Bibliotheca Alexandrina via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bibliotheca_Alexandrina_GLAM_EGY_05.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/licenses/',
        attribution: 'Hassan Hamdy wahidy',
      },
      {
        id: 'mo-gem',
        src: '/era-photos/modern/07-grand-egyptian-museum.jpg',
        title: {
          ar: 'واجهة المتحف المصري الكبير — هضبة الجيزة',
          en: 'Grand Egyptian Museum Facade near the Giza Plateau',
        },
        description: {
          ar: 'أكبر متحف أثري مخصص لحضارة واحدة في العالم على مشارف أهرامات الجيزة، ويضم المجموعة الكاملة لتوت عنخ آمون.',
          en: 'The world’s largest archaeological museum dedicated to a single civilization, facing the Giza Pyramids.',
        },
        periodOrDate: {
          ar: 'مصر المعاصرة (القرن الحادي والعشرون) · تصوير 2019',
          en: '21st Century Contemporary Egypt · Photo 2019',
        },
        sourceName: {
          ar: 'المتحف المصري الكبير · ويكيميديا كومنز',
          en: 'Grand Egyptian Museum via Wikimedia Commons',
        },
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Grand_Egyptian_Museum,_Giza,_GG,_EGY_(40936068103).jpg',
        license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        attribution: 'Warren LeMay',
      },
    ],
  },
};
