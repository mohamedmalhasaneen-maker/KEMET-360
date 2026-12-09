import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  CheckCircle2,
  Compass,
  Crown,
  KeyRound,
  Search,
  Shield,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ERAS } from '../data/eras';
import {
  BADGES,
  CHRONOLOGY_PUZZLE_SETS,
  IDENTIFY_ARTIFACT_CHALLENGES,
  PHARAOHS_CHALLENGE_LEVELS,
  TOMB_MYSTERY_STAGES,
} from '../data/quests';
import { checkChronologyOrder, gradeQuiz, xpForNextLevel } from '../utils/questLogic';
import { fetchLeaderboardTop } from '../firebase/service';
import type { ChronologyItem, LeaderboardEntry } from '../types';
import { SafeImage } from '../components/SafeImage';

type QuestGameId = 'identify' | 'chronology' | 'tomb' | 'pharaohs' | 'time-journey';

export const QuestPage: React.FC = () => {
  const { lang, progress, awardProgress, user, loginWithGoogle, navigate } = useApp();

  const [activeGame, setActiveGame] = useState<QuestGameId>('identify');

  // Game 1: Identify Artifact
  const [identifyIdx, setIdentifyIdx] = useState(0);
  const [identifyChoice, setIdentifyChoice] = useState<number | null>(null);
  const [identifyDone, setIdentifyDone] = useState(false);

  // Game 2: Chronological Order
  const [chronoItems, setChronoItems] = useState<ChronologyItem[]>(() => [
    CHRONOLOGY_PUZZLE_SETS[0][2],
    CHRONOLOGY_PUZZLE_SETS[0][0],
    CHRONOLOGY_PUZZLE_SETS[0][4],
    CHRONOLOGY_PUZZLE_SETS[0][1],
    CHRONOLOGY_PUZZLE_SETS[0][3],
  ]);
  const [chronoResult, setChronoResult] = useState<ReturnType<typeof checkChronologyOrder> | null>(
    null,
  );

  // Game 3: Tomb Mystery
  const [tombStageIdx, setTombStageIdx] = useState(0);
  const [tombChoice, setTombChoice] = useState<number | null>(null);
  const [tombRevealed, setTombRevealed] = useState(false);
  const [tombCleared, setTombCleared] = useState(false);

  // Game 4: Pharaohs Challenge
  const [pharaohLevelIdx, setPharaohLevelIdx] = useState(0);
  const [pharaohAnswers, setPharaohAnswers] = useState<Record<string, number>>({});
  const [pharaohSubmitted, setPharaohSubmitted] = useState(false);

  // Game 5: Time Journey
  const [journeyIdx, setJourneyIdx] = useState(0);
  const [journeyChoice, setJourneyChoice] = useState<string | null>(null);
  const [journeyScore, setJourneyScore] = useState(0);
  const [journeyFinished, setJourneyFinished] = useState(false);

  // Leaderboard
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [lbLoading, setLbLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setLeaderboard([]);
      return;
    }
    setLbLoading(true);
    fetchLeaderboardTop()
      .then((rows) => setLeaderboard(rows))
      .catch((err) => console.error('Leaderboard load skipped:', err))
      .finally(() => setLbLoading(false));
  }, [user, progress.xp]);

  const currentIdentify = IDENTIFY_ARTIFACT_CHALLENGES[identifyIdx];
  const currentTomb = TOMB_MYSTERY_STAGES[tombStageIdx];
  const currentPharaohLevel = PHARAOHS_CHALLENGE_LEVELS[pharaohLevelIdx];

  const journeyTasks = [
    {
      clue: {
        ar: 'شُيّد فيه هرم زوسر المدرج وأهرامات الجيزة الثلاثة العظمى.',
        en: 'Witnessed Djoser’s Step Pyramid and the three Great Pyramids of Giza.',
      },
      correctEraId: 'old-kingdom',
      options: ['early-dynastic', 'old-kingdom', 'new-kingdom'],
    },
    {
      clue: {
        ar: 'عهد الإمبراطورية المصرية، تحتمس الثالث، حتشبسوت، وتوت عنخ آمون.',
        en: 'Egypt’s imperial zenith under Hatshepsut, Thutmose III, and Tutankhamun.',
      },
      correctEraId: 'new-kingdom',
      options: ['middle-kingdom', 'new-kingdom', 'late-period'],
    },
    {
      clue: {
        ar: 'تأسست فيه مكتبة الإسكندرية ونُقش حجر رشيد بثلاثة خطوط عام 196 ق.م.',
        en: 'Saw the Library of Alexandria and the carving of the Rosetta Stone (196 BCE).',
      },
      correctEraId: 'ptolemaic',
      options: ['ptolemaic', 'roman', 'predynastic'],
    },
  ];
  const currentJourney = journeyTasks[journeyIdx];

  const handleIdentifySelect = async (oIdx: number) => {
    if (identifyDone) return;
    setIdentifyChoice(oIdx);
    setIdentifyDone(true);
    if (oIdx === currentIdentify.correctIndex) {
      await awardProgress({
        xpDelta: 45,
        completedQuestId: identifyIdx === IDENTIFY_ARTIFACT_CHALLENGES.length - 1 ? 'identify-artifact' : undefined,
      });
    }
  };

  const moveChronoItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= chronoItems.length) return;
    const copy = [...chronoItems];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setChronoItems(copy);
    setChronoResult(null);
  };

  const handleVerifyChronology = async () => {
    const res = checkChronologyOrder(chronoItems);
    setChronoResult(res);
    if (res.xpEarned > 0) {
      await awardProgress({
        xpDelta: res.xpEarned,
        completedQuestId: res.isPerfect ? 'chronological-order' : undefined,
      });
    }
  };

  const handleTombAnswer = async (oIdx: number) => {
    if (tombRevealed) return;
    setTombChoice(oIdx);
    setTombRevealed(true);
    if (oIdx === currentTomb.correctIndex) {
      const isLast = tombStageIdx === TOMB_MYSTERY_STAGES.length - 1;
      await awardProgress({
        xpDelta: 50,
        completedQuestId: isLast ? 'tomb-mystery' : undefined,
      });
      if (isLast) setTombCleared(true);
    }
  };

  const pharaohResult = gradeQuiz(currentPharaohLevel.questions, pharaohAnswers);
  const handlePharaohSubmit = async () => {
    setPharaohSubmitted(true);
    if (pharaohResult.xpEarned > 0) {
      await awardProgress({
        xpDelta: pharaohResult.xpEarned,
        completedQuestId: pharaohResult.passed ? 'pharaohs-challenge' : undefined,
      });
    }
  };

  const handleJourneySelect = async (eraId: string) => {
    if (journeyChoice) return;
    setJourneyChoice(eraId);
    const isCorrect = eraId === currentJourney.correctEraId;
    if (isCorrect) {
      setJourneyScore((s) => s + 1);
      await awardProgress({ xpDelta: 40 });
    }
  };

  const nextLevelXp = xpForNextLevel(progress.level);
  const currentLevelBaseXp = (progress.level - 1) * 250;
  const levelProgressPct = Math.min(
    100,
    Math.max(4, Math.round(((progress.xp - currentLevelBaseXp) / (nextLevelXp - currentLevelBaseXp)) * 100)),
  );

  const gameTabs: Array<{ id: QuestGameId; label: { ar: string; en: string }; icon: React.ReactNode }> = [
    { id: 'identify', label: { ar: 'اكتشف الأثر', en: 'Identify Artifact' }, icon: <Search className="w-4 h-4" /> },
    { id: 'chronology', label: { ar: 'ترتيب العصور', en: 'Chronological Order' }, icon: <Sparkles className="w-4 h-4" /> },
    { id: 'tomb', label: { ar: 'لغز المقبرة', en: 'Tomb Mystery' }, icon: <KeyRound className="w-4 h-4" /> },
    { id: 'pharaohs', label: { ar: 'تحدي الفراعنة', en: 'Pharaohs Challenge' }, icon: <Crown className="w-4 h-4" /> },
    { id: 'time-journey', label: { ar: 'رحلة الزمن', en: 'Time Journey' }, icon: <Compass className="w-4 h-4" /> },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-10">
      {/* Header & Player Telemetry */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#E5C158]">
            {lang === 'ar' ? 'التعليم بالتلعيب — 5 ألعاب معرفية موثقة' : 'EGYPT QUEST · Gamified Historical Learning'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'مغامرات عبر الزمن — EGYPT QUEST' : 'EGYPT QUEST: Interactive Challenges'}
          </h1>
          <p className="text-sm text-[#BCAE93]">
            {lang === 'ar'
              ? 'اجمع نقاط الخبرة XP، افتح الشارات الملكية والشهادات، وتابع تقدمك محليًا أو عبر السحابة عند تسجيل الدخول.'
              : 'Earn XP through 5 knowledge-driven games, unlock badges and certificates, and sync your rank.'}
          </p>
        </div>

        <div className="rounded-xl border border-[#D4AF37]/30 bg-[#11151E] p-4 min-w-[280px] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#E5C158]">{progress.displayName}</span>
            <span className="font-mono-num text-[#F5EFE2]">
              {lang === 'ar' ? `المستوى ${progress.level}` : `Level ${progress.level}`} · {progress.xp} XP
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#D4AF37] transition-all"
              style={{ width: `${levelProgressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#8E826D] font-mono-num">
            <span>
              {lang === 'ar'
                ? `الشارات: ${progress.badges.length}/${BADGES.length}`
                : `Badges: ${progress.badges.length}/${BADGES.length}`}
            </span>
            <span>
              {lang === 'ar'
                ? `الألعاب المكتملة: ${progress.completedQuests.length}/5`
                : `Quests: ${progress.completedQuests.length}/5`}
            </span>
          </div>
        </div>
      </div>

      {/* 5 Game Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {gameTabs.map((tab) => {
          const active = activeGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveGame(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090B0F]'
                  : 'border-white/15 bg-[#11151E] text-[#D9CEB8] hover:border-[#D4AF37]/50'
              }`}
            >
              {tab.icon}
              <span>{tab.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Active Game Stage + Right Sidebar (Badges + Leaderboard) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          {/* Game 1: Identify Artifact */}
          {activeGame === 'identify' && (
            <div className="rounded-2xl border border-white/10 bg-[#11151E] overflow-hidden">
              {currentIdentify.image && (
                <div className="aspect-[16/8] w-full overflow-hidden border-b border-white/10">
                  <SafeImage
                    src={currentIdentify.image}
                    alt={currentIdentify.question[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono-num text-[#E5C158]">
                    {lang === 'ar'
                      ? `التحدي ${identifyIdx + 1} من ${IDENTIFY_ARTIFACT_CHALLENGES.length}`
                      : `Artifact ${identifyIdx + 1} of ${IDENTIFY_ARTIFACT_CHALLENGES.length}`}
                  </span>
                  <span className="text-base text-[#D4AF37]">{currentIdentify.glyphHint}</span>
                </div>
                <p className="text-xs text-[#BCAE93]">{currentIdentify.clue[lang]}</p>
                <h2 className="text-xl font-bold text-[#F5EFE2]">{currentIdentify.question[lang]}</h2>

                <div className="space-y-2.5">
                  {currentIdentify.options[lang].map((opt, idx) => {
                    const isSelected = identifyChoice === idx;
                    const isCorrect = idx === currentIdentify.correctIndex;
                    let cls = 'border-white/15 bg-black/25 text-[#D9CEB8] hover:border-[#D4AF37]/50';
                    if (identifyDone) {
                      if (isCorrect) cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                      else if (isSelected) cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={identifyDone}
                        onClick={() => handleIdentifySelect(idx)}
                        className={`w-full text-start rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {identifyDone && (
                  <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0A0D14] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#D9CEB8] leading-relaxed">
                      {currentIdentify.explanation[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIdentifyIdx((i) => (i + 1) % IDENTIFY_ARTIFACT_CHALLENGES.length);
                        setIdentifyChoice(null);
                        setIdentifyDone(false);
                      }}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] shrink-0 cursor-pointer"
                    >
                      {lang === 'ar' ? 'القطعة التالية' : 'Next Artifact'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Game 2: Chronological Order */}
          {activeGame === 'chronology' && (
            <div className="rounded-2xl border border-white/10 bg-[#11151E] p-6 space-y-5">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#F5EFE2]">
                  {lang === 'ar'
                    ? 'رتّب الأحداث التاريخية من الأقدم إلى الأحدث'
                    : 'Arrange Historical Events from Earliest to Latest'}
                </h2>
                <p className="text-xs text-[#BCAE93]">
                  {lang === 'ar'
                    ? 'استخدم أسهم التحريك لترتيب البطاقات زمنيًا ثم اضغط على «تحقق من الترتيب».'
                    : 'Use the up/down controls to sort the events chronologically, then verify.'}
                </p>
              </div>

              <div className="space-y-2.5">
                {chronoItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0A0D14] px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-num text-xs font-bold text-[#E5C158] w-6">
                        {idx + 1}.
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F5EFE2] truncate">
                          {item.title[lang]}
                        </div>
                        {chronoResult && (
                          <div className="text-xs font-mono-num text-[#8E826D]">
                            {item.yearLabel[lang]}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label={lang === 'ar' ? 'تحريك لأعلى' : 'Move up'}
                        disabled={idx === 0}
                        onClick={() => moveChronoItem(idx, -1)}
                        className="rounded-lg border border-white/15 p-1.5 text-[#D9CEB8] hover:border-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={lang === 'ar' ? 'تحريك لأسفل' : 'Move down'}
                        disabled={idx === chronoItems.length - 1}
                        onClick={() => moveChronoItem(idx, 1)}
                        className="rounded-lg border border-white/15 p-1.5 text-[#D9CEB8] hover:border-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleVerifyChronology}
                  className="rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] cursor-pointer"
                >
                  {lang === 'ar' ? 'تحقق من الترتيب' : 'Verify Chronology'}
                </button>

                {chronoResult && (
                  <div className="text-sm font-semibold text-[#E5C158] font-mono-num">
                    {chronoResult.isPerfect
                      ? lang === 'ar'
                        ? `ترتيب مثالي! ${chronoResult.correctPositions}/${chronoResult.total} · +${chronoResult.xpEarned} XP`
                        : `Perfect Order! ${chronoResult.correctPositions}/${chronoResult.total} · +${chronoResult.xpEarned} XP`
                      : lang === 'ar'
                        ? `${chronoResult.correctPositions} من ${chronoResult.total} في موضعها الصحيح`
                        : `${chronoResult.correctPositions} of ${chronoResult.total} in the right position`}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Game 3: Tomb Mystery */}
          {activeGame === 'tomb' && (
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#11151E] p-6 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-mono-num text-[#E5C158]">
                    {lang === 'ar'
                      ? `المرحلة ${tombStageIdx + 1} / ${TOMB_MYSTERY_STAGES.length}`
                      : `Stage ${tombStageIdx + 1} / ${TOMB_MYSTERY_STAGES.length}`}
                  </div>
                  <h2 className="text-xl font-bold text-[#F5EFE2]">{currentTomb.chamberTitle[lang]}</h2>
                </div>
                <div className="rounded-lg border border-[#D4AF37]/40 bg-[#0A0D14] px-3 py-1.5 text-sm text-[#E5C158]">
                  {currentTomb.glyphClue}
                </div>
              </div>

              <p className="text-sm text-[#D9CEB8] leading-relaxed">{currentTomb.narrative[lang]}</p>
              <h3 className="text-base font-bold text-[#F5EFE2]">{currentTomb.question[lang]}</h3>

              <div className="space-y-2.5">
                {currentTomb.options[lang].map((opt, idx) => {
                  const selected = tombChoice === idx;
                  const correct = idx === currentTomb.correctIndex;
                  let cls = 'border-white/15 bg-black/25 text-[#D9CEB8] hover:border-[#D4AF37]/50';
                  if (tombRevealed) {
                    if (correct) cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                    else if (selected) cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={tombRevealed}
                      onClick={() => handleTombAnswer(idx)}
                      className={`w-full text-start rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {tombRevealed && (
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0A0D14] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#D9CEB8] leading-relaxed">
                    {currentTomb.factReveal[lang]}
                  </p>
                  {tombStageIdx < TOMB_MYSTERY_STAGES.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setTombStageIdx((s) => s + 1);
                        setTombChoice(null);
                        setTombRevealed(false);
                      }}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] shrink-0 cursor-pointer"
                    >
                      {lang === 'ar' ? 'فتح البوابة التالية' : 'Enter Next Chamber'}
                    </button>
                  ) : (
                    <div className="text-xs font-bold text-emerald-400">
                      {tombCleared
                        ? lang === 'ar'
                          ? 'تم فك أسرار المقبرة بنجاح!'
                          : 'Tomb Mystery Solved!'
                        : lang === 'ar'
                          ? 'انتهت المحاولة'
                          : 'Stage Complete'}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Game 4: Pharaohs Challenge */}
          {activeGame === 'pharaohs' && (
            <div className="rounded-2xl border border-white/10 bg-[#11151E] p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="text-xl font-bold text-[#F5EFE2]">
                  {currentPharaohLevel.title[lang]}
                </h2>
                <div className="flex items-center gap-2">
                  {PHARAOHS_CHALLENGE_LEVELS.map((lvl, idx) => (
                    <button
                      key={lvl.level}
                      type="button"
                      onClick={() => {
                        setPharaohLevelIdx(idx);
                        setPharaohAnswers({});
                        setPharaohSubmitted(false);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        pharaohLevelIdx === idx
                          ? 'bg-[#D4AF37] text-[#090B0F]'
                          : 'bg-white/5 text-[#D9CEB8]'
                      }`}
                    >
                      {lang === 'ar' ? `المستوى ${lvl.level}` : `Level ${lvl.level}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                {currentPharaohLevel.questions.map((q, qIdx) => (
                  <div key={q.id} className="space-y-2.5">
                    <div className="text-sm font-semibold text-[#F5EFE2]">
                      {qIdx + 1}. {q.question[lang]}
                    </div>
                    <div className="space-y-2">
                      {q.options[lang].map((opt, oIdx) => {
                        const selected = pharaohAnswers[q.id] === oIdx;
                        const correct = oIdx === q.correctIndex;
                        let cls = 'border-white/15 bg-black/25 text-[#D9CEB8]';
                        if (pharaohSubmitted) {
                          if (correct) cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                          else if (selected) cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        } else if (selected) {
                          cls = 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5EFE2]';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={pharaohSubmitted}
                            onClick={() =>
                              setPharaohAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={`w-full text-start rounded-lg border px-4 py-2.5 text-sm cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {pharaohSubmitted && (
                      <p className="text-xs text-[#BCAE93] bg-black/30 rounded-lg p-3">
                        {q.explanation[lang]} — <span className="text-[#8E826D]">{q.source[lang]}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {!pharaohSubmitted ? (
                <button
                  type="button"
                  disabled={
                    Object.keys(pharaohAnswers).length < currentPharaohLevel.questions.length
                  }
                  onClick={handlePharaohSubmit}
                  className="rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#090B0F] disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'ar' ? 'تأكيد الإجابات' : 'Submit Answers'}
                </button>
              ) : (
                <div className="rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 p-4 flex items-center justify-between gap-4">
                  <div className="text-sm font-bold text-[#F5EFE2] font-mono-num">
                    {lang === 'ar'
                      ? `النتيجة: ${pharaohResult.score}/${pharaohResult.total} · +${pharaohResult.xpEarned} XP`
                      : `Score: ${pharaohResult.score}/${pharaohResult.total} · +${pharaohResult.xpEarned} XP`}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPharaohAnswers({});
                      setPharaohSubmitted(false);
                    }}
                    className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-[#F5EFE2] cursor-pointer"
                  >
                    {lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Game 5: Time Journey */}
          {activeGame === 'time-journey' && (
            <div className="rounded-2xl border border-white/10 bg-[#11151E] p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-[#F5EFE2]">
                  {lang === 'ar' ? 'رحلة الزمن: حدّد العصر الصحيح' : 'Time Journey: Match the Historical Era'}
                </h2>
                <span className="font-mono-num text-xs text-[#E5C158]">
                  {journeyIdx + 1} / {journeyTasks.length}
                </span>
              </div>

              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0A0D14] p-5 text-base text-[#F5EFE2]">
                {currentJourney.clue[lang]}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {currentJourney.options.map((eraId) => {
                  const era = ERAS.find((e) => e.id === eraId) ?? ERAS[0];
                  const selected = journeyChoice === eraId;
                  const correct = eraId === currentJourney.correctEraId;
                  let cls = 'border-white/15 bg-black/25 text-[#D9CEB8] hover:border-[#D4AF37]/50';
                  if (journeyChoice) {
                    if (correct) cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                    else if (selected) cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                  }
                  return (
                    <button
                      key={eraId}
                      type="button"
                      disabled={Boolean(journeyChoice)}
                      onClick={() => handleJourneySelect(eraId)}
                      className={`rounded-xl border p-4 text-start space-y-1 transition-colors cursor-pointer ${cls}`}
                    >
                      <div className="text-xs font-mono-num text-[#E5C158]">
                        {era.dateRange[lang]}
                      </div>
                      <div className="text-sm font-bold">{era.name[lang]}</div>
                    </button>
                  );
                })}
              </div>

              {journeyChoice && (
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs">
                    {journeyChoice === currentJourney.correctEraId ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300">
                          {lang === 'ar' ? 'إجابة دقيقة! +40 XP' : 'Accurate match! +40 XP'}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-400" />
                        <span className="text-rose-300">
                          {lang === 'ar'
                            ? 'راجع هذا العصر في الأكاديمية لتعميق المعرفة.'
                            : 'Review this era in the Academy for full details.'}
                        </span>
                      </>
                    )}
                  </div>

                  {journeyIdx < journeyTasks.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setJourneyIdx((i) => i + 1);
                        setJourneyChoice(null);
                      }}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] cursor-pointer"
                    >
                      {lang === 'ar' ? 'المحطة التالية' : 'Next Era Stop'}
                    </button>
                  ) : !journeyFinished ? (
                    <button
                      type="button"
                      onClick={async () => {
                        setJourneyFinished(true);
                        await awardProgress({
                          xpDelta: 30,
                          completedQuestId: 'time-journey',
                        });
                      }}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] cursor-pointer"
                    >
                      {lang === 'ar'
                        ? `إنهاء الرحلة (${journeyScore}/${journeyTasks.length})`
                        : `Complete Journey (${journeyScore}/${journeyTasks.length})`}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate('academy', { eraId: currentJourney.correctEraId })}
                      className="rounded-lg border border-[#D4AF37]/40 px-4 py-2 text-xs font-semibold text-[#E5C158] cursor-pointer"
                    >
                      {lang === 'ar' ? 'دراسة العصر بالأكاديمية' : 'Study in Academy'}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Badges, Certificates, Optional Cloud Leaderboard */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#11151E] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#E5C158]">
              <Shield className="w-4 h-4" />
              <span>{lang === 'ar' ? 'الشارات والإنجازات' : 'Earned Badges & Milestones'}</span>
            </div>
            <div className="space-y-2.5">
              {BADGES.map((badge) => {
                const unlocked = progress.badges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-3 ${
                      unlocked
                        ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10'
                        : 'border-white/5 bg-black/20 opacity-55'
                    }`}
                  >
                    <Award
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        unlocked ? 'text-[#E5C158]' : 'text-[#8E826D]'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#F5EFE2]">{badge.name[lang]}</div>
                      <div className="text-[11px] text-[#BCAE93]">{badge.description[lang]}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#11151E] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#E5C158]">
              <Trophy className="w-4 h-4" />
              <span>{lang === 'ar' ? 'لوحة الشرف السحابية' : 'Cloud Leaderboard'}</span>
            </div>

            {!user ? (
              <div className="space-y-3 text-xs text-[#BCAE93]">
                <p>
                  {lang === 'ar'
                    ? 'يتم حفظ تقدمك حاليًا محليًا. سجّل الدخول بحساب Google لمزامنة نقاطك وعرض لوحة الشرف.'
                    : 'Your progress is saved locally. Sign in with Google to sync XP to the cloud leaderboard.'}
                </p>
                <button
                  type="button"
                  onClick={loginWithGoogle}
                  className="w-full rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] cursor-pointer"
                >
                  {lang === 'ar' ? 'تسجيل الدخول للمزامنة' : 'Sign In to Sync'}
                </button>
              </div>
            ) : lbLoading ? (
              <div className="text-xs text-[#8E826D]">
                {lang === 'ar' ? 'جارٍ تحديث الترتيب...' : 'Loading leaderboard...'}
              </div>
            ) : leaderboard.length === 0 ? (
              <div className="text-xs text-[#8E826D]">
                {lang === 'ar'
                  ? 'لا توجد نتائج مسجلة بعد — ابدأ بحصد XP لتتصدر القائمة.'
                  : 'No entries yet — complete quests to appear on the board.'}
              </div>
            ) : (
              <div className="space-y-2">
                {leaderboard.map((row, idx) => (
                  <div
                    key={row.uid}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0A0D14] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-num font-bold text-[#E5C158]">#{idx + 1}</span>
                      <span className="text-[#F5EFE2] truncate">{row.displayName}</span>
                    </div>
                    <span className="font-mono-num text-[#60A5FA] shrink-0">{row.xp} XP</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
