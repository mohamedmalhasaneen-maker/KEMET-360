import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  HelpCircle,
  Info,
  Layers,
  PenTool,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HIEROGLYPH_CATEGORY_LABELS,
  HIEROGLYPH_LEVELS,
  HIEROGLYPH_SIGNS,
  QUESTION_KIND_LABELS,
  REAL_INSCRIPTIONS,
  WRITING_LAB_PRESETS,
  type HieroglyphCategory,
  type HieroglyphLesson,
  type HieroglyphLevel,
  type HieroglyphQuestion,
  type HieroglyphSign,
} from '../data/hieroglyphs';
import { HieroglyphGlyph } from '../components/HieroglyphGlyph';
import { SafeImage } from '../components/SafeImage';
import { ApiClientError, postSafeJson } from '../utils/apiClient';
import type { HieroglyphAssistMode, HieroglyphDirection } from '../utils/hieroglyphValidation';

type AcademyTab = 'curriculum' | 'dictionary' | 'lab' | 'quizzes' | 'assistant';

interface HieroglyphProgressState {
  completedLessonIds: string[];
  passedExamIds: string[];
  lastLessonId: string;
  xp: number;
  badges: string[];
  quizBestScores: Record<string, number>;
}

const HIEROGLYPH_STORAGE_KEY = 'egypt360_hieroglyphs_progress_v1';

interface ArabicAlphabetMapping {
  letter: string;
  name: string;
  signId: string;
}

const ARABIC_ALPHABET_MAP: ArabicAlphabetMapping[] = [
  { letter: 'أ', name: 'ألف', signId: 'g1' },
  { letter: 'ب', name: 'باء', signId: 'd58' },
  { letter: 'ت', name: 'تاء', signId: 'v13' },
  { letter: 'ث', name: 'ثاء', signId: 's29' },
  { letter: 'ج', name: 'جيم', signId: 'o34' },
  { letter: 'ح', name: 'حاء', signId: 'v28' },
  { letter: 'خ', name: 'خاء', signId: 'f17' },
  { letter: 'د', name: 'دال', signId: 'd46' },
  { letter: 'ذ', name: 'ذال', signId: 'i9' },
  { letter: 'ر', name: 'راء', signId: 'd21' },
  { letter: 'ز', name: 'زاي', signId: 's29' },
  { letter: 'س', name: 'سين', signId: 's29' },
  { letter: 'ش', name: 'شين', signId: 'n37' },
  { letter: 'ص', name: 'صاد', signId: 'd36' },
  { letter: 'ض', name: 'ضاد', signId: 'd46' },
  { letter: 'ط', name: 'طاء', signId: 'f35' },
  { letter: 'ظ', name: 'ظاء', signId: 'v28' },
  { letter: 'ع', name: 'عين', signId: 'd36' },
  { letter: 'غ', name: 'غين', signId: 'g1' },
  { letter: 'ف', name: 'فاء', signId: 'i9' },
  { letter: 'ق', name: 'قاف', signId: 'n29' },
  { letter: 'ك', name: 'كاف', signId: 'v31' },
  { letter: 'ل', name: 'لام', signId: 'e23' },
  { letter: 'م', name: 'ميم', signId: 'g17' },
  { letter: 'ن', name: 'نون', signId: 'n35' },
  { letter: 'هـ', name: 'هاء', signId: 'v28' },
  { letter: 'و', name: 'واو', signId: 'z7' },
  { letter: 'ي', name: 'ياء', signId: 'm17' },
];

const DEFAULT_HIEROGLYPH_PROGRESS: HieroglyphProgressState = {
  completedLessonIds: [],
  passedExamIds: [],
  lastLessonId: 'l1-origins',
  xp: 0,
  badges: [],
  quizBestScores: {},
};

function readHieroglyphProgress(): HieroglyphProgressState {
  try {
    const raw = localStorage.getItem(HIEROGLYPH_STORAGE_KEY);
    if (!raw) return DEFAULT_HIEROGLYPH_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<HieroglyphProgressState>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      passedExamIds: Array.isArray(parsed.passedExamIds) ? parsed.passedExamIds : [],
      lastLessonId:
        typeof parsed.lastLessonId === 'string' && parsed.lastLessonId
          ? parsed.lastLessonId
          : DEFAULT_HIEROGLYPH_PROGRESS.lastLessonId,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === 'object'
          ? parsed.quizBestScores
          : {},
    };
  } catch {
    return DEFAULT_HIEROGLYPH_PROGRESS;
  }
}

function getAllLessons(): HieroglyphLesson[] {
  return HIEROGLYPH_LEVELS.flatMap((lvl) => lvl.lessons);
}

function getSignById(id: string): HieroglyphSign | undefined {
  return HIEROGLYPH_SIGNS.find((s) => s.id === id);
}

const QuizRunner: React.FC<{
  quizId: string;
  title: string;
  questions: HieroglyphQuestion[];
  lang: 'ar' | 'en';
  onFinish: (score: number, total: number, passed: boolean) => void;
}> = ({ quizId, title, questions, lang, onFinish }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [quizId]);

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const percentage = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const passed = percentage >= 60;

  const handleSubmit = () => {
    setSubmitted(true);
    onFinish(correctCount, questions.length, passed);
  };

  return (
    <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0D111A] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-lg font-bold text-[#F5EFE2]">{title}</h3>
          <p className="text-xs text-[#BCAE93] mt-0.5">
            {lang === 'ar'
              ? `${questions.length} أسئلة موثقة — النجاح من 60%`
              : `${questions.length} verified questions — 60% required to pass`}
          </p>
        </div>
        {submitted && (
          <div
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-num border ${
              passed
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
            }`}
          >
            {correctCount}/{questions.length} ({percentage}%)
          </div>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const userChoice = answers[q.id];
          const isCorrect = userChoice === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-xl border border-white/10 bg-[#111622] p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="text-[11px] font-medium text-[#E5C158]">
                    {lang === 'ar' ? `السؤال ${qIdx + 1}` : `Question ${qIdx + 1}`} ·{' '}
                    {QUESTION_KIND_LABELS[q.kind][lang]}
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-[#F5EFE2] leading-relaxed">
                    {q.question[lang]}
                  </p>
                </div>
                {q.glyphDisplay && (
                  <div className="shrink-0 rounded-xl border border-[#D4AF37]/30 bg-[#090C12] px-4 py-2 text-[#E5C158]">
                    <HieroglyphGlyph glyph={q.glyphDisplay} size="md" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options[lang].map((opt, oIdx) => {
                  const selected = userChoice === oIdx;
                  const rightOption = submitted && oIdx === q.correctIndex;
                  const wrongSelected = submitted && selected && !isCorrect;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`text-start rounded-lg border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                        rightOption
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200 font-semibold'
                          : wrongSelected
                            ? 'border-rose-500 bg-rose-500/15 text-rose-200'
                            : selected
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5EFE2] font-semibold'
                              : 'border-white/10 bg-[#0B0F17] text-[#D9CEB8] hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-lg border border-white/10 bg-[#090C12] p-3 text-xs space-y-1">
                  <div className={isCorrect ? 'text-emerald-300 font-bold' : 'text-amber-300 font-bold'}>
                    {isCorrect
                      ? lang === 'ar'
                        ? 'إجابة صحيحة'
                        : 'Correct'
                      : lang === 'ar'
                        ? 'تفسير علمي للإجابة الصحيحة'
                        : 'Scholarly Explanation'}
                  </div>
                  <p className="text-[#D9CEB8] leading-relaxed">{q.explanation[lang]}</p>
                  <div className="text-[#8E826D]">
                    {lang === 'ar' ? 'المصدر:' : 'Source:'} {q.source}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {!submitted ? (
          <button
            type="button"
            disabled={answeredCount < questions.length}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? `اعتماد الإجابات (${answeredCount}/${questions.length})`
                : `Submit Answers (${answeredCount}/${questions.length})`}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm font-semibold text-[#E5C158] hover:bg-[#D4AF37]/10 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{lang === 'ar' ? 'إعادة المحاولة' : 'Retake Assessment'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export const HieroglyphsAcademyPage: React.FC = () => {
  const { lang, awardProgress } = useApp();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState<AcademyTab>('curriculum');
  const [hProgress, setHProgress] = useState<HieroglyphProgressState>(() => readHieroglyphProgress());

  const allLessons = useMemo(() => getAllLessons(), []);
  const [selectedLevelId, setSelectedLevelId] = useState<string>('level-1');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    () => readHieroglyphProgress().lastLessonId || 'l1-origins',
  );

  // Dictionary State
  const [dictQuery, setDictQuery] = useState('');
  const [dictCategory, setDictCategory] = useState<HieroglyphCategory | 'all'>('all');
  const [selectedSign, setSelectedSign] = useState<HieroglyphSign>(HIEROGLYPH_SIGNS[24]); // S34 Ankh default

  // Writing Lab State
  const [labSignIds, setLabSignIds] = useState<string[]>(['s34', 'n35', 'aa1']);
  const [labDirection, setLabDirection] = useState<HieroglyphDirection>('rtl');
  const [labCartouche, setLabCartouche] = useState<boolean>(false);
  const [labPresetNote, setLabPresetNote] = useState<{
    transliteration: string;
    literal: string;
    contextual: string;
  } | null>({
    transliteration: 'ꜥnḫ',
    literal: lang === 'ar' ? 'حياة / يحيا' : 'Life / To live',
    contextual:
      lang === 'ar'
        ? 'علامة عنخ الثلاثية متبوعة بالمتممَين الصوتيين n و ḫ.'
        : 'Triliteral ꜥnḫ followed by phonetic complements n and ḫ.',
  });

  // Automatic Arabic-to-Hieroglyphs Live Converter State
  const [autoInputText, setAutoInputText] = useState('مصر القديمة');
  const [copiedOutputToast, setCopiedOutputToast] = useState(false);
  const [selectedConvertedSignInfo, setSelectedConvertedSignInfo] = useState<{
    char: string;
    sign?: HieroglyphSign;
  } | null>(null);

  const autoConvertedItems = useMemo(() => {
    const chars = autoInputText.split('');
    return chars.map((c) => {
      if (c === ' ' || c === '\n' || c === '\t') {
        return { char: c, isSupported: true, sign: undefined };
      }
      if (/[\d.,!?;:،؛؟"«»()\[\]]/.test(c)) {
        return { char: c, isSupported: true, sign: undefined };
      }
      let matchedSignId = '';
      const norm = c.trim();
      if (['أ', 'إ', 'آ', 'ا', 'ء'].includes(norm)) matchedSignId = 'g1';
      else if (['ب'].includes(norm)) matchedSignId = 'd58';
      else if (['ت', 'ة'].includes(norm)) matchedSignId = 'v13';
      else if (['ث'].includes(norm)) matchedSignId = 's29';
      else if (['ج'].includes(norm)) matchedSignId = 'o34';
      else if (['ح', 'ه', 'ة'].includes(norm)) matchedSignId = 'v28';
      else if (['خ'].includes(norm)) matchedSignId = 'f17';
      else if (['د'].includes(norm)) matchedSignId = 'd46';
      else if (['ذ'].includes(norm)) matchedSignId = 'i9';
      else if (['ر'].includes(norm)) matchedSignId = 'd21';
      else if (['ز'].includes(norm)) matchedSignId = 's29';
      else if (['س'].includes(norm)) matchedSignId = 's29';
      else if (['ش'].includes(norm)) matchedSignId = 'n37';
      else if (['ص', 'ع'].includes(norm)) matchedSignId = 'd36';
      else if (['ض'].includes(norm)) matchedSignId = 'd46';
      else if (['ط'].includes(norm)) matchedSignId = 'f35';
      else if (['ظ'].includes(norm)) matchedSignId = 'v28';
      else if (['غ'].includes(norm)) matchedSignId = 'g1';
      else if (['ف'].includes(norm)) matchedSignId = 'i9';
      else if (['ق'].includes(norm)) matchedSignId = 'n29';
      else if (['ك'].includes(norm)) matchedSignId = 'v31';
      else if (['ل'].includes(norm)) matchedSignId = 'e23';
      else if (['م'].includes(norm)) matchedSignId = 'g17';
      else if (['ن'].includes(norm)) matchedSignId = 'n35';
      else if (['و', 'ؤ'].includes(norm)) matchedSignId = 'z7';
      else if (['ي', 'ى', 'ئ'].includes(norm)) matchedSignId = 'm17';

      const sign = matchedSignId ? HIEROGLYPH_SIGNS.find((s) => s.id === matchedSignId) : undefined;
      return {
        char: c,
        sign,
        isSupported: !!sign,
      };
    });
  }, [autoInputText]);

  const handleCopyConvertedOutput = () => {
    const validSignsText = autoConvertedItems
      .filter((item) => item.sign)
      .map((item) => item.sign?.glyph)
      .join('');
    navigator.clipboard.writeText(validSignsText);
    setCopiedOutputToast(true);
    setTimeout(() => setCopiedOutputToast(false), 2500);
  };

  const handleAddConvertedToLab = () => {
    const validSignIds = autoConvertedItems
      .filter((item) => item.sign)
      .map((item) => item.sign!.id);
    if (validSignIds.length > 0) {
      setLabSignIds((prev) => [...prev, ...validSignIds].slice(0, 14));
    }
  };

  // Assessments Hub State
  const [examTargetId, setExamTargetId] = useState<string>('level-1');

  // AI Assistant State
  const [aiMode, setAiMode] = useState<HieroglyphAssistMode>('beginner');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [includeLabSignsInAi, setIncludeLabSignsInAi] = useState(true);

  const persistProgress = (updater: (prev: HieroglyphProgressState) => HieroglyphProgressState) => {
    setHProgress((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(HIEROGLYPH_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  const selectedLevel: HieroglyphLevel = useMemo(
    () => HIEROGLYPH_LEVELS.find((l) => l.id === selectedLevelId) ?? HIEROGLYPH_LEVELS[0],
    [selectedLevelId],
  );

  const selectedLesson: HieroglyphLesson = useMemo(
    () => allLessons.find((l) => l.id === selectedLessonId) ?? allLessons[0],
    [allLessons, selectedLessonId],
  );

  const totalLessonsCount = allLessons.length;
  const completedCount = hProgress.completedLessonIds.length;
  const completionPct =
    totalLessonsCount > 0 ? Math.round((completedCount / totalLessonsCount) * 100) : 0;

  const learnerRankTitle = useMemo(() => {
    if (hProgress.xp >= 500) return { ar: 'قارئ النقوش الملكية', en: 'Royal Inscription Reader' };
    if (hProgress.xp >= 250) return { ar: 'بنّاء الكلمات', en: 'Word Architect' };
    if (hProgress.xp >= 100) return { ar: 'حافظ العلامات', en: 'Keeper of Signs' };
    return { ar: 'مبتدئ في بيت الحياة', en: 'Initiate of the House of Life' };
  }, [hProgress.xp]);

  const openLesson = (lesson: HieroglyphLesson) => {
    setSelectedLevelId(lesson.levelId);
    setSelectedLessonId(lesson.id);
    setActiveTab('curriculum');
    persistProgress((prev) => ({ ...prev, lastLessonId: lesson.id }));
  };

  const handleMarkLessonComplete = (lessonId: string) => {
    const alreadyDone = hProgress.completedLessonIds.includes(lessonId);
    persistProgress((prev) => {
      if (prev.completedLessonIds.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessonIds: [...prev.completedLessonIds, lessonId],
        lastLessonId: lessonId,
        xp: prev.xp + 40,
      };
    });
    if (!alreadyDone) {
      awardProgress({ xpDelta: 40 });
    }
  };

  const handleQuizComplete = (
    targetId: string,
    score: number,
    total: number,
    passed: boolean,
    badgeId?: string,
    lessonIdToComplete?: string,
  ) => {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const prevBest = hProgress.quizBestScores[targetId] ?? 0;
    const xpGain = pct > prevBest ? score * 20 + (passed ? 35 : 0) : 10;

    persistProgress((prev) => {
      const nextLessons =
        passed && lessonIdToComplete && !prev.completedLessonIds.includes(lessonIdToComplete)
          ? [...prev.completedLessonIds, lessonIdToComplete]
          : prev.completedLessonIds;
      const nextExams =
        passed && badgeId && !prev.passedExamIds.includes(targetId)
          ? [...prev.passedExamIds, targetId]
          : prev.passedExamIds;
      const nextBadges =
        passed && badgeId && !prev.badges.includes(badgeId)
          ? [...prev.badges, badgeId]
          : prev.badges;

      return {
        ...prev,
        completedLessonIds: nextLessons,
        passedExamIds: nextExams,
        badges: nextBadges,
        xp: prev.xp + xpGain,
        quizBestScores: {
          ...prev.quizBestScores,
          [targetId]: Math.max(prevBest, pct),
        },
      };
    });
    awardProgress({ xpDelta: xpGain });
  };

  const filteredDictionarySigns = useMemo(() => {
    const q = dictQuery.trim().toLowerCase();
    return HIEROGLYPH_SIGNS.filter((sign) => {
      if (dictCategory !== 'all' && sign.category !== dictCategory) return false;
      if (!q) return true;
      return (
        sign.gardinerCode.toLowerCase().includes(q) ||
        sign.name.ar.toLowerCase().includes(q) ||
        sign.name.en.toLowerCase().includes(q) ||
        sign.transliteration.toLowerCase().includes(q) ||
        sign.arabicApprox.toLowerCase().includes(q) ||
        sign.exampleWord.meaning.ar.toLowerCase().includes(q) ||
        sign.exampleWord.meaning.en.toLowerCase().includes(q)
      );
    });
  }, [dictQuery, dictCategory]);

  const labSigns = useMemo(
    () => labSignIds.map((id) => getSignById(id)).filter((s): s is HieroglyphSign => Boolean(s)),
    [labSignIds],
  );

  const handleLoadPreset = (presetId: string) => {
    const preset = WRITING_LAB_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setLabSignIds(preset.signIds);
    setLabCartouche(preset.isCartouche);
    setLabPresetNote({
      transliteration: preset.transliteration,
      literal: preset.literal[lang],
      contextual: preset.contextual[lang],
    });
  };

  const handleAddSignToLab = (signId: string) => {
    setLabPresetNote(null);
    setLabSignIds((prev) => (prev.length >= 14 ? prev : [...prev, signId]));
  };

  const handleRemoveLabSign = (idx: number) => {
    setLabPresetNote(null);
    setLabSignIds((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleMoveLabSign = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= labSignIds.length) return;
    setLabPresetNote(null);
    setLabSignIds((prev) => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const askAssistant = async (customPrompt?: string, customSigns?: HieroglyphSign[]) => {
    const effectivePrompt = (customPrompt ?? aiPrompt).trim();
    const signsToSend = customSigns ?? (includeLabSignsInAi ? labSigns : []);
    if (!effectivePrompt && signsToSend.length === 0) return;

    setAiLoading(true);
    setAiError(null);
    try {
      const payload = {
        prompt: effectivePrompt,
        lang,
        mode: aiMode,
        direction: labDirection,
        signs: signsToSend.map((s) => ({
          gardinerCode: s.gardinerCode,
          glyph: s.glyph,
          transliteration: s.transliteration,
        })),
      };

      const data = await postSafeJson<{ answer: string }>(
        '/api/hieroglyphs/assist',
        payload,
        lang,
      );
      setAiReply(data.answer);
    } catch (err) {
      const msg =
        err instanceof ApiClientError
          ? err.message
          : lang === 'ar'
            ? 'تعذر الاتصال بمساعد الهيروغليفية حاليًا.'
            : 'Unable to reach the Hieroglyph AI Assistant right now.';
      setAiError(msg);
    } finally {
      setAiLoading(false);
    }
  };

  const sendLabToAssistant = () => {
    setActiveTab('assistant');
    setIncludeLabSignsInAi(true);
    const promptText =
      lang === 'ar'
        ? 'حلل تسلسل العلامات الذي أنشأته في معمل الكتابة: القراءة الصوتية، المعنى الحرفي لكل علامة، وهل يشكّل كلمة أو عبارة مصرية موثقة؟'
        : 'Analyze the sign sequence I built in the Writing Lab: transliteration, sign-by-sign literal breakdown, and whether it forms an attested Egyptian word or phrase.';
    setAiPrompt(promptText);
    void askAssistant(promptText, labSigns);
  };

  const resumeLessonObj =
    allLessons.find((l) => l.id === hProgress.lastLessonId) ?? allLessons[0];

  const examTargetLevel =
    HIEROGLYPH_LEVELS.find((l) => l.id === examTargetId) ?? HIEROGLYPH_LEVELS[0];

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Hero Section: Monumental Overview + Real Rosetta Stone Photograph + Progress */}
      <section className="rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#121622] via-[#0D1018] to-[#090B0F] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C158] tracking-wide">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'ar'
                    ? 'أكاديمية الهيروغليفية | Learn Ancient Egyptian Hieroglyphs'
                    : 'Learn Ancient Egyptian Hieroglyphs | أكاديمية الهيروغليفية'}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#F5EFE2] leading-tight">
                {lang === 'ar' ? 'أكاديمية الهيروغليفية' : 'Ancient Egyptian Hieroglyphs Academy'}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-[#E5C158]">
                {lang === 'ar'
                  ? '«اكتشف لغة المصريين القدماء واقرأ أسرار نقوشهم بنفسك»'
                  : '“Discover the language of the ancient Egyptians and read their inscriptions yourself.”'}
              </p>

              <p className="text-sm sm:text-base text-[#D9CEB8] leading-relaxed max-w-2xl">
                {lang === 'ar'
                  ? 'منهج تفاعلي متدرج باللغة العربية يبدأ من الصفر: اتجاهات القراءة، العلامات الصوتية والمُخصِّصات، تركيب الكلمات، وحتى قراءة الخراطيش الملكية ونقوش المعابد استنادًا إلى مراجع غاردنر وألن.'
                  : 'A progressive interactive curriculum starting from zero: reading directions, phonograms and determinatives, word assembly, and reading royal cartouches and temple walls based on Gardiner and Allen.'}
              </p>
            </div>

            {/* Learner Progress Indicator + CTA */}
            <div className="rounded-xl border border-white/10 bg-[#090C12]/80 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs text-[#8E826D]">
                    {lang === 'ar' ? 'مستوى المتعلم الحالي' : 'Current Learner Rank'}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[#F5EFE2]">
                    {learnerRankTitle[lang]}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono-num">
                  <div className="text-[#E5C158] font-bold">{hProgress.xp} XP</div>
                  <div className="text-[#D9CEB8]">
                    {completedCount}/{totalLessonsCount}{' '}
                    {lang === 'ar' ? 'دروس' : 'Lessons'} ({completionPct}%)
                  </div>
                </div>
              </div>

              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158] transition-all duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openLesson(resumeLessonObj)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] transition-colors cursor-pointer"
                >
                  <span>
                    {completedCount > 0
                      ? lang === 'ar'
                        ? 'متابعة من آخر درس'
                        : 'Resume Last Lesson'
                      : lang === 'ar'
                        ? 'ابدأ التعلم'
                        : 'Start Learning'}
                  </span>
                  <ArrowIcon className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('lab')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm font-semibold text-[#F5EFE2] hover:border-[#E5C158] hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  <PenTool className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'معمل الكتابة' : 'Writing Lab'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('dictionary')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-[#D9CEB8] hover:border-[#D4AF37]/40 hover:text-[#F5EFE2] transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'قاموس العلامات' : 'Sign Dictionary'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] border-t lg:border-t-0 lg:border-s border-white/10">
            <SafeImage
              src="/era-photos/ptolemaic/05-rosetta-stone.jpg"
              alt={
                lang === 'ar'
                  ? 'حجر رشيد — المفتاح التاريخي لقراءة النقوش الهيروغليفية'
                  : 'The Rosetta Stone — Historic key to deciphering hieroglyphs'
              }
              priority={true}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-[#090B0F]/35 to-transparent flex flex-col justify-between p-5">
              <div className="flex justify-end">
                <div className="rounded-xl border border-[#D4AF37]/40 bg-[#090B0F]/85 px-4 py-2 text-[#E5C158] flex items-center gap-3">
                  <HieroglyphGlyph glyph="𓊹𓌃" size="sm" />
                  <span className="text-xs font-mono-num">mdw-nṯr</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-[#E5C158]">
                  {lang === 'ar' ? 'نقش أثري موثق · 196 ق.م' : 'Verified Monumental Inscription · 196 BCE'}
                </div>
                <p className="text-xs text-[#D9CEB8] leading-relaxed">
                  {lang === 'ar'
                    ? 'حجر رشيد (مرسوم ممفيس) — سجل المرسوم بثلاثة خطوط، يتصدرها خط «مدو نتر» الهيروغليفي.'
                    : 'Rosetta Stone (Memphis Decree) — carved in Hieroglyphic (mdw-nṯr), Demotic, and Ancient Greek.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Earned Badges Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {HIEROGLYPH_LEVELS.map((lvl) => {
          const unlocked = hProgress.badges.includes(lvl.badgeId);
          return (
            <div
              key={lvl.id}
              className={`rounded-xl border p-3.5 flex items-center gap-3 transition-colors ${
                unlocked
                  ? 'border-[#D4AF37]/50 bg-[#15120A]'
                  : 'border-white/10 bg-[#11151E]/80 opacity-80'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  unlocked ? 'bg-[#D4AF37]/20 text-[#E5C158]' : 'bg-white/5 text-[#8E826D]'
                }`}
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#F5EFE2] truncate">
                  {lvl.badgeName[lang]}
                </div>
                <div className="text-[11px] text-[#8E826D] truncate">
                  {unlocked
                    ? lang === 'ar'
                      ? 'شارة مفتوحة'
                      : 'Badge Unlocked'
                    : lang === 'ar'
                      ? `اجتز امتحان المستوى ${lvl.order}`
                      : `Pass Level ${lvl.order} Exam`}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Workspace Navigation Tabs */}
      <nav
        aria-label={lang === 'ar' ? 'أقسام أكاديمية الهيروغليفية' : 'Hieroglyphs Academy Tools'}
        className="flex flex-wrap gap-2 border-b border-white/10 pb-3"
      >
        {[
          { id: 'curriculum', icon: BookOpen, label: { ar: 'المنهج والنقوش الحقيقية', en: 'Curriculum & Inscriptions' } },
          { id: 'dictionary', icon: Search, label: { ar: 'قاموس العلامات التفاعلي', en: 'Interactive Dictionary' } },
          { id: 'lab', icon: PenTool, label: { ar: 'معمل الكتابة الهيروغليفية', en: 'Hieroglyphic Writing Lab' } },
          { id: 'quizzes', icon: HelpCircle, label: { ar: 'اختبر نفسك', en: 'Quizzes & Exams' } },
          { id: 'assistant', icon: Cpu, label: { ar: 'المساعد الذكي', en: 'AI Assistant' } },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as AcademyTab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'bg-[#11151E] text-[#D9CEB8] border border-white/10 hover:border-[#D4AF37]/40 hover:text-[#F5EFE2]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label[lang]}</span>
            </button>
          );
        })}
      </nav>

      {/* TAB 1: CURRICULUM & REAL INSCRIPTIONS */}
      {activeTab === 'curriculum' && (
        <div className="space-y-10">
          {/* 4-Level Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIEROGLYPH_LEVELS.map((lvl) => {
              const active = lvl.id === selectedLevel.id;
              const lvlDoneCount = lvl.lessons.filter((l) =>
                hProgress.completedLessonIds.includes(l.id),
              ).length;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    setSelectedLevelId(lvl.id);
                    if (lvl.lessons[0]) {
                      setSelectedLessonId(lvl.lessons[0].id);
                    }
                  }}
                  className={`text-start rounded-xl border p-4 transition-colors flex flex-col justify-between space-y-3 cursor-pointer ${
                    active
                      ? 'border-[#D4AF37] bg-[#16140D]'
                      : 'border-white/10 bg-[#11151E] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono-num text-[#E5C158]">
                      <span>0{lvl.order}</span>
                      <span>
                        {lvlDoneCount}/{lvl.lessons.length}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-[#F5EFE2]">{lvl.title[lang]}</h2>
                    <p className="text-xs text-[#BCAE93] line-clamp-2 leading-relaxed">
                      {lvl.description[lang]}
                    </p>
                  </div>
                  <div className="text-[11px] font-semibold text-[#E5C158]">
                    {lvl.subtitle[lang]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* 2-Column Lesson Navigator + Lesson Reader */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar: Lessons in Selected Level */}
            <aside className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#11151E] p-4 space-y-3">
              <div className="border-b border-white/10 pb-3">
                <div className="text-xs font-semibold text-[#E5C158]">
                  {selectedLevel.title[lang]}
                </div>
                <p className="text-xs text-[#BCAE93] mt-1">{selectedLevel.subtitle[lang]}</p>
              </div>

              <div className="space-y-2">
                {selectedLevel.lessons.map((lesson) => {
                  const isCurrent = lesson.id === selectedLesson.id;
                  const isCompleted = hProgress.completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => openLesson(lesson)}
                      className={`w-full text-start rounded-xl border p-3.5 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        isCurrent
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#F5EFE2]'
                          : 'border-white/10 bg-[#0B0F17] text-[#D9CEB8] hover:border-[#D4AF37]/40'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-mono-num text-[#8E826D]">
                          {lang === 'ar'
                            ? `الدرس ${lesson.order} · ${lesson.durationMinutes} د`
                            : `Lesson ${lesson.order} · ${lesson.durationMinutes} min`}
                        </div>
                        <div className="text-sm font-bold">{lesson.title[lang]}</div>
                      </div>
                      {isCompleted && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setExamTargetId(selectedLevel.id);
                  setActiveTab('quizzes');
                }}
                className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#14120B] px-4 py-3 text-sm font-bold text-[#E5C158] hover:bg-[#D4AF37]/15 transition-colors cursor-pointer"
              >
                {lang === 'ar'
                  ? `الاختبار النهائي للمستوى ${selectedLevel.order}`
                  : `Take Level ${selectedLevel.order} Final Exam`}
              </button>
            </aside>

            {/* Main Lesson Workspace */}
            <article className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#11151E] overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10">
                  <div className="md:col-span-7 p-6 space-y-3">
                    <div className="text-xs font-mono-num text-[#E5C158]">
                      {selectedLevel.title[lang]} ·{' '}
                      {lang === 'ar' ? `الدرس ${selectedLesson.order}` : `Lesson ${selectedLesson.order}`}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                      {selectedLesson.title[lang]}
                    </h2>
                    <p className="text-sm text-[#D9CEB8] leading-relaxed">
                      {selectedLesson.summary[lang]}
                    </p>
                  </div>
                  <div className="md:col-span-5 min-h-[190px] relative">
                    <SafeImage
                      src={selectedLesson.artifactPhoto}
                      alt={selectedLesson.artifactCaption[lang]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 text-[11px] text-[#E8D8B8]">
                      {selectedLesson.artifactCaption[lang]}
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Structured Key Points */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#E5C158] uppercase tracking-wider">
                      {lang === 'ar' ? 'القواعد والمفاهيم الأساسية' : 'Core Rules & Concepts'}
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedLesson.keyPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl border border-white/10 bg-[#0B0F17] p-3.5 text-sm text-[#E8DEC8] leading-relaxed flex items-start gap-3"
                        >
                          <span className="font-mono-num text-xs font-bold text-[#E5C158] pt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Reading Direction Visual Guide (when applicable) */}
                  {selectedLesson.directionNote && (
                    <div className="rounded-xl border border-[#2563EB]/35 bg-[#0D1424] p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#60A5FA]">
                        <Compass className="w-4 h-4" />
                        <span>{lang === 'ar' ? 'توضيح عملي لاتجاه القراءة' : 'Visual Reading-Direction Guide'}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#D9CEB8]">
                        {selectedLesson.directionNote[lang]}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="rounded-lg border border-white/10 bg-[#090C12] p-3 flex items-center justify-between">
                          <span className="text-[#BCAE93]">
                            {lang === 'ar' ? 'اقرأ ← (الطيور تنظر يمينًا)' : 'Read ← (Faces look Right)'}
                          </span>
                          <span className="text-[#E5C158]">
                            <HieroglyphGlyph glyph="𓅓𓅱" size="sm" />
                          </span>
                        </div>
                        <div className="rounded-lg border border-white/10 bg-[#090C12] p-3 flex items-center justify-between">
                          <span className="text-[#BCAE93]">
                            {lang === 'ar' ? 'اقرأ → (الطيور تنظر يسارًا)' : 'Read → (Faces look Left)'}
                          </span>
                          <span className="text-[#E5C158]">
                            <HieroglyphGlyph glyph="𓅓𓅱" size="sm" mirrored={true} />
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Attested Word Examples */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#E5C158]">
                      {lang === 'ar' ? 'نماذج وأمثلة موثقة' : 'Attested Examples'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedLesson.examples.map((ex, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-[#D4AF37]/25 bg-[#090C12] p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-[#E5C158]">
                              <HieroglyphGlyph glyph={ex.glyphs} size="lg" />
                            </div>
                            <div className="text-end">
                              <div className="font-mono-num text-sm font-bold text-[#F5EFE2]">
                                {ex.transliteration}
                              </div>
                              <div className="font-mono-num text-[11px] text-[#8E826D]">
                                {ex.gardinerCodes.join(' · ')}
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-[#E8D8B8] font-semibold">
                            {lang === 'ar' ? 'المعنى الحرفي:' : 'Literal:'} {ex.literalMeaning[lang]}
                          </div>
                          <div className="text-xs text-[#BCAE93]">{ex.contextualMeaning[lang]}</div>
                          <div className="text-[11px] text-[#8E826D] pt-1 border-t border-white/5">
                            {ex.note[lang]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lesson Signs Strip */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#E5C158]">
                      {lang === 'ar' ? 'علامات هذا الدرس (انقر للاستكشاف)' : 'Signs in This Lesson'}
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedLesson.signIds.map((id) => {
                        const sign = getSignById(id);
                        if (!sign) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              setSelectedSign(sign);
                              setActiveTab('dictionary');
                            }}
                            className="rounded-xl border border-white/10 bg-[#0B0F17] px-3.5 py-2.5 hover:border-[#D4AF37] transition-colors flex items-center gap-3 cursor-pointer"
                          >
                            <span className="text-[#E5C158]">
                              <HieroglyphGlyph glyph={sign.glyph} gardinerCode={sign.gardinerCode} size="sm" />
                            </span>
                            <div className="text-start">
                              <div className="text-xs font-bold text-[#F5EFE2]">
                                {sign.transliteration}
                              </div>
                              <div className="text-[10px] font-mono-num text-[#8E826D]">
                                {sign.gardinerCode}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lesson Sources + Mark Complete */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-[11px] text-[#8E826D]">
                      <span className="font-semibold text-[#BCAE93]">
                        {lang === 'ar' ? 'المراجع:' : 'Sources:'}
                      </span>{' '}
                      {selectedLesson.sources.join(' · ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleMarkLessonComplete(selectedLesson.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        hProgress.completedLessonIds.includes(selectedLesson.id)
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-[#D4AF37] text-[#090B0F] hover:bg-[#E5C158]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {hProgress.completedLessonIds.includes(selectedLesson.id)
                          ? lang === 'ar'
                            ? 'تم إتمام الدرس'
                            : 'Lesson Completed'
                          : lang === 'ar'
                            ? 'تحديد الدرس كمكتمل (+40 XP)'
                            : 'Mark Lesson Complete (+40 XP)'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Inline Lesson Check Quiz */}
              <QuizRunner
                quizId={selectedLesson.id}
                title={
                  lang === 'ar'
                    ? `اختبار سريع: ${selectedLesson.title.ar}`
                    : `Lesson Check: ${selectedLesson.title.en}`
                }
                questions={selectedLesson.quiz}
                lang={lang}
                onFinish={(score, total, passed) =>
                  handleQuizComplete(
                    `lesson-${selectedLesson.id}`,
                    score,
                    total,
                    passed,
                    undefined,
                    selectedLesson.id,
                  )
                }
              />
            </article>
          </div>

          {/* Real Archaeological Inscriptions Showcase */}
          <section className="space-y-5 pt-4 border-t border-white/10">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
                {lang === 'ar'
                  ? 'تحليل نقوش أثرية حقيقية من المتاحف والمعابد'
                  : 'Real Temple & Tomb Inscription Analyses'}
              </h2>
              <p className="text-sm text-[#BCAE93]">
                {lang === 'ar'
                  ? 'اربط القواعد النظرية بصور آثار مصرية موثقة مع فصل النقحرة عن المعنى الحرفي والسياقي.'
                  : 'Connect theory directly to verified monument photographs with transliteration separated from literal and contextual meaning.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REAL_INSCRIPTIONS.map((ins) => (
                <div
                  key={ins.id}
                  className="rounded-2xl border border-white/10 bg-[#11151E] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/9] relative overflow-hidden border-b border-white/10">
                    <SafeImage
                      src={ins.photo}
                      alt={ins.title[lang]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 end-3 rounded-xl border border-[#D4AF37]/50 bg-[#090B0F]/90 px-3.5 py-2 text-[#E5C158]">
                      <HieroglyphGlyph glyph={ins.glyphs} size="md" />
                    </div>
                  </div>
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="text-[11px] font-semibold text-[#E5C158]">
                        {ins.monument[lang]} · {ins.era[lang]}
                      </div>
                      <h3 className="text-lg font-bold text-[#F5EFE2]">{ins.title[lang]}</h3>
                      <div className="grid grid-cols-2 gap-2 text-xs rounded-lg bg-[#090C12] border border-white/10 p-3">
                        <div>
                          <div className="text-[#8E826D]">
                            {lang === 'ar' ? 'النقحرة العلمية' : 'Transliteration'}
                          </div>
                          <div className="font-mono-num font-bold text-[#E5C158]">
                            {ins.transliteration}
                          </div>
                        </div>
                        <div>
                          <div className="text-[#8E826D]">
                            {lang === 'ar' ? 'مرحلة اللغة' : 'Language Stage'}
                          </div>
                          <div className="text-[#F5EFE2] font-semibold">
                            {ins.languageStage[lang]}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[#E8D8B8]">
                        <span className="font-bold">
                          {lang === 'ar' ? 'المعنى الحرفي:' : 'Literal:'}
                        </span>{' '}
                        {ins.literalTranslation[lang]}
                      </p>
                      <p className="text-xs text-[#BCAE93] leading-relaxed">
                        {ins.contextualMeaning[lang]}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/10 text-[11px] text-[#8E826D] flex items-center justify-between gap-2">
                      <span>{ins.source}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('assistant');
                          const q =
                            lang === 'ar'
                              ? `اشرح لي النقش الأثري "${ins.title.ar}" (${ins.transliteration}) ومكانه في ${ins.monument.ar}.`
                              : `Explain the authentic inscription "${ins.title.en}" (${ins.transliteration}) from ${ins.monument.en}.`;
                          setAiPrompt(q);
                          void askAssistant(q, []);
                        }}
                        className="text-[#60A5FA] hover:underline font-semibold shrink-0 cursor-pointer"
                      >
                        {lang === 'ar' ? 'تحليل أعمق بالذكاء الاصطناعي' : 'Deep AI Analysis'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: INTERACTIVE HIEROGLYPH DICTIONARY */}
      {activeTab === 'dictionary' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Search, Filter & Sign Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#11151E] p-4 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8E826D] absolute top-1/2 -translate-y-1/2 start-3.5" />
                <input
                  type="search"
                  value={dictQuery}
                  onChange={(e) => setDictQuery(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'ابحث بكود غاردنر (مثل S34)، المعنى (حياة)، أو الصوت (nfr)...'
                      : 'Search Gardiner code (S34), meaning (life), or sound (nfr)...'
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#090C12] ps-10 pe-4 py-2.5 text-sm text-[#F5EFE2] placeholder-[#8E826D] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {(['all', 'uniliteral', 'biliteral', 'triliteral', 'determinative', 'numeral-royal'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setDictCategory(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        dictCategory === cat
                          ? 'bg-[#D4AF37] text-[#090B0F]'
                          : 'bg-[#090C12] text-[#BCAE93] border border-white/10 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {cat === 'all'
                        ? lang === 'ar'
                          ? `الكل (${HIEROGLYPH_SIGNS.length})`
                          : `All (${HIEROGLYPH_SIGNS.length})`
                        : HIEROGLYPH_CATEGORY_LABELS[cat][lang]}
                    </button>
                  ),
                )}
              </div>
            </div>

            {filteredDictionarySigns.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#11151E] p-8 text-center text-sm text-[#BCAE93]">
                {lang === 'ar'
                  ? 'لا توجد علامات مطابقة لبحثك. جرّب البحث بالمعنى (مثل "شمس" أو "حياة") أو كود غاردنر (مثل S34).'
                  : 'No signs matched your search. Try searching by meaning (e.g., "sun", "life") or Gardiner code (e.g., S34).'}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredDictionarySigns.map((sign) => {
                  const active = selectedSign.id === sign.id;
                  return (
                    <button
                      key={sign.id}
                      type="button"
                      onClick={() => setSelectedSign(sign)}
                      className={`rounded-xl border p-4 text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#19150B] text-[#E5C158] shadow-md shadow-[#D4AF37]/20 scale-[1.02]'
                          : 'border-white/10 bg-[#11151E] text-[#F5EFE2] hover:border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="text-[#E5C158] py-0.5">
                        <HieroglyphGlyph glyph={sign.glyph} gardinerCode={sign.gardinerCode} size="lg" />
                      </div>
                      <div className="text-xs font-bold text-[#F5EFE2] truncate w-full">
                        {sign.name.ar}
                      </div>
                      <div className="text-xs font-semibold text-[#E5C158] truncate w-full" dir="ltr">
                        {sign.name.en}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Selected Sign Encyclopedia Panel */}
          <aside className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/30 bg-[#11151E] overflow-hidden sticky top-20">
            <div className="aspect-[16/9] relative border-b border-white/10">
              <SafeImage
                src={selectedSign.artifactPhoto}
                alt={selectedSign.artifactCaption[lang]}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11151E] via-black/30 to-transparent flex items-end p-4">
                <p className="text-xs text-[#E8D8B8]">{selectedSign.artifactCaption[lang]}</p>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl border border-[#D4AF37]/40 bg-[#090C12] flex items-center justify-center text-[#E5C158] shrink-0">
                  <HieroglyphGlyph
                    glyph={selectedSign.glyph}
                    gardinerCode={selectedSign.gardinerCode}
                    size="xl"
                  />
                </div>
                <div className="space-y-1">
                  <div className="font-mono-num text-xs font-bold text-[#E5C158]">
                    Gardiner {selectedSign.gardinerCode} ·{' '}
                    {HIEROGLYPH_CATEGORY_LABELS[selectedSign.category][lang]}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#F5EFE2]">
                    {selectedSign.name[lang]}
                  </h2>
                  <p className="text-xs text-[#BCAE93]">{selectedSign.depiction[lang]}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#090C12] p-3.5 text-xs">
                <div>
                  <div className="text-[#8E826D]">
                    {lang === 'ar' ? 'النقحرة العلمية' : 'Transliteration'}
                  </div>
                  <div className="font-mono-num text-base font-bold text-[#E5C158] mt-0.5">
                    {selectedSign.transliteration}
                  </div>
                </div>
                <div>
                  <div className="text-[#8E826D]">
                    {lang === 'ar' ? 'التقريب الصوتي' : 'Phonetic Guide'}
                  </div>
                  <div className="text-xs font-semibold text-[#F5EFE2] mt-1">
                    {lang === 'ar' ? selectedSign.arabicApprox : selectedSign.phoneticEn}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold text-[#E5C158]">
                  {lang === 'ar' ? 'الوظيفة اللغوية' : 'Linguistic Function'}
                </h3>
                <p className="text-sm text-[#D9CEB8] leading-relaxed">
                  {selectedSign.functionNote[lang]}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0B0F17] p-3.5 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-[11px] text-[#8E826D]">
                    {lang === 'ar' ? 'مثال موثق في كلمة' : 'Attested Example Word'}
                  </div>
                  <div className="font-mono-num text-sm font-bold text-[#F5EFE2]">
                    {selectedSign.exampleWord.transliteration} —{' '}
                    {selectedSign.exampleWord.meaning[lang]}
                  </div>
                </div>
                <div className="text-[#E5C158]">
                  <HieroglyphGlyph glyph={selectedSign.exampleWord.glyphs} size="md" />
                </div>
              </div>

              <div className="text-[11px] text-[#8E826D]">
                {lang === 'ar' ? 'المصدر الأكاديمي:' : 'Academic Reference:'} {selectedSign.source}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    handleAddSignToLab(selectedSign.id);
                    setActiveTab('lab');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] hover:bg-[#E5C158] cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'أضف لمعمل الكتابة' : 'Add to Writing Lab'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('assistant');
                    const q =
                      lang === 'ar'
                        ? `اشرح لي العلامة ${selectedSign.gardinerCode} (${selectedSign.glyph} - ${selectedSign.name.ar}) وتاريخ استخدامها وأمثلة إضافية موثقة.`
                        : `Explain Gardiner sign ${selectedSign.gardinerCode} (${selectedSign.glyph} - ${selectedSign.name.en}) with attested examples.`;
                    setAiPrompt(q);
                    void askAssistant(q, [selectedSign]);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/45 bg-[#0E1629] px-4 py-2 text-xs font-semibold text-[#60A5FA] hover:border-[#60A5FA] cursor-pointer"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'اسأل المساعد الذكي' : 'Ask AI Assistant'}</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 3: INTERACTIVE HIEROGLYPHIC WRITING LAB */}
      {activeTab === 'lab' && (
        <div className="space-y-6">
          {/* Scholarly Integrity Notice */}
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#14120A] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#E8DEC8]">
            <Info className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {lang === 'ar'
                ? 'ملاحظة علمية مهمة: معمل الكتابة يعرض تركيب العلامات الهيروغليفية الحقيقية واتجاهات القراءة والخرطوش الملكي وفق قواعد غاردنر. اللغة المصرية القديمة لا تُكتب باستبدال حروف الأبجدية العربية المعاصرة حرفًا بحرف، بل بنظام تاريخي يدمج العلامات الصوتية والمتممات والمُخصِّصات.'
                : 'Scholarly Note: This lab composes authentic Egyptian signs, directions, and royal cartouches using Gardiner codes. Ancient Egyptian does not map 1-to-1 to modern alphabets as a letter-substitution cipher; it combines phonograms, phonetic complements, and determinatives.'}
            </p>
          </div>

          {/* Preset Words & Cartouches */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#BCAE93] me-1">
              {lang === 'ar' ? 'نماذج جاهزة موثقة:' : 'Verified Presets:'}
            </span>
            {WRITING_LAB_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleLoadPreset(preset.id)}
                className="rounded-lg border border-white/15 bg-[#11151E] px-3 py-1.5 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37] hover:text-[#E5C158] cursor-pointer transition-colors"
              >
                {preset.label[lang]}
              </button>
            ))}
          </div>

          {/* Automatic Arabic-to-Hieroglyphs Live Converter */}
          <div className="rounded-2xl border-2 border-[#D4AF37]/50 bg-gradient-to-b from-[#16140D] to-[#0D1018] p-5 sm:p-6 space-y-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm sm:text-base">
                  <Sparkles className="w-5 h-5" />
                  <span>
                    {lang === 'ar'
                      ? 'محرك التحويل والتأليف التلقائي من العربية إلى الهيروغليفية'
                      : 'Automatic Arabic-to-Hieroglyphs Live Converter'}
                  </span>
                </div>
                <p className="text-xs text-[#BCAE93] mt-1">
                  {lang === 'ar'
                    ? 'اكتب أي كلمة أو جملة عربية أدناه ليتم تحويلها لحظيًا إلى تقريب صوتي هيروغليفي تعليمي وفق نظام غاردنر.'
                    : 'Type any Arabic word or sentence below for instant educational phonetic conversion into Gardiner hieroglyphs.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoInputText('مصر القديمة')}
                  className="rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-bold text-[#E5C158] hover:bg-[#D4AF37]/20 cursor-pointer"
                >
                  {lang === 'ar' ? 'مثال: مصر القديمة' : 'Example: Ancient Egypt'}
                </button>
                <button
                  type="button"
                  onClick={() => setAutoInputText('')}
                  className="rounded-lg border border-white/10 bg-[#11151E] px-3 py-1.5 text-xs font-semibold text-rose-400 hover:border-rose-400 cursor-pointer"
                >
                  {lang === 'ar' ? 'مسح النص' : 'Clear Text'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Arabic Input */}
              <div className="lg:col-span-5 space-y-2">
                <label className="block text-xs font-semibold text-[#D9CEB8]">
                  {lang === 'ar' ? 'النص العربي المُدخل:' : 'Input Arabic Text:'}
                </label>
                <textarea
                  rows={3}
                  value={autoInputText}
                  onChange={(e) => setAutoInputText(e.target.value)}
                  placeholder={lang === 'ar' ? 'اكتب هنا بالعربية...' : 'Type here in Arabic...'}
                  className="w-full rounded-xl border border-white/15 bg-[#090C12] p-3.5 text-sm text-[#F5EFE2] placeholder:text-[#8E826D] focus:border-[#D4AF37] focus:outline-none resize-none font-arabic"
                />
                <div className="flex items-center justify-between text-[11px] text-[#8E826D]">
                  <span>{lang === 'ar' ? 'تحويل لحظي أثناء الكتابة' : 'Live real-time translation'}</span>
                  <span className="font-mono-num">{autoInputText.length} chars</span>
                </div>
              </div>

              {/* Converted Hieroglyphics Output Display */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#D9CEB8]">
                    {lang === 'ar' ? 'التمثيل الهيروغليفي الناتِج (RTL):' : 'Converted Hieroglyphs Output (RTL):'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={autoConvertedItems.every((item) => !item.sign)}
                      onClick={handleCopyConvertedOutput}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#E5C158] hover:bg-[#D4AF37]/25 disabled:opacity-40 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{copiedOutputToast ? (lang === 'ar' ? 'تم النسخ!' : 'Copied!') : (lang === 'ar' ? 'نسخ الرموز' : 'Copy Signs')}</span>
                    </button>
                    <button
                      type="button"
                      disabled={autoConvertedItems.every((item) => !item.sign)}
                      onClick={handleAddConvertedToLab}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-40 cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'أضف لمعمل النقش' : 'Add to Inscription Board'}</span>
                    </button>
                  </div>
                </div>

                {/* Tablet Box showing converted signs RTL */}
                <div className="min-h-[110px] rounded-xl border border-[#D4AF37]/30 bg-[#090C12] p-4 flex flex-wrap items-center justify-center gap-2.5">
                  {autoInputText.trim() === '' ? (
                    <p className="text-xs text-[#8E826D]">
                      {lang === 'ar' ? 'اكتب نصًا أعلاه لعرض الرموز المقابلة.' : 'Type text above to display converted signs.'}
                    </p>
                  ) : (
                    autoConvertedItems.map((item, idx) => {
                      if (item.sign) {
                        return (
                          <button
                            key={`conv-${idx}`}
                            type="button"
                            onClick={() => setSelectedConvertedSignInfo({ char: item.char, sign: item.sign })}
                            className="group relative flex flex-col items-center rounded-lg border border-white/10 bg-[#111622] p-2 hover:border-[#D4AF37] transition-all cursor-pointer"
                            title={lang === 'ar' ? `يمثل الحرف العربي: ${item.char}` : `Represents Arabic letter: ${item.char}`}
                          >
                            <span className="text-[#E5C158] text-2xl font-hieroglyph">
                              {item.sign.glyph}
                            </span>
                            <span className="font-mono-num text-[10px] text-[#D9CEB8] mt-1">
                              {item.sign.gardinerCode}
                            </span>
                            <span className="absolute -top-6 bg-[#1F2937] text-[#F5EFE2] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow">
                              {item.char} → {item.sign.transliteration}
                            </span>
                          </button>
                        );
                      } else {
                        // Unsupported or space/punctuation
                        return (
                          <div
                            key={`conv-unsupported-${idx}`}
                            className={`flex flex-col items-center justify-center px-2 py-1 rounded-lg border ${
                              item.char.trim() === ''
                                ? 'w-4 border-transparent bg-transparent'
                                : 'border-rose-500/40 bg-rose-500/10 text-rose-300 text-xs'
                            }`}
                          >
                            <span className="font-arabic font-bold text-sm">
                              {item.char === ' ' ? '␣' : item.char}
                            </span>
                            {item.char.trim() !== '' && (
                              <span className="text-[9px] text-rose-400 mt-0.5">
                                {lang === 'ar' ? 'غير مدعوم' : 'Not supported'}
                              </span>
                            )}
                          </div>
                        );
                      }
                    })
                  )}
                </div>

                {selectedConvertedSignInfo && (
                  <div className="rounded-lg border border-[#D4AF37]/35 bg-[#14120A] p-3 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#E5C158]">
                        {lang === 'ar' ? 'معلومة الرمز المحدد:' : 'Selected Sign Info:'}
                      </span>{' '}
                      <span className="text-[#F5EFE2]">
                        {lang === 'ar' ? `يمثل الحرف العربي "${selectedConvertedSignInfo.char}" بالرمز ` : `Represents Arabic letter "${selectedConvertedSignInfo.char}" with sign `}
                        <strong className="text-[#E5C158]">{selectedConvertedSignInfo.sign?.gardinerCode}</strong> ({selectedConvertedSignInfo.sign?.transliteration}) — {selectedConvertedSignInfo.sign?.name[lang]}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedConvertedSignInfo(null)}
                      className="text-[#8E826D] hover:text-[#F5EFE2] cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                <div className="text-[11px] text-[#BCAE93] leading-relaxed bg-[#11151E] p-3 rounded-xl border border-white/10 space-y-1">
                  <div className="font-bold text-[#E5C158]">
                    {lang === 'ar' ? 'توضيح أكاديمي علمي:' : 'Scholarly Disclaimer:'}
                  </div>
                  <p>
                    {lang === 'ar'
                      ? 'هذا التحويل يمثل تقريبًا صوتيًا تعليميًا باستخدام علامات الألفبائية الأحادية (Uniliterals) لتقريب نطق الكلمات، وليس ترجمة لغوية أو إملاءً هيروغليفيًا تاريخيًا أصيلًا.'
                      : 'This conversion is an educational phonetic approximation using Egyptian uniliterals, not a direct linguistic translation or classical spelling.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Composition Canvas & Controls */}
            <div className="lg:col-span-7 rounded-2xl border border-[#D4AF37]/30 bg-[#0D1018] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="text-lg font-bold text-[#F5EFE2]">
                  {lang === 'ar' ? 'لوحة تركيب النقش' : 'Inscription Composition Board'}
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'rtl', label: { ar: 'يمين ← يسار', en: 'RTL ←' } },
                      { id: 'ltr', label: { ar: 'يسار → يمين', en: 'LTR →' } },
                      { id: 'ttb', label: { ar: 'عمود رأسي ↓', en: 'Vertical ↓' } },
                    ] as const
                  ).map((dirOpt) => (
                    <button
                      key={dirOpt.id}
                      type="button"
                      onClick={() => setLabDirection(dirOpt.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                        labDirection === dirOpt.id
                          ? 'bg-[#D4AF37] text-[#090B0F]'
                          : 'bg-[#11151E] text-[#BCAE93] border border-white/10'
                      }`}
                    >
                      {dirOpt.label[lang]}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setLabCartouche((v) => !v)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold border cursor-pointer ${
                      labCartouche
                        ? 'border-[#E5C158] bg-[#D4AF37]/20 text-[#E5C158]'
                        : 'border-white/10 bg-[#11151E] text-[#BCAE93]'
                    }`}
                  >
                    {lang === 'ar' ? 'إطار الخرطوش' : 'Cartouche Frame'}
                  </button>
                </div>
              </div>

              {/* Rendered Stone Tablet Preview */}
              <div className="min-h-[180px] rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#171510] to-[#0E0D0A] p-6 flex items-center justify-center">
                {labSigns.length === 0 ? (
                  <p className="text-sm text-[#8E826D]">
                    {lang === 'ar'
                      ? 'اختر علامات من اللوحة المقابلة لبدء تركيب نقش هيروغليفي.'
                      : 'Select signs from the palette to compose an inscription.'}
                  </p>
                ) : (
                  <div
                    className={`inline-flex items-center justify-center gap-3 p-4 transition-all ${
                      labDirection === 'ttb'
                        ? 'flex-col'
                        : labDirection === 'rtl'
                          ? 'flex-row-reverse'
                          : 'flex-row'
                    } ${
                      labCartouche
                        ? 'rounded-[999px] border-2 border-[#D4AF37] px-8 py-5 shadow-inner'
                        : 'rounded-xl border border-dashed border-white/15'
                    }`}
                  >
                    {labSigns.map((sign, idx) => (
                      <div key={`${sign.id}-${idx}`} className="group relative flex flex-col items-center">
                        <span className="text-[#E5C158]">
                          <HieroglyphGlyph
                            glyph={sign.glyph}
                            gardinerCode={sign.gardinerCode}
                            size="lg"
                            mirrored={labDirection === 'ltr'}
                            showCode={true}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Editable Sequence Queue */}
              {labSigns.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#BCAE93]">
                    <span>
                      {lang === 'ar'
                        ? 'ترتيب العلامات المختارة (تحكم بالحذف وإعادة الترتيب):'
                        : 'Sequence Queue (reorder or remove):'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setLabSignIds([]);
                        setLabPresetNote(null);
                      }}
                      className="inline-flex items-center gap-1 text-rose-400 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'مسح الكل' : 'Clear'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {labSigns.map((sign, idx) => (
                      <div
                        key={`${sign.id}-ctrl-${idx}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#11151E] px-2.5 py-1.5 text-xs"
                      >
                        <span className="font-mono-num text-[#E5C158]">{sign.gardinerCode}</span>
                        <span className="text-[#D9CEB8]">({sign.transliteration})</span>
                        <button
                          type="button"
                          onClick={() => handleMoveLabSign(idx, -1)}
                          disabled={idx === 0}
                          className="text-[#8E826D] hover:text-[#F5EFE2] disabled:opacity-30 cursor-pointer px-1"
                          aria-label="Move earlier"
                        >
                          ‹
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveLabSign(idx, 1)}
                          disabled={idx === labSigns.length - 1}
                          className="text-[#8E826D] hover:text-[#F5EFE2] disabled:opacity-30 cursor-pointer px-1"
                          aria-label="Move later"
                        >
                          ›
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveLabSign(idx)}
                          className="text-rose-400 hover:text-rose-300 cursor-pointer px-1"
                          aria-label="Remove sign"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reading Breakdown & Send to AI */}
              <div className="rounded-xl border border-white/10 bg-[#11151E] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-[#8E826D]">
                    {lang === 'ar' ? 'القراءة الصوتية التقريبية للتسلسل:' : 'Phonetic Transliteration:'}
                  </div>
                  <div className="font-mono-num text-sm font-bold text-[#E5C158]">
                    {labPresetNote?.transliteration ||
                      (labSigns.length > 0
                        ? labSigns.map((s) => s.transliteration).join(' · ')
                        : '—')}
                  </div>
                </div>
                {labPresetNote && (
                  <div className="text-xs text-[#D9CEB8] space-y-0.5 pt-1 border-t border-white/10">
                    <div>
                      <span className="font-bold text-[#F5EFE2]">
                        {lang === 'ar' ? 'المعنى الموثق:' : 'Attested Meaning:'}
                      </span>{' '}
                      {labPresetNote.literal}
                    </div>
                    <div className="text-[#BCAE93]">{labPresetNote.contextual}</div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    disabled={labSigns.length === 0}
                    onClick={sendLabToAssistant}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-40 cursor-pointer transition-colors"
                  >
                    <Cpu className="w-4 h-4" />
                    <span>
                      {lang === 'ar'
                        ? 'حلل هذا التركيب بالمساعد الذكي'
                        : 'Analyze Sequence with AI Assistant'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sign Picker Palette */}
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#11151E] p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-sm font-bold text-[#F5EFE2]">
                  {lang === 'ar' ? 'لوحة العلامات لإضافتها' : 'Sign Picker Palette'}
                </h3>
                <span className="text-[11px] font-mono-num text-[#8E826D]">
                  {labSigns.length}/14
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[440px] overflow-y-auto pe-1">
                {HIEROGLYPH_SIGNS.map((sign) => (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => handleAddSignToLab(sign.id)}
                    className="rounded-xl border border-white/10 bg-[#090C12] p-2.5 text-center hover:border-[#D4AF37] transition-colors flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <span className="text-[#E5C158]">
                      <HieroglyphGlyph glyph={sign.glyph} gardinerCode={sign.gardinerCode} size="sm" />
                    </span>
                    <span className="font-mono-num text-[11px] font-bold text-[#F5EFE2] truncate w-full">
                      {sign.transliteration}
                    </span>
                    <span className="text-[10px] text-[#8E826D] truncate w-full">
                      {sign.gardinerCode}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Arabic Alphabet Pad (28 Letters) */}
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#11151E] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#F5EFE2]">
                    {lang === 'ar' ? 'لوحة الأبجدية العربية (28 حرفًا)' : 'Arabic Alphabet Pad (28 Letters)'}
                  </h3>
                  <p className="text-xs text-[#BCAE93] mt-0.5">
                    {lang === 'ar'
                      ? 'انقر على أي حرف عربي لعرض الرمز الهيروغليفي المُقابل وإضافته مباشرة إلى لوحة تركيب النقش.'
                      : 'Click any Arabic letter to view its corresponding hieroglyphic sign and add it directly to your composition.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-14 gap-2.5">
                {ARABIC_ALPHABET_MAP.map((item) => {
                  const sign = getSignById(item.signId);
                  return (
                    <button
                      key={`ar-alpha-${item.letter}`}
                      type="button"
                      onClick={() => handleAddSignToLab(item.signId)}
                      className="group rounded-xl border border-white/10 bg-[#090C12] p-3 text-center hover:border-[#D4AF37] hover:bg-[#16140D] transition-all cursor-pointer flex flex-col items-center justify-between gap-2 shadow-sm"
                    >
                      <span className="text-lg sm:text-xl font-bold text-[#F5EFE2] group-hover:text-[#E5C158] transition-colors">
                        {item.letter}
                      </span>
                      {sign ? (
                        <span className="text-[#E5C158] py-1">
                          <HieroglyphGlyph glyph={sign.glyph} gardinerCode={sign.gardinerCode} size="md" />
                        </span>
                      ) : (
                        <span className="text-xs text-[#8E826D]">—</span>
                      )}
                      <span className="text-[10px] font-mono-num text-[#8E826D] group-hover:text-[#D9CEB8]">
                        {sign?.gardinerCode || item.signId}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: QUIZZES & LEVEL EXAMS HUB */}
      {activeTab === 'quizzes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {HIEROGLYPH_LEVELS.map((lvl) => {
              const active = examTargetId === lvl.id;
              const best = hProgress.quizBestScores[`exam-${lvl.id}`];
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setExamTargetId(lvl.id)}
                  className={`text-start rounded-xl border p-4 transition-colors cursor-pointer space-y-1.5 ${
                    active
                      ? 'border-[#D4AF37] bg-[#16140D]'
                      : 'border-white/10 bg-[#11151E] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono-num text-[#E5C158]">
                    <span>{lang === 'ar' ? `امتحان المستوى ${lvl.order}` : `Level ${lvl.order} Exam`}</span>
                    {best !== undefined && <span>{best}%</span>}
                  </div>
                  <div className="text-sm font-bold text-[#F5EFE2]">{lvl.title[lang]}</div>
                  <div className="text-[11px] text-[#BCAE93]">
                    {lang === 'ar' ? `الشارة: ${lvl.badgeName.ar}` : `Badge: ${lvl.badgeName.en}`}
                  </div>
                </button>
              );
            })}
          </div>

          <QuizRunner
            quizId={`exam-${examTargetLevel.id}`}
            title={
              lang === 'ar'
                ? `الاختبار التقييمي النهائي — ${examTargetLevel.title.ar}`
                : `Final Assessment — ${examTargetLevel.title.en}`
            }
            questions={examTargetLevel.finalExam}
            lang={lang}
            onFinish={(score, total, passed) =>
              handleQuizComplete(
                `exam-${examTargetLevel.id}`,
                score,
                total,
                passed,
                examTargetLevel.badgeId,
              )
            }
          />
        </div>
      )}

      {/* TAB 5: AI HIEROGLYPH ASSISTANT */}
      {activeTab === 'assistant' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-2xl border border-[#2563EB]/30 bg-[#0D1322] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-xl font-bold text-[#F5EFE2]">
                  {lang === 'ar'
                    ? 'مساعد الهيروغليفية الذكي (مدعوم بنماذج Gemini)'
                    : 'AI Hieroglyph Assistant'}
                </h2>
                <p className="text-xs text-[#BCAE93] mt-1">
                  {lang === 'ar'
                    ? 'يفصل بين القراءة الصوتية والمعنى الحرفي والمعنى السياقي، ويوضح مرحلة اللغة والمصادر الأكاديمية.'
                    : 'Separates phonetic transliteration, literal sign meaning, contextual translation, language stage, and academic sources.'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {(['beginner', 'scholarly'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setAiMode(m)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      aiMode === m
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#11151E] text-[#BCAE93] border border-white/10'
                    }`}
                  >
                    {m === 'beginner'
                      ? lang === 'ar'
                        ? 'مبسط للمبتدئ'
                        : 'Beginner Friendly'
                      : lang === 'ar'
                        ? 'أكاديمي متخصص'
                        : 'Scholarly Depth'}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-2">
              {(lang === 'ar'
                ? [
                    'ما الفرق بين العلامة الصوتية والمتمم الصوتي والمُخصِّص مع مثال عنخ؟',
                    'حلل صيغة القرابين الجنائزية ḥtp-dj-nsw (𓇓𓏏𓊵𓏙) وسبب تقديم علامة الملك.',
                    'لماذا لا يمكن تحويل جملة عربية حديثة إلى الهيروغليفية باستبدال الحروف؟',
                    'قارن بين كتابة اسم خوفو 𓐍𓅱𓆑𓅱 واسم تحتمس الثالث 𓇳𓏠𓈖𓆣.',
                  ]
                : [
                    'Explain phonogram vs. phonetic complement vs. determinative using ꜥnḫ (𓋹𓈖𓐍).',
                    'Analyze the offering formula ḥtp-dj-nsw (𓇓𓏏𓊵𓏙) and honorific transposition.',
                    'Why is a 1-to-1 alphabet substitution cipher not real Ancient Egyptian?',
                    'Compare Khufu (𓐍𓅱𓆑𓅱) and Menkheperre (𓇳𓏠𓈖𓆣).',
                  ]
              ).map((qText, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setAiPrompt(qText);
                    void askAssistant(qText);
                  }}
                  className="rounded-lg border border-white/15 bg-[#090C12] px-3 py-1.5 text-xs text-[#D9CEB8] hover:border-[#60A5FA] hover:text-white cursor-pointer text-start"
                >
                  {qText}
                </button>
              ))}
            </div>

            {/* Include active lab signs toggle */}
            {labSigns.length > 0 && (
              <label className="flex items-center gap-2.5 text-xs text-[#D9CEB8] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeLabSignsInAi}
                  onChange={(e) => setIncludeLabSignsInAi(e.target.checked)}
                  className="accent-[#D4AF37]"
                />
                <span>
                  {lang === 'ar'
                    ? `إرفاق تسلسل معمل الكتابة الحالي (${labSigns.map((s) => s.gardinerCode).join(' · ')})`
                    : `Attach current Writing Lab sequence (${labSigns.map((s) => s.gardinerCode).join(' · ')})`}
                </span>
              </label>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void askAssistant();
              }}
              className="space-y-3"
            >
              <textarea
                rows={3}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'اكتب سؤالك عن علامة هيروغليفية، نقش أثري، قاعدة نحوية، أو قراءة خرطوش ملكي...'
                    : 'Ask about a hieroglyph sign, monument inscription, grammar rule, or royal cartouche...'
                }
                className="w-full rounded-xl border border-white/15 bg-[#090C12] p-3.5 text-sm text-[#F5EFE2] placeholder-[#8E826D] focus:border-[#60A5FA] focus:outline-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-[#8E826D]">
                  {lang === 'ar'
                    ? 'يوضّح أي قراءات غير مؤكدة ولا يلفّق رموزًا أو ترجمات وهمية.'
                    : 'Flags uncertain readings and avoids invented sign codes or cipher claims.'}
                </span>
                <button
                  type="submit"
                  disabled={aiLoading || (!aiPrompt.trim() && !(includeLabSignsInAi && labSigns.length > 0))}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1D4ED8] disabled:opacity-45 cursor-pointer transition-colors"
                >
                  <Cpu className="w-4 h-4" />
                  <span>
                    {aiLoading
                      ? lang === 'ar'
                        ? 'جارٍ التحليل العلمي...'
                        : 'Analyzing...'
                      : lang === 'ar'
                        ? 'إرسال للمساعد الذكي'
                        : 'Ask Assistant'}
                  </span>
                </button>
              </div>
            </form>

            {aiError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200 flex items-center justify-between gap-3">
                <span>{aiError}</span>
                <button
                  type="button"
                  onClick={() => void askAssistant()}
                  className="rounded-lg border border-rose-400/50 px-3 py-1 text-xs font-semibold hover:bg-rose-500/20 cursor-pointer shrink-0"
                >
                  {lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}
                </button>
              </div>
            )}

            {aiReply && (
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#090C12] p-5 space-y-2">
                <div className="text-xs font-bold text-[#E5C158]">
                  {lang === 'ar' ? 'التحليل العلمي الموثق' : 'Verified Egyptological Analysis'}
                </div>
                <div className="text-sm text-[#F5EFE2] leading-relaxed whitespace-pre-wrap">
                  {aiReply}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Academic Sources Panel */}
          <aside className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#11151E] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#E5C158]">
              <Layers className="w-4 h-4" />
              <span>{lang === 'ar' ? 'المراجع العلمية المعتمدة' : 'Authoritative References'}</span>
            </div>
            <p className="text-xs text-[#BCAE93] leading-relaxed">
              {lang === 'ar'
                ? 'تستند الدروس وقاموس العلامات وقواعد النطق في هذه الأكاديمية إلى المراجع الكلاسيكية المعتمدة في علم المصريات:'
                : 'Curriculum, sign values, and transliterations follow established Egyptological authorities:'}
            </p>
            <ul className="space-y-2.5 text-xs text-[#D9CEB8]">
              <li className="rounded-lg border border-white/10 bg-[#090C12] p-3">
                <div className="font-bold text-[#F5EFE2]">Alan H. Gardiner — Egyptian Grammar</div>
                <div className="text-[#8E826D]">3rd ed., Griffith Institute, Oxford (1957)</div>
              </li>
              <li className="rounded-lg border border-white/10 bg-[#090C12] p-3">
                <div className="font-bold text-[#F5EFE2]">James P. Allen — Middle Egyptian</div>
                <div className="text-[#8E826D]">Cambridge University Press (3rd ed., 2014)</div>
              </li>
              <li className="rounded-lg border border-white/10 bg-[#090C12] p-3 flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#F5EFE2]">Thesaurus Linguae Aegyptiae</div>
                  <div className="text-[#8E826D]">Berlin-Brandenburg Academy</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#8E826D] shrink-0" />
              </li>
              <li className="rounded-lg border border-white/10 bg-[#090C12] p-3">
                <div className="font-bold text-[#F5EFE2]">Oriental Institute — Univ. of Chicago</div>
                <div className="text-[#8E826D]">Epigraphic Survey & Demotic/Egyptian Resources</div>
              </li>
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
};

export default HieroglyphsAcademyPage;
