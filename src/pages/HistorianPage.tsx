import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  Copy,
  Database,
  Download,
  ImagePlus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Upload,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { saveHistorianChatToCloud } from '../firebase/service';
import { postSafeJson, streamHistorianChat } from '../utils/apiClient';
import { HISTORIAN_KNOWLEDGE_BASE, type KnowledgeRecord } from '../data/historianKnowledge';
import { SafeImage } from '../components/SafeImage';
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

const CHAT_STORAGE_KEY = 'egypt360_historian_history_v2';

const SUGGESTED_PROMPTS = {
  ar: [
    'من هو الملك خوفو وكيف بُني الهرم الأكبر؟',
    'ما الفرق بين الدولة القديمة والدولة الحديثة في مصر الفراعنة؟',
    'من هي الملكة حتشبسوت وما أبرز إنجازاتها التجارية؟',
    'كيف كان يتم التحنيط وطقوس العبور في مصر القديمة؟',
    'ما قصة حجر رشيد وكيف ساعد شامبليون في فك رموز الهيروغليفية؟',
  ],
  en: [
    'Who was King Khufu and how was the Great Pyramid constructed?',
    'What are the key differences between the Old Kingdom and the New Kingdom?',
    'Who was Queen Hatshepsut and what was her greatest trade expedition?',
    'How was mummification performed in ancient Egypt?',
    'What is the story of the Rosetta Stone and Champollion’s decipherment?',
  ],
};

function loadSavedHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-25) : [];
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

  // Active tab: 'chat' | 'offline-kb' | 'quiz'
  const [activeTab, setActiveTab] = useState<'chat' | 'offline-kb' | 'quiz'>('chat');

  // Offline KB search
  const [kbSearch, setKbSearch] = useState('');
  const [selectedKbRecord, setSelectedKbRecord] = useState<KnowledgeRecord | null>(null);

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
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-25)));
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
          ? 'انقطع الاتصال بالإنترنت. يرجى مراجعة المحتوى المخزن أدناه أو استعادة الشبكة.'
          : 'You are offline. Please check offline KB below or reconnect.',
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

  const filteredKbRecords = HISTORIAN_KNOWLEDGE_BASE.filter((rec) => {
    const q = kbSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      rec.title.ar.toLowerCase().includes(q) ||
      rec.title.en.toLowerCase().includes(q) ||
      rec.content.ar.toLowerCase().includes(q) ||
      rec.content.en.toLowerCase().includes(q) ||
      rec.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
            <Sparkles className="w-4 h-4" />
            <span>{lang === 'ar' ? 'المؤرخ الذكي المتخصص · KEMET 360' : 'AI Historian · Verified Research Studio'}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5EFE2]">
            {lang === 'ar' ? 'المؤرخ الذكي — AI HISTORIAN' : 'AI Historian & Knowledge Core'}
          </h1>
          <p className="text-sm text-[#BCAE93]">
            {lang === 'ar'
              ? 'محرك ذكاء اصطناعي متطور مدعوم بقاعدة معرفة تاريخية شاملة، ومراجع علمية معتمدة، وقدرة تامة على العمل دون إنترنت.'
              : 'Advanced AI research engine powered by a comprehensive historical knowledge base, verified scholarly citations, and robust offline capabilities.'}
          </p>
        </div>

        {/* Top Controls / Tabs */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={lang === 'ar' ? 'أقسام المؤرخ' : 'Historian sections'}
            className="inline-flex rounded-xl border border-white/15 bg-[#11151E] p-1"
          >
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
              }`}
            >
              {lang === 'ar' ? 'المحادثة الذكية' : 'AI Chat'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('offline-kb')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'offline-kb'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
              }`}
            >
              {lang === 'ar' ? 'المحتوى المخزن (Offline KB)' : 'Offline Knowledge'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
              }`}
            >
              {lang === 'ar' ? 'الاختبارات الذكية' : 'AI Quiz'}
            </button>
          </div>

          {/* Mode Switcher for Chat */}
          {activeTab === 'chat' && (
            <div
              role="group"
              aria-label={lang === 'ar' ? 'نمط الشرح' : 'Explanation depth'}
              className="inline-flex rounded-xl border border-white/15 bg-[#11151E] p-1"
            >
              <button
                type="button"
                onClick={() => setMode('simple')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'simple'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
                }`}
              >
                {lang === 'ar' ? 'مبسط' : 'Simple'}
              </button>
              <button
                type="button"
                onClick={() => setMode('academic')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'academic'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#D9CEB8] hover:text-[#F5EFE2]'
                }`}
              >
                {lang === 'ar' ? 'أكاديمي' : 'Academic'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Connectivity Banner */}
      <div
        className={`rounded-xl border px-4 py-3 flex items-center justify-between text-xs ${
          isOnline
            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
            : 'border-amber-500/40 bg-[#1B140A] text-amber-200'
        }`}
      >
        <div className="flex items-center gap-2">
          {isOnline ? <Wifi className="w-4 h-4 text-emerald-400" /> : <WifiOff className="w-4 h-4 text-amber-400" />}
          <span>
            {isOnline
              ? lang === 'ar'
                ? 'متصل بالإنترنت: محرك Gemini وموسوعة المصادر تعمل بكامل كفاءتها.'
                : 'Online: Gemini AI engine and verified citation database are fully active.'
              : lang === 'ar'
                ? 'وضع عدم الاتصال (Offline): يمكنك استعراض المحادثات السابقة وموسوعة المعرفة التاريخية المخزنة.'
                : 'Offline Mode: Reviewing previous chats and cached historical knowledge base.'}
          </span>
        </div>
        <span className="font-mono text-[11px] opacity-80">
          {isOnline ? 'ONLINE_READY' : 'OFFLINE_CACHE_ACTIVE'}
        </span>
      </div>

      {/* TAB 1: AI CHAT */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            {/* Prompt Suggestions */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#8E826D]">
                {lang === 'ar' ? 'أسئلة مقترحة للبحث التاريخي الفوري' : 'Suggested Historical Research Prompts'}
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
              className="rounded-2xl border border-white/10 bg-[#11151E] p-4 sm:p-6 space-y-4 min-h-[380px] max-h-[580px] overflow-y-auto"
            >
              {messages.length === 0 && !streamingMsg ? (
                <div className="py-14 text-center space-y-3">
                  <Sparkles className="w-9 h-9 text-[#D4AF37] mx-auto" />
                  <p className="text-sm text-[#BCAE93] max-w-md mx-auto">
                    {lang === 'ar'
                      ? 'اطرح سؤالك عن أي عصر فرعوني أو ملك أو معبد أو أثر، أو ارفع صورة أثرية لتحليلها.'
                      : 'Ask about any pharaonic era, ruler, monument, or artifact—or upload an image for analysis.'}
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
                            alt="Artifact"
                            className="max-h-48 rounded-lg border border-white/10 object-contain"
                          />
                        )}
                        <div className="whitespace-pre-wrap">{msg.text}</div>
                        {!isUser && (
                          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3 text-[11px] text-[#8E826D]">
                            <span>
                              {msg.mode === 'academic'
                                ? lang === 'ar'
                                  ? 'شرح أكاديمي'
                                  : 'Academic Mode'
                                : lang === 'ar'
                                  ? 'شرح مبسط'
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
                                  <span>{lang === 'ar' ? 'نسخ الإجابة' : 'Copy'}</span>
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
                          ? 'المؤرخ يستحضر المصادر ويكتب الإجابة...'
                          : 'AI Historian is consulting verified sources...'}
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
                      {lang === 'ar' ? 'صورة مرفقة للتحليل البصري' : 'Attached Artifact Image'}
                    </div>
                    <p>
                      {lang === 'ar'
                        ? 'سيقوم المؤرخ بفحص العناصر المرئية وتقديم قراءة علمية دقيقة.'
                        : 'The historian will analyze visible details and provide scholarly insights.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearAttachedImage}
                    aria-label={lang === 'ar' ? 'إزالة الصورة' : 'Remove'}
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
                    ? 'اطرح سؤالك التاريخي... (Enter للإرسال)'
                    : 'Ask your historical question... (Press Enter to send)'
                }
                className="w-full rounded-xl border border-white/15 bg-[#0A0D14] px-4 py-3 text-sm text-[#F5EFE2] placeholder:text-[#7A705E] focus:border-[#D4AF37] focus:outline-none disabled:opacity-50"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer">
                    <ImagePlus className="w-4 h-4 text-[#E5C158]" />
                    <span>{lang === 'ar' ? 'رفع صورة' : 'Upload Image'}</span>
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

          {/* Right Column: Knowledge Charter */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#2563EB]/30 bg-[#11151E] p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#60A5FA]">
                <BookOpenCheck className="w-4 h-4" />
                <span>{lang === 'ar' ? 'معايير البحث العلمي' : 'Scholarly Integrity Standards'}</span>
              </div>
              <ul className="space-y-2 text-xs text-[#D9CEB8] leading-relaxed list-disc ps-4">
                <li>
                  {lang === 'ar'
                    ? 'استرجاع معتمد من قاعدة المعرفة التاريخية (RAG) لضمان الدقة.'
                    : 'Grounded retrieval from verified historical RAG database.'}
                </li>
                <li>
                  {lang === 'ar'
                    ? 'فصل صارم بين الحقائق الأثرية الموثقة والنظريات العلمية.'
                    : 'Strict separation of confirmed archaeological facts from hypotheses.'}
                </li>
                <li>
                  {lang === 'ar'
                    ? 'إشراف مباشر من أحدث نماذج Gemini المتوافقة مع أمن الخادم.'
                    : 'Direct server-side AI execution with secure secret boundaries.'}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: OFFLINE KNOWLEDGE BASE */}
      {activeTab === 'offline-kb' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#F5EFE2]">
                {lang === 'ar' ? 'موسوعة المعرفة التاريخية (تعمل دون إنترنت)' : 'Offline Historical Knowledge Base'}
              </h2>
              <p className="text-xs text-[#BCAE93]">
                {lang === 'ar'
                  ? 'يمكنك تصفح وقراءة المقالات والسجلات الموثقة أدناه في أي وقت حتى عند انقطاع الشبكة.'
                  : 'Browse verified historical articles and records cached locally for offline availability.'}
              </p>
            </div>
            <div className="w-full sm:w-72">
              <input
                type="text"
                value={kbSearch}
                onChange={(e) => setKbSearch(e.target.value)}
                placeholder={lang === 'ar' ? 'بحث في الموسوعة...' : 'Search KB...'}
                className="w-full rounded-xl border border-white/15 bg-[#11151E] px-4 py-2.5 text-xs text-[#F5EFE2] placeholder:text-[#7A705E] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredKbRecords.map((rec) => (
              <div
                key={rec.id}
                onClick={() => setSelectedKbRecord(rec)}
                className="rounded-2xl border border-white/10 bg-[#11151E] p-5 space-y-3 hover:border-[#D4AF37]/50 transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#D4AF37]">
                    <span className="uppercase tracking-wider font-mono">{rec.category}</span>
                    <span className="text-[#8E826D]">{rec.lastUpdated}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F5EFE2]">{rec.title[lang]}</h3>
                  <p className="text-xs text-[#BCAE93] line-clamp-3">{rec.content[lang]}</p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#8E826D]">
                  <span className="truncate max-w-[200px]">{rec.sourceName[lang]}</span>
                  <span className="text-[#60A5FA] hover:underline">
                    {lang === 'ar' ? 'قراءة التفاصيل' : 'Read Article'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {selectedKbRecord && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
              <div className="w-full max-w-2xl rounded-2xl border border-[#D4AF37]/30 bg-[#11151E] p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">
                      {selectedKbRecord.category}
                    </span>
                    <h2 className="text-xl font-bold text-[#F5EFE2]">{selectedKbRecord.title[lang]}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedKbRecord(null)}
                    aria-label="Close"
                    className="text-[#BCAE93] hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="text-sm text-[#E8DFCE] leading-relaxed whitespace-pre-wrap">
                  {selectedKbRecord.content[lang]}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#BCAE93]">
                  <div>
                    <span className="font-semibold text-[#D4AF37]">
                      {lang === 'ar' ? 'المصدر المعتمد: ' : 'Verified Source: '}
                    </span>
                    {selectedKbRecord.sourceName[lang]}
                  </div>
                  <a
                    href={selectedKbRecord.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#60A5FA] hover:underline"
                  >
                    {lang === 'ar' ? 'زيارة المرجع الرسمي' : 'Visit Official Authority'}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: QUIZ GENERATOR */}
      {activeTab === 'quiz' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#11151E] p-6 sm:p-8 space-y-6">
            <div className="space-y-2 text-center">
              <h2 className="text-xl font-bold text-[#F5EFE2]">
                {lang === 'ar' ? 'مولّد الاختبارات التاريخية الذكية' : 'AI Historical Quiz Generator'}
              </h2>
              <p className="text-xs text-[#BCAE93]">
                {lang === 'ar'
                  ? 'أدخل أي موضوع عن الحضارة المصرية (مثل: الأهرامات، تحتمس الثالث، التحنيط) ليُعد المؤرخ اختبارًا فوريًا.'
                  : 'Enter any Egyptian history topic to generate an instant interactive verification quiz.'}
              </p>
            </div>

            <form onSubmit={handleGenerateQuiz} className="space-y-3">
              <input
                type="text"
                value={quizTopic}
                onChange={(e) => setQuizTopic(e.target.value)}
                disabled={!isOnline || quizLoading}
                placeholder={
                  lang === 'ar'
                    ? 'مثال: رمسيس الثاني، معبد الكرنك، حتشبسوت...'
                    : 'e.g., Ramesses II, Karnak Temple, Hatshepsut...'
                }
                className="w-full rounded-xl border border-white/15 bg-[#0A0D14] px-4 py-3 text-xs text-[#F5EFE2] placeholder:text-[#7A705E] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!isOnline || quizLoading || !quizTopic.trim()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#090B0F] hover:bg-[#E5C158] disabled:opacity-40 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {quizLoading
                    ? lang === 'ar'
                      ? 'جارٍ إعداد الاختبار بواسطة Gemini...'
                      : 'Generating Quiz via Gemini...'
                    : lang === 'ar'
                      ? 'إنشاء الاختبار'
                      : 'Generate Quiz'}
                </span>
              </button>
            </form>

            {quizError && <div className="text-xs text-rose-300 text-center">{quizError}</div>}

            {generatedQuiz && (
              <div className="space-y-6 border-t border-white/10 pt-6">
                <h3 className="text-base font-bold text-[#E5C158] text-center">{generatedQuiz.title}</h3>
                {generatedQuiz.questions.map((q, qIdx) => (
                  <div key={qIdx} className="space-y-3 rounded-xl border border-white/10 bg-[#0A0D14] p-4">
                    <p className="text-xs font-semibold text-[#F5EFE2]">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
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
                            className={`w-full text-start rounded-lg border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-[11px] text-[#BCAE93] bg-black/30 rounded-lg p-2.5">
                        {q.explanation} <span className="text-[#D4AF37]">({q.source})</span>
                      </p>
                    )}
                  </div>
                ))}

                {!quizSubmitted && (
                  <button
                    type="button"
                    onClick={handleSubmitGeneratedQuiz}
                    disabled={Object.keys(quizAnswers).length < generatedQuiz.questions.length}
                    className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40 cursor-pointer transition-colors"
                  >
                    {lang === 'ar' ? 'تصحيح الاختبار وكسب النقاط' : 'Submit and Grade Quiz'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
