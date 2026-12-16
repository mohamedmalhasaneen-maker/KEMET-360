import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  Copy,
  ImagePlus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Upload,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { saveHistorianChatToCloud } from '../firebase/service';
import { postSafeJson, streamHistorianChat } from '../utils/apiClient';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_BYTES,
  type HistorianChatInput,
  type HistorianMode,
} from '../utils/historianValidation';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  imagePreview?: string;
  mode?: HistorianMode;
  createdAt: string;
}

interface GeneratedQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

interface GeneratedQuiz {
  title: string;
  questions: GeneratedQuizQuestion[];
}

const CHAT_STORAGE_KEY = 'egypt360_historian_history_v1';

const SUGGESTED_PROMPTS = {
  ar: [
    'ما الفرق بين الهرم المدرج بسقارة والهرم الأكبر بالجيزة مع ذكر الحقائق والنظريات؟',
    'اشرح أهمية حجر رشيد وكيف ساعد في قراءة الهيروغليفية.',
    'كيف أدارت الملكة حتشبسوت الاقتصاد والتجارة الخارجية في الدولة الحديثة؟',
    'ما دور قلعة صلاح الدين الأيوبي والجامع الأزهر في تاريخ القاهرة؟',
  ],
  en: [
    'Compare Djoser’s Step Pyramid at Saqqara with the Great Pyramid of Giza, separating confirmed facts from construction theories.',
    'Explain how the Rosetta Stone enabled Champollion to decipher hieroglyphs.',
    'How did Queen Hatshepsut organize trade and monument building in the 18th Dynasty?',
    'Describe the historical role of Saladin’s Cairo Citadel and Al-Azhar.',
  ],
};

function loadSavedHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-20) : [];
  } catch {
    return [];
  }
}

export const HistorianPage: React.FC = () => {
  const { lang, user, awardProgress } = useApp();
  const isOnline = useOnlineStatus();

  const [mode, setMode] = useState<HistorianMode>('simple');
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSavedHistory());
  const [loading, setLoading] = useState(false);
  const [streamingMsg, setStreamingMsg] = useState<{ text: string; mode: HistorianMode } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [canRetry, setCanRetry] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const inFlightRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const lastPayloadRef = useRef<{ payload: HistorianChatInput; displayText: string } | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  // Image attachment state
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imagePayload, setImagePayload] = useState<{ mimeType: string; data: string } | null>(null);

  // Custom AI quiz generator state
  const [quizTopic, setQuizTopic] = useState('');
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [generatedQuiz, setGeneratedQuiz] = useState<GeneratedQuiz | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // ignore quota errors
    }
  }, [messages]);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length, streamingMsg?.text, loading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);

    if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number])) {
      setErrorMsg(
        lang === 'ar'
          ? 'صيغة الصورة غير مدعومة. المسموح: JPEG أو PNG أو WebP.'
          : 'Unsupported format. Please upload JPEG, PNG, or WebP.',
      );
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setErrorMsg(
        lang === 'ar'
          ? 'حجم الصورة يتجاوز الحد المسموح (4 ميجابايت).'
          : 'Image size exceeds the 4 MB limit.',
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) return;
      const base64 = result.slice(commaIdx + 1);
      setImagePreview(result);
      setImagePayload({ mimeType: file.type, data: base64 });
    };
    reader.readAsDataURL(file);
  };

  const clearAttachedImage = () => {
    setImagePreview(null);
    setImagePayload(null);
  };

  const executeHistorianRequest = async (
    payload: HistorianChatInput,
    userDisplayText: string,
  ) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setErrorMsg(null);
    setCanRetry(false);
    setLoading(true);
    setStreamingMsg({ text: '', mode: payload.mode });

    const controller = new AbortController();
    abortRef.current = controller;
    lastPayloadRef.current = { payload, displayText: userDisplayText };

    try {
      const result = await streamHistorianChat(
        payload,
        {
          signal: controller.signal,
          onChunk: (_delta, accumulated) => {
            setStreamingMsg({ text: accumulated, mode: payload.mode });
          },
        },
        30_000,
      );

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: result.answer,
        mode: result.mode,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, modelMsg]);
      setStreamingMsg(null);
      lastPayloadRef.current = null;
      clearAttachedImage();

      if (user && user.emailVerified) {
        saveHistorianChatToCloud(user.uid, userDisplayText, result.answer, result.mode, result.lang).catch((err) =>
          console.error('Failed saving historian chat:', err),
        );
      }
    } catch (err) {
      console.error('[HistorianPage] Request failed:', err);
      setStreamingMsg(null);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'ar'
            ? 'تعذر إتمام الطلب حاليًا. يرجى المحاولة مرة أخرى.'
            : 'Unable to complete your request right now. Please try again.',
      );
      setCanRetry(true);
    } finally {
      inFlightRef.current = false;
      abortRef.current = null;
      setLoading(false);
    }
  };

  const handleSend = async (customPrompt?: string) => {
    if (inFlightRef.current || loading) return;

    const activePrompt = (customPrompt ?? prompt).trim();
    if (!activePrompt && !imagePayload) {
      setErrorMsg(
        lang === 'ar' ? 'يرجى كتابة سؤال تاريخي أو إرفاق صورة.' : 'Enter a question or attach an image.',
      );
      setCanRetry(false);
      return;
    }
    if (!isOnline) {
      setErrorMsg(
        lang === 'ar'
          ? 'انقطع الاتصال بالإنترنت. يرجى التحقق من الشبكة والمحاولة مرة أخرى.'
          : 'You are offline. Please check your internet connection and retry.',
      );
      setCanRetry(false);
      return;
    }

    const userDisplayText =
      activePrompt ||
      (lang === 'ar' ? 'تحليل صورة أثرية مرفقة' : 'Analyze attached artifact or monument image');

    const recentHistory = messages.slice(-4).map((m) => ({
      role: m.role,
      text: m.text.slice(0, 600),
    }));

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: userDisplayText,
      imagePreview: imagePreview ?? undefined,
      mode,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setPrompt('');

    const payload: HistorianChatInput = {
      prompt: activePrompt,
      mode,
      lang,
      stream: true,
      ...(recentHistory.length > 0 ? { history: recentHistory } : {}),
      ...(imagePayload ? { image: imagePayload } : {}),
    };

    await executeHistorianRequest(payload, userDisplayText);
  };

  const handleRetry = async () => {
    if (!lastPayloadRef.current || inFlightRef.current || loading) return;
    if (!isOnline) {
      setErrorMsg(
        lang === 'ar'
          ? 'لا يزال الاتصال بالإنترنت مقطوعًا. يرجى إعادة الاتصال ثم المحاولة.'
          : 'Still offline. Please reconnect to the internet and try again.',
      );
      return;
    }
    const { payload, displayText } = lastPayloadRef.current;
    await executeHistorianRequest(payload, displayText);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleGenerateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quizLoading) return;
    const topic = quizTopic.trim();
    if (!topic) return;
    if (!isOnline) {
      setQuizError(
        lang === 'ar'
          ? 'يتطلب إنشاء اختبار ذكي اتصالًا بالإنترنت.'
          : 'Generating an AI quiz requires internet connectivity.',
      );
      return;
    }

    setQuizError(null);
    setQuizLoading(true);
    setGeneratedQuiz(null);
    setQuizAnswers({});
    setQuizSubmitted(false);

    try {
      const data = await postSafeJson<GeneratedQuiz>(
        '/api/historian/quiz',
        { topic, lang },
        lang,
        28_000,
      );
      if (!Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error(
          lang === 'ar'
            ? 'تعذر إعداد أسئلة الاختبار حاليًا. يرجى المحاولة مرة أخرى.'
            : 'Unable to prepare quiz questions right now. Please try again.',
        );
      }
      setGeneratedQuiz(data);
    } catch (err) {
      setQuizError(
        err instanceof Error
          ? err.message
          : lang === 'ar'
            ? 'تعذر إنشاء الاختبار حاليًا.'
            : 'Error generating quiz',
      );
    } finally {
      setQuizLoading(false);
    }
  };

  const handleSubmitGeneratedQuiz = async () => {
    if (!generatedQuiz) return;
    setQuizSubmitted(true);
    let score = 0;
    generatedQuiz.questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) score += 1;
    });
    if (score > 0) {
      await awardProgress({ xpDelta: score * 20 });
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-10">
      {/* Header */}
      <div className="kemet-card-lapis rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-semibold text-[#60A5FA]">
            {lang === 'ar' ? 'KEMET 360 · باحث تاريخي مدعوم بـ Gemini API' : 'AI HISTORIAN · Server-Side Historical Research'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'المؤرخ الذكي — AI HISTORIAN' : 'AI Historian Research Studio'}
          </h1>
          <p className="text-sm text-[#D9CEB8]">
            {lang === 'ar'
              ? 'اسأل عن العصور والملوك والمعالم، أو ارفع صورة أثرية للتحليل المبدئي مع التمييز الصارم بين الحقائق الموثقة والنظريات العلمية.'
              : 'Explore dynasties, monuments, or upload an artifact image for cautious analysis distinguishing confirmed facts from scholarly theories.'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'ar' ? 'نمط الشرح' : 'Explanation depth'}
            className="inline-flex rounded-xl border border-white/15 bg-[#11151E] p-1"
          >
            <button
              type="button"
              onClick={() => setMode('simple')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'simple'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
              }`}
            >
              {lang === 'ar' ? 'شرح مبسط للطلاب' : 'Accessible Guide'}
            </button>
            <button
              type="button"
              onClick={() => setMode('academic')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'academic'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
              }`}
            >
              {lang === 'ar' ? 'شرح أكاديمي متخصص' : 'Academic Depth'}
            </button>
          </div>
        </div>
      </div>

      {/* Offline warning */}
      {!isOnline && (
        <div className="rounded-xl border border-amber-500/40 bg-[#1B140A] p-4 flex items-start gap-3 text-sm text-amber-200">
          <WifiOff className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            {lang === 'ar'
              ? 'أنت الآن في وضع عدم الاتصال: يمكنك مراجعة سجل محادثاتك السابقة المحفوظ محليًا، بينما تتطلب الاستفسارات الجديدة أو تحليل الصور اتصالًا بالإنترنت.'
              : 'You are offline: previously saved conversations remain readable below, while new queries and image analysis require internet connectivity.'}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Conversation Workspace */}
        <div className="lg:col-span-8 space-y-5">
          {/* Prompt Suggestions */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#8E826D]">
              {lang === 'ar' ? 'أسئلة مقترحة للبدء السريع' : 'Suggested Research Prompts'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SUGGESTED_PROMPTS[lang].map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={!isOnline || loading}
                  onClick={() => handleSend(item)}
                  className="text-start rounded-xl border border-white/10 bg-[#11151E] px-3.5 py-2.5 text-xs text-[#D9CEB8] hover:border-[#D4AF37]/50 hover:text-[#F5EFE2] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Thread */}
          <div
            ref={chatScrollRef}
            className="rounded-2xl border border-white/10 bg-[#11151E] p-4 sm:p-6 space-y-4 min-h-[340px] max-h-[540px] overflow-y-auto"
          >
            {messages.length === 0 && !streamingMsg ? (
              <div className="py-12 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto" />
                <p className="text-sm text-[#BCAE93] max-w-md mx-auto">
                  {lang === 'ar'
                    ? 'اطرح سؤالك حول أي عصر أو أثر مصري، أو ارفع صورة واضحة لتمثال أو نقش هيروغليفي لبدء التحليل التاريخي.'
                    : 'Ask about any era, monarch, or monument—or upload an image of an inscription or statue to begin an analysis.'}
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl border px-4 py-3 text-sm leading-relaxed space-y-2 ${
                        isUser
                          ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F5EFE2]'
                          : 'border-white/10 bg-[#0A0D14] text-[#E8DFCE]'
                      }`}
                    >
                      {msg.imagePreview && (
                        <img
                          src={msg.imagePreview}
                          alt={lang === 'ar' ? 'صورة مرفقة' : 'Uploaded artifact'}
                          className="max-h-48 rounded-lg border border-white/10 object-contain"
                        />
                      )}
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                      {!isUser && (
                        <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3 text-[11px] text-[#8E826D]">
                          <span>
                            {msg.mode === 'academic'
                              ? lang === 'ar'
                                ? 'نمط أكاديمي'
                                : 'Academic Mode'
                              : lang === 'ar'
                                ? 'نمط مبسط'
                                : 'Simple Mode'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.id, msg.text)}
                            className="inline-flex items-center gap-1 text-[#E5C158] hover:underline cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{lang === 'ar' ? 'نسخ الإجابة' : 'Copy Answer'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {loading && (
              <div className="flex flex-col items-start">
                <div className="max-w-[90%] rounded-2xl border border-[#D4AF37]/30 bg-[#0A0D14] px-4 py-3 text-sm leading-relaxed space-y-2 text-[#E8DFCE]">
                  {streamingMsg?.text ? (
                    <div className="whitespace-pre-wrap">{streamingMsg.text}</div>
                  ) : null}
                  <div className="flex items-center gap-2 text-xs text-[#60A5FA] animate-pulse">
                    <span>
                      {lang === 'ar'
                        ? 'المؤرخ يكتب الإجابة...'
                        : 'AI Historian is writing...'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200 flex flex-wrap items-center justify-between gap-3"
            >
              <span>{errorMsg}</span>
              {canRetry && (
                <button
                  type="button"
                  onClick={handleRetry}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500/30 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}</span>
                </button>
              )}
            </div>
          )}

          {/* Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#11151E] p-4 space-y-3"
          >
            {imagePreview && (
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/30 p-3">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-16 h-16 rounded-lg object-cover border border-white/10"
                />
                <div className="flex-1 text-xs text-[#BCAE93] space-y-1">
                  <div className="font-semibold text-[#E5C158]">
                    {lang === 'ar'
                      ? 'تحليل بصري مشروط بالدقة العلمية'
                      : 'Cautious Visual Analysis Ready'}
                  </div>
                  <p>
                    {lang === 'ar'
                      ? 'سيعرض المؤرخ العناصر المرئية ويوضح الاحتمالات دون الجزم إذا تعذر التأكيد القاطع من الصورة وحدها.'
                      : 'The AI Historian will describe visible details and clearly flag uncertain identifications.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearAttachedImage}
                  aria-label={lang === 'ar' ? 'إزالة الصورة' : 'Remove image'}
                  className="text-[#8E826D] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              disabled={!isOnline || loading}
              placeholder={
                lang === 'ar'
                  ? 'اكتب سؤالك عن التاريخ المصري أو الحضارة أو الآثار... (Enter للإرسال)'
                  : 'Ask a question about Egyptian civilization, dynasties, or artifacts... (Press Enter to send)'
              }
              className="w-full rounded-xl border border-white/15 bg-[#0A0D14] px-4 py-3 text-sm text-[#F5EFE2] placeholder:text-[#7A705E] focus:border-[#D4AF37] focus:outline-none disabled:opacity-50"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer">
                  <ImagePlus className="w-4 h-4 text-[#E5C158]" />
                  <span>{lang === 'ar' ? 'رفع صورة للتحليل' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageSelect}
                    disabled={!isOnline || loading}
                    className="sr-only"
                  />
                </label>

                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMessages([])}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#BCAE93] hover:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'مسح السجل' : 'Clear History'}</span>
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={!isOnline || loading || (!prompt.trim() && !imagePayload)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'ar' ? 'اسأل المؤرخ' : 'Ask Historian'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Integrity Charter + Custom AI Quiz Generator */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-[#2563EB]/30 bg-[#11151E] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#60A5FA]">
              <BookOpenCheck className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'ميثاق الأمانة العلمية' : 'Historical Accuracy Protocol'}
              </span>
            </div>
            <ul className="space-y-2 text-xs text-[#D9CEB8] leading-relaxed list-disc ps-4">
              <li>
                {lang === 'ar'
                  ? 'تمييز واضح بين الحقائق الأثرية الموثقة والنظريات العلمية قيد البحث.'
                  : 'Explicitly distinguishes established archaeological facts from open scholarly theories.'}
              </li>
              <li>
                {lang === 'ar'
                  ? 'عند تحليل الصور: يتم التنبيه إذا تعذر تحديد هوية الأثر بشكل قاطع.'
                  : 'Image analysis warns users whenever definitive identification requires in-person inspection.'}
              </li>
              <li>
                {lang === 'ar'
                  ? 'تذييل كل إجابة بمراجع علمية حقيقية (أكسفورد، اليونسكو، وزارة السياحة والآثار).'
                  : 'Cites real academic and institutional authorities.'}
              </li>
            </ul>
          </div>

          {/* Custom Quiz Generator */}
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#11151E] p-5 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#F5EFE2]">
                {lang === 'ar' ? 'مولّد الاختبارات المخصصة' : 'Custom AI Quiz Generator'}
              </h2>
              <p className="text-xs text-[#BCAE93]">
                {lang === 'ar'
                  ? 'أدخل موضوعًا تاريخيًا ليُعد المؤرخ اختبارًا تفاعليًا فوريًا.'
                  : 'Enter any Egyptian historical topic to generate an interactive 4-question quiz.'}
              </p>
            </div>

            <form onSubmit={handleGenerateQuiz} className="space-y-2.5">
              <input
                type="text"
                value={quizTopic}
                onChange={(e) => setQuizTopic(e.target.value)}
                disabled={!isOnline || quizLoading}
                placeholder={
                  lang === 'ar'
                    ? 'مثال: تحتمس الثالث، عمارة المعابد، الإسكندرية...'
                    : 'e.g., Thutmose III, Temple Architecture...'
                }
                className="w-full rounded-lg border border-white/15 bg-[#0A0D14] px-3 py-2 text-xs text-[#F5EFE2] placeholder:text-[#7A705E] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!isOnline || quizLoading || !quizTopic.trim()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 py-2 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/25 disabled:opacity-40 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 rotate-90" />
                <span>
                  {quizLoading
                    ? lang === 'ar'
                      ? 'جارٍ إعداد الاختبار...'
                      : 'Generating Quiz...'
                    : lang === 'ar'
                      ? 'إنشاء اختبار موثق'
                      : 'Generate Verified Quiz'}
                </span>
              </button>
            </form>

            {quizError && <div className="text-xs text-rose-300">{quizError}</div>}

            {generatedQuiz && (
              <div className="space-y-4 border-t border-white/10 pt-4">
                <h3 className="text-sm font-bold text-[#E5C158]">{generatedQuiz.title}</h3>
                {generatedQuiz.questions.map((q, qIdx) => (
                  <div key={qIdx} className="space-y-2">
                    <p className="text-xs font-semibold text-[#F5EFE2]">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, oIdx) => {
                        const selected = quizAnswers[qIdx] === oIdx;
                        const correct = oIdx === q.correctIndex;
                        let cls = 'border-white/10 bg-black/20 text-[#D9CEB8]';
                        if (quizSubmitted) {
                          if (correct) cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                          else if (selected) cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        } else if (selected) {
                          cls = 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5EFE2]';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                            }
                            className={`w-full text-start rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-[11px] text-[#BCAE93] bg-black/30 rounded p-2">
                        {q.explanation} ({q.source})
                      </p>
                    )}
                  </div>
                ))}

                {!quizSubmitted && (
                  <button
                    type="button"
                    onClick={handleSubmitGeneratedQuiz}
                    disabled={Object.keys(quizAnswers).length < generatedQuiz.questions.length}
                    className="w-full rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#090B0F] disabled:opacity-40 cursor-pointer"
                  >
                    {lang === 'ar' ? 'تصحيح الاختبار' : 'Grade Quiz'}
                  </button>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
