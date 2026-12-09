import React, { useMemo, useState } from 'react';
import { Award, BookOpen, CheckCircle2, GraduationCap, Printer, XCircle } from 'lucide-react';
import { ERAS } from '../data/eras';
import { useApp } from '../context/AppContext';
import { gradeQuiz } from '../utils/questLogic';
import { SafeImage } from '../components/SafeImage';

export const AcademyPage: React.FC = () => {
  const {
    lang,
    selectedEraId,
    setSelectedEraId,
    progress,
    awardProgress,
    recordQuizAttempt,
    navigate,
  } = useApp();

  const currentEra = useMemo(
    () => ERAS.find((e) => e.id === selectedEraId) ?? ERAS[0],
    [selectedEraId],
  );

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const handleSelectEra = (id: string) => {
    setSelectedEraId(id);
    setAnswers({});
    setSubmitted(false);
  };

  const result = useMemo(
    () => gradeQuiz(currentEra.quiz, answers),
    [currentEra.quiz, answers],
  );

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (result.xpEarned > 0) {
      await awardProgress({
        xpDelta: result.xpEarned,
        completedEraId: result.passed ? currentEra.id : undefined,
        certificateId:
          result.passed && !progress.certificates.includes(currentEra.id)
            ? currentEra.id
            : undefined,
      });
    }
    await recordQuizAttempt(currentEra.id, result.score, result.total, result.xpEarned);
  };

  const studentRank = useMemo(() => {
    const count = progress.completedEras.length;
    if (count >= 8) return { ar: 'باحث متقدم في المصريات', en: 'Senior Egyptology Scholar' };
    if (count >= 4) return { ar: 'طالب تاريخ متميز', en: 'Distinguished History Fellow' };
    if (count >= 1) return { ar: 'مستكشف العصور', en: 'Chronicle Explorer' };
    return { ar: 'مبتدئ في الأكاديمية', en: 'Academy Initiate' };
  }, [progress.completedEras.length]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-10">
      {/* Academy Header & Student Level Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#E5C158]">
            {lang === 'ar' ? 'موسوعة الحضارة المصرية الموثقة' : 'Documented Encyclopedia of Egyptian Civilization'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'أكاديمية الحضارة المصرية' : 'Egyptian Civilization Academy'}
          </h1>
          <p className="text-sm text-[#BCAE93]">
            {lang === 'ar'
              ? 'ادرس العصور التاريخية العشرة بمصادر أكاديمية معتمدة، واختبر معرفتك لتحصل على شهادة إتمام.'
              : 'Study all ten historical eras with academic sources, complete assessments, and earn completion certificates.'}
          </p>
        </div>

        <div className="rounded-xl border border-[#D4AF37]/30 bg-[#11151E] px-5 py-4 flex flex-wrap items-center gap-6 shrink-0">
          <div>
            <div className="text-xs text-[#8E826D]">{lang === 'ar' ? 'مستوى الطالب' : 'Scholar Rank'}</div>
            <div className="text-sm font-bold text-[#E5C158]">{studentRank[lang]}</div>
          </div>
          <div className="h-8 w-px bg-white/10 hidden sm:block" />
          <div>
            <div className="text-xs text-[#8E826D]">{lang === 'ar' ? 'العصور المكتملة' : 'Completed Eras'}</div>
            <div className="font-mono-num text-base font-bold text-[#F5EFE2]">
              {progress.completedEras.length} / {ERAS.length}
            </div>
          </div>
          <div className="h-8 w-px bg-white/10 hidden sm:block" />
          <div>
            <div className="text-xs text-[#8E826D]">XP</div>
            <div className="font-mono-num text-base font-bold text-[#60A5FA]">{progress.xp}</div>
          </div>
        </div>
      </div>

      {/* Main Layout: 10 Eras Index + Active Era Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-2">
          <h2 className="text-xs font-semibold text-[#8E826D] px-1 mb-2">
            {lang === 'ar' ? 'العصور العشرة' : 'All 10 Historical Eras'}
          </h2>
          <div className="space-y-1.5">
            {ERAS.map((era) => {
              const active = era.id === currentEra.id;
              const completed = progress.completedEras.includes(era.id);
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => handleSelectEra(era.id)}
                  className={`w-full text-start rounded-xl border px-4 py-3 transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5EFE2]'
                      : 'border-white/10 bg-[#11151E] text-[#D9CEB8] hover:border-white/25'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono-num text-[#8E826D]">
                      {String(era.order).padStart(2, '0')} · {era.dateRange[lang]}
                    </div>
                    <div className="text-sm font-semibold truncate">{era.name[lang]}</div>
                  </div>
                  {completed && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-400 shrink-0"
                      aria-label={lang === 'ar' ? 'مكتمل' : 'Completed'}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        <article className="lg:col-span-8 space-y-8">
          {/* Era Overview Card */}
          <div className="rounded-2xl border border-white/10 bg-[#11151E] overflow-hidden">
            {currentEra.image && (
              <div className="aspect-[16/7] w-full overflow-hidden border-b border-white/10">
                <SafeImage
                  src={currentEra.image}
                  alt={currentEra.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b border-white/10 pb-5">
                <div className="text-xs font-mono-num text-[#E5C158]">
                  {currentEra.dateRange[lang]} · {currentEra.dynasties[lang]}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2]">
                  {currentEra.name[lang]}
                </h2>
                <p className="text-sm sm:text-base text-[#D9CEB8] leading-relaxed max-w-prose">
                  {currentEra.overview[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#E5C158]">
                    {lang === 'ar' ? 'أهم الأحداث التاريخية' : 'Key Historical Events'}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#D9CEB8] list-disc ps-5">
                    {currentEra.keyEvents.map((ev, i) => (
                      <li key={i}>{ev[lang]}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#E5C158]">
                    {lang === 'ar' ? 'أشهر الحكام والشخصيات' : 'Notable Rulers & Figures'}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#D9CEB8] list-disc ps-5">
                    {currentEra.famousRulers.map((r, i) => (
                      <li key={i}>{r[lang]}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#E5C158]">
                    {lang === 'ar' ? 'أهم الإنجازات الحضارية' : 'Core Civilizational Achievements'}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#D9CEB8] list-disc ps-5">
                    {currentEra.achievements.map((a, i) => (
                      <li key={i}>{a[lang]}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#E5C158]">
                    {lang === 'ar' ? 'أبرز الآثار الشاهدة' : 'Key Surviving Monuments'}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#D9CEB8] list-disc ps-5">
                    {currentEra.monuments.map((m, i) => (
                      <li key={i}>{m[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sources */}
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8E826D]">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'المصادر والمراجع المعتمدة' : 'Authoritative References'}</span>
                </div>
                <ul className="text-xs text-[#BCAE93] space-y-1">
                  {currentEra.sources.map((src, i) => (
                    <li key={i}>• {src}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('timeline', { eraId: currentEra.id })}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
                >
                  {lang === 'ar' ? 'عرض في الخط الزمني' : 'View on Timeline'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('kings')}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
                >
                  {lang === 'ar' ? 'موسوعة الملوك والشخصيات' : 'Kings & Figures'}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Era Quiz */}
          <form
            onSubmit={handleSubmitQuiz}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#11151E] p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[#E5C158]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#F5EFE2]">
                  {lang === 'ar' ? `اختبار ${currentEra.name.ar}` : `${currentEra.name.en} Assessment`}
                </h3>
              </div>
              {progress.completedEras.includes(currentEra.id) && (
                <button
                  type="button"
                  onClick={() => setShowCertificate(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1.5 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/25 cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'عرض الشهادة' : 'View Certificate'}</span>
                </button>
              )}
            </div>

            <div className="space-y-6">
              {currentEra.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                return (
                  <fieldset key={q.id} className="space-y-3">
                    <legend className="text-sm sm:text-base font-semibold text-[#F5EFE2]">
                      {qIdx + 1}. {q.question[lang]}
                    </legend>
                    <div className="space-y-2">
                      {q.options[lang].map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let styleClass = 'border-white/15 bg-white/[0.02] text-[#D9CEB8] hover:border-[#D4AF37]/50';
                        if (submitted) {
                          if (isCorrect) {
                            styleClass = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-200';
                          } else if (isSelected && !isCorrect) {
                            styleClass = 'border-rose-500/60 bg-rose-500/10 text-rose-200';
                          }
                        } else if (isSelected) {
                          styleClass = 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5EFE2]';
                        }

                        return (
                          <label
                            key={oIdx}
                            className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm cursor-pointer transition-colors ${styleClass}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={isSelected}
                              disabled={submitted}
                              onChange={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className="accent-[#D4AF37]"
                            />
                            <span className="flex-1">{opt}</span>
                            {submitted && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                            {submitted && isSelected && !isCorrect && (
                              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            )}
                          </label>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="rounded-lg border border-white/10 bg-black/30 p-3 text-xs text-[#D9CEB8] space-y-1">
                        <div>
                          <strong className="text-[#E5C158]">
                            {lang === 'ar' ? 'التفسير التاريخي: ' : 'Historical Explanation: '}
                          </strong>
                          {q.explanation[lang]}
                        </div>
                        <div className="text-[#8E826D]">
                          {lang === 'ar' ? 'المصدر: ' : 'Source: '}
                          {q.source[lang]}
                        </div>
                      </div>
                    )}
                  </fieldset>
                );
              })}
            </div>

            {!submitted ? (
              <button
                type="submit"
                disabled={Object.keys(answers).length < currentEra.quiz.length}
                className="rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'اعتماد الإجابات وحساب النتيجة' : 'Submit & Grade Quiz'}
              </button>
            ) : (
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-base font-bold text-[#F5EFE2] font-mono-num">
                    {lang === 'ar'
                      ? `النتيجة: ${result.score} من ${result.total} (${result.percentage}%) · +${result.xpEarned} XP`
                      : `Score: ${result.score} / ${result.total} (${result.percentage}%) · +${result.xpEarned} XP`}
                  </div>
                  <div className="text-xs text-[#D9CEB8]">
                    {result.passed
                      ? lang === 'ar'
                        ? 'أحسنت! تم توثيق إتمامك لهذا العصر وفتح شهادة الإتمام.'
                        : 'Well done! You completed this era and unlocked its certificate.'
                      : lang === 'ar'
                        ? 'راجع التفسيرات أعلاه وأعد المحاولة لاجتياز 60%.'
                        : 'Review the explanations above and retry to reach 60%.'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {result.passed && (
                    <button
                      type="button"
                      onClick={() => setShowCertificate(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] cursor-pointer"
                    >
                      <Award className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'الشهادة التعليمية' : 'Certificate'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setSubmitted(false);
                    }}
                    className="rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-[#F5EFE2] hover:border-[#D4AF37] cursor-pointer"
                  >
                    {lang === 'ar' ? 'إعادة الاختبار' : 'Retry'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </article>
      </div>

      {/* In-Platform Completion Certificate Modal */}
      {showCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-xl w-full rounded-2xl border-2 border-[#D4AF37] bg-[#0F131C] p-8 text-center space-y-5 shadow-2xl">
            <div className="text-xs font-mono-num tracking-widest text-[#E5C158]">
              EGYPT 360 · CIVILIZATION ACADEMY
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F5EFE2]">
              {lang === 'ar' ? 'شهادة إتمام دراسة عصر تاريخي' : 'Certificate of Historical Mastery'}
            </h2>
            <p className="text-sm text-[#BCAE93]">
              {lang === 'ar' ? 'تُمنح هذه الشهادة الرقمية إلى:' : 'This digital certificate is awarded to:'}
            </p>
            <div className="text-2xl font-bold text-[#E5C158] border-y border-[#D4AF37]/30 py-3">
              {progress.displayName}
            </div>
            <p className="text-sm text-[#D9CEB8] leading-relaxed">
              {lang === 'ar'
                ? `لاجتياز دراسة واختبار "${currentEra.name.ar}" (${currentEra.dateRange.ar}) بنجاح وفق المصادر التاريخية الموثقة.`
                : `For successfully completing the verified study and assessment of "${currentEra.name.en}" (${currentEra.dateRange.en}).`}
            </p>
            <div className="text-xs text-[#8E826D] font-mono-num">
              {lang === 'ar' ? `المستوى ${progress.level} · ${progress.xp} XP` : `Level ${progress.level} · ${progress.xp} XP`}
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCertificate(false)}
                className="rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-[#F5EFE2] cursor-pointer"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
