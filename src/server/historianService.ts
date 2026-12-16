import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type {
  AppLang,
  HistorianChatInput,
  HistorianMode,
} from '../utils/historianValidation.ts';
import { HISTORIAN_KNOWLEDGE_BASE } from '../data/historianKnowledge.ts';

const PRIMARY_FAST_MODEL = 'gemini-3.5-flash-lite';
const SECONDARY_FAST_MODEL = 'gemini-4-hydrogen';

const MODEL_COOLDOWN_MS = 120_000;
const modelCooldownUntil = new Map<string, number>();

export function getAiClient(): GoogleGenAI | null {
  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.API_KEY ||
    ''
  ).trim();

  if (
    !apiKey ||
    apiKey === 'MY_GEMINI_API_KEY' ||
    apiKey === 'your_api_key_here' ||
    apiKey === 'AI_STUDIO_API_KEY'
  ) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function detectResponseLanguage(prompt: string, fallbackLang: AppLang): AppLang {
  const hasArabic = /[\u0600-\u06FF]/.test(prompt);
  if (hasArabic) return 'ar';
  const hasLatinWords = /[A-Za-z]{3,}/.test(prompt);
  if (hasLatinWords) return 'en';
  return fallbackLang;
}

function retrieveRagContext(prompt: string, lang: AppLang): string {
  const q = prompt.toLowerCase();
  const matches = HISTORIAN_KNOWLEDGE_BASE.filter(
    (item) =>
      item.title.ar.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.content.ar.toLowerCase().includes(q) ||
      item.content.en.toLowerCase().includes(q) ||
      q.includes(item.category)
  );
  const selected = matches.length > 0 ? matches.slice(0, 3) : HISTORIAN_KNOWLEDGE_BASE.slice(0, 2);

  return selected
    .map(
      (rec) =>
        `[Verified Source Archive: ${rec.sourceName[lang]}]\n- ${rec.title[lang]}: ${rec.content[lang]}`
    .trim()
    )
    .join('\n\n');
}

export function buildSystemInstruction(prompt: string, mode: HistorianMode, lang: AppLang): string {
  const languageDirective =
    lang === 'ar'
      ? 'أجب باللغة العربية الفصحى الواضحة والمنظمة.'
      : 'Respond in clear, structured English.';

  const depthDirective =
    mode === 'academic'
      ? 'Use concise academic precision (dynasties, consensus date ranges, materials, scholarly authorities) in ~220-350 words.'
      : 'Be direct, engaging, and accessible (~130-240 words) without unnecessary filler.';

  const ragContext = retrieveRagContext(prompt, lang);

  return [
    'You are AI Historian (المؤرخ الذكي) for KEMET 360 / EGYPT 360, specializing in ancient Egyptian civilization, dynasties, monarchs, monuments, daily life, religion, and artifacts.',
    languageDirective,
    depthDirective,
    'Mandatory Scholarly Ground-Truth Context:',
    ragContext,
    'Rules:',
    '1. Never invent dates, rulers, inscriptions, museum IDs, or references. If reliable info is unavailable, state that clearly.',
    '2. Clearly separate verified historical facts from scholarly theories/hypotheses when discussing debated topics.',
    '3. For uploaded images: describe visible details first, label possible identifications cautiously, and note when in-person inspection is required.',
    '4. Cite real authorities when relevant (Egyptian Ministry of Tourism and Antiquities, UNESCO, Griffith Institute Oxford, Ian Shaw, Toby Wilkinson, Barry Kemp) in a brief Sources section.',
  ].join('\n\n');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableModelError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes('503') ||
    msg.includes('unavailable') ||
    msg.includes('high demand') ||
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('404') ||
    msg.includes('not_found') ||
    msg.includes('timeout') ||
    msg.includes('aborted')
  );
}

function getOrderedModels(preferHydrogenFirst = false): string[] {
  const base = preferHydrogenFirst
    ? [SECONDARY_FAST_MODEL, PRIMARY_FAST_MODEL]
    : [PRIMARY_FAST_MODEL, SECONDARY_FAST_MODEL];
  const now = Date.now();
  const ready = base.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  const cooled = base.filter((m) => (modelCooldownUntil.get(m) ?? 0) > now);
  return [...ready, ...cooled];
}

function markModelCooldown(model: string) {
  modelCooldownUntil.set(model, Date.now() + MODEL_COOLDOWN_MS);
}

function buildContents(input: HistorianChatInput) {
  const contents: Array<{
    role: 'user' | 'model';
    parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }>;
  }> = [];

  if (input.history && input.history.length > 0) {
    for (const msg of input.history) {
      contents.push({
        role: msg.role,
        parts: [{ text: msg.text }],
      });
    }
  }

  const currentParts: Array<{
    text?: string;
    inlineData?: { mimeType: string; data: string };
  }> = [];
  if (input.image) {
    currentParts.push({
      inlineData: {
        mimeType: input.image.mimeType,
        data: input.image.data,
      },
    });
  }
  currentParts.push({ text: input.prompt });
  contents.push({ role: 'user', parts: currentParts });
  return contents;
}

function getThinkingConfig(model: string, mode: HistorianMode) {
  if (model === SECONDARY_FAST_MODEL) {
    return {
      thinkingLevel: mode === 'academic' ? ThinkingLevel.LOW : ThinkingLevel.LOW,
    };
  }
  return {
    thinkingLevel: mode === 'academic' ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
  };
}

export function formatReadableAiError(err: unknown, lang: AppLang): { status: number; message: string } {
  const raw = (err instanceof Error ? err.message : String(err)).toLowerCase();

  if (raw.includes('api_key_invalid') || raw.includes('permission_denied') || raw.includes('403')) {
    return {
      status: 503,
      message:
        lang === 'ar'
          ? 'تعذر التحقق من صلاحية مفتاح API لخدمة المؤرخ الذكي على الخادم.'
          : 'Unable to authenticate the AI research service API key on the server.',
    };
  }
  if (raw.includes('resource_exhausted') || raw.includes('429')) {
    return {
      status: 429,
      message:
        lang === 'ar'
          ? 'تم تجاوز حد الطلبات المؤقت لخدمة المؤرخ الذكي. يرجى المحاولة بعد قليل.'
          : 'Temporary rate limit reached for AI Historian. Please try again shortly.',
    };
  }
  if (raw.includes('timeout') || raw.includes('aborted')) {
    return {
      status: 504,
      message:
        lang === 'ar'
          ? 'انتهت مهلة انتظار الرد من المؤرخ الذكي. يرجى المحاولة مرة أخرى.'
          : 'The AI Historian request timed out. Please try again.',
    };
  }
  if (raw.includes('503') || raw.includes('unavailable') || raw.includes('high demand')) {
    return {
      status: 503,
      message:
        lang === 'ar'
          ? 'خدمة المؤرخ الذكي تشهد ضغطًا مؤقتًا الآن. يرجى المحاولة مرة أخرى بعد لحظات.'
          : 'The AI Historian service is experiencing temporary high demand. Please retry in a moment.',
    };
  }
  return {
    status: 502,
    message:
      lang === 'ar'
        ? 'تعذر إتمام سؤالك التاريخي حاليًا. يرجى المحاولة مرة أخرى.'
        : 'Unable to complete your historical query right now. Please try again.',
  };
}

export async function runHistorianChat(
  ai: GoogleGenAI,
  input: HistorianChatInput,
  timeoutMs = 25_000,
): Promise<{ answer: string; mode: HistorianMode; lang: AppLang; model: string }> {
  const responseLang = detectResponseLanguage(input.prompt, input.lang);
  const systemInstruction = buildSystemInstruction(input.prompt, input.mode, responseLang);
  const contents = buildContents(input);
  const models = getOrderedModels(false);
  const attempts = [models[0], models[1], models[0]];
  const backoffMs = [0, 350, 800];

  let lastError: unknown = null;
  for (let i = 0; i < attempts.length; i++) {
    const model = attempts[i];
    if (backoffMs[i] > 0) await sleep(backoffMs[i]);
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: getThinkingConfig(model, input.mode),
          abortSignal: AbortSignal.timeout(timeoutMs),
        },
      });
      const answer = response.text?.trim();
      if (!answer) {
        throw new Error('Empty model response');
      }
      return { answer, mode: input.mode, lang: responseLang, model };
    } catch (err) {
      lastError = err;
      console.error(`[AI Historian] Attempt ${i + 1} (${model}) failed:`, err instanceof Error ? err.message : err);
      if (isRetryableModelError(err)) {
        markModelCooldown(model);
        continue;
      }
      throw err;
    }
  }
  throw lastError ?? new Error('All Gemini models failed');
}

export async function runHistorianChatStream(
  ai: GoogleGenAI,
  input: HistorianChatInput,
  onChunk: (text: string) => void,
  timeoutMs = 25_000,
): Promise<{ answer: string; mode: HistorianMode; lang: AppLang; model: string }> {
  const responseLang = detectResponseLanguage(input.prompt, input.lang);
  const systemInstruction = buildSystemInstruction(input.prompt, input.mode, responseLang);
  const contents = buildContents(input);
  const models = getOrderedModels(false);
  const attempts = [models[0], models[1], models[0]];
  const backoffMs = [0, 350, 800];

  let lastError: unknown = null;
  for (let i = 0; i < attempts.length; i++) {
    const model = attempts[i];
    if (backoffMs[i] > 0) await sleep(backoffMs[i]);
    let emittedAny = false;
    let fullText = '';
    try {
      const stream = await ai.models.generateContentStream({
        model,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: getThinkingConfig(model, input.mode),
          abortSignal: AbortSignal.timeout(timeoutMs),
        },
      });

      for await (const chunk of stream) {
        const delta = chunk.text ?? '';
        if (delta) {
          emittedAny = true;
          fullText += delta;
          onChunk(delta);
        }
      }

      const trimmed = fullText.trim();
      if (!trimmed) {
        throw new Error('Empty streamed response');
      }
      return { answer: trimmed, mode: input.mode, lang: responseLang, model };
    } catch (err) {
      lastError = err;
      console.error(`[AI Historian Stream] Attempt ${i + 1} (${model}) failed:`, err instanceof Error ? err.message : err);
      if (!emittedAny && isRetryableModelError(err)) {
        markModelCooldown(model);
        continue;
      }
      throw err;
    }
  }
  throw lastError ?? new Error('All Gemini streaming models failed');
}

export async function runHistorianQuiz(
  ai: GoogleGenAI,
  topic: string,
  lang: AppLang,
  timeoutMs = 25_000,
) {
  const responseLang = detectResponseLanguage(topic, lang);
  const prompt =
    responseLang === 'ar'
      ? `أنشئ اختبارًا تعليميًا من 4 أسئلة اختيار من متعدد موثقة تاريخياً حول: "${topic}". يجب أن تكون كل الإجابات والتواريخ دقيقة ومستندة للمصادر التاريخية المعروفة.`
      : `Create a 4-question historically verified multiple-choice quiz about: "${topic}". All dates, rulers, and explanations must strictly reflect mainstream historical scholarship.`;

  const models = getOrderedModels(false);
  const attempts = [models[0], models[1], models[0]];
  const backoffMs = [0, 350, 800];
  let lastError: unknown = null;

  for (let i = 0; i < attempts.length; i++) {
    const model = attempts[i];
    if (backoffMs[i] > 0) await sleep(backoffMs[i]);
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction:
            'Generate strictly factual Egyptian history multiple-choice questions. Never fabricate dates or rulers.',
          thinkingConfig: getThinkingConfig(model, 'simple'),
          abortSignal: AbortSignal.timeout(timeoutMs),
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                    source: { type: Type.STRING },
                  },
                  required: ['question', 'options', 'correctIndex', 'explanation', 'source'],
                },
              },
            },
            required: ['title', 'questions'],
          },
        },
      });

      const rawJson = (response.text ?? '{}').trim();
      return JSON.parse(rawJson);
    } catch (err) {
      lastError = err;
      console.error(`[AI Historian Quiz] Attempt ${i + 1} (${model}) failed:`, err instanceof Error ? err.message : err);
      if (isRetryableModelError(err)) {
        markModelCooldown(model);
        continue;
      }
      throw err;
    }
  }
  throw lastError ?? new Error('Quiz generation failed');
}
