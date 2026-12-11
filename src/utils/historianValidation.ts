export type HistorianMode = 'simple' | 'academic';
export type AppLang = 'ar' | 'en';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const MAX_PROMPT_LENGTH = 4000;
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

export interface HistorianImagePayload {
  mimeType: string;
  data: string; // base64 without data URL prefix
}

export interface HistorianChatInput {
  prompt: string;
  mode: HistorianMode;
  lang: AppLang;
  stream?: boolean;
  history?: Array<{ role: 'user' | 'model'; text: string }>;
  image?: HistorianImagePayload | null;
}

export interface ValidationResult<T> {
  ok: boolean;
  error?: string;
  value?: T;
}

export function sanitizeText(input: string): string {
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export function estimateBase64Bytes(base64: string): number {
  const cleaned = base64.replace(/\s+/g, '');
  const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
  return Math.floor((cleaned.length * 3) / 4) - padding;
}

export function validateImagePayload(
  image: HistorianImagePayload | null | undefined,
): ValidationResult<HistorianImagePayload | null> {
  if (!image) {
    return { ok: true, value: null };
  }
  if (
    typeof image.mimeType !== 'string' ||
    !ALLOWED_IMAGE_MIME_TYPES.includes(image.mimeType as (typeof ALLOWED_IMAGE_MIME_TYPES)[number])
  ) {
    return {
      ok: false,
      error: 'Unsupported image format. Allowed: JPEG, PNG, WebP.',
    };
  }
  if (typeof image.data !== 'string' || image.data.length === 0) {
    return { ok: false, error: 'Image payload is empty.' };
  }
  if (!/^[A-Za-z0-9+/=\s]+$/.test(image.data)) {
    return { ok: false, error: 'Invalid base64 image data.' };
  }
  const bytes = estimateBase64Bytes(image.data);
  if (bytes <= 0 || bytes > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: 'Image size exceeds the 4 MB limit.',
    };
  }
  return {
    ok: true,
    value: {
      mimeType: image.mimeType,
      data: image.data.replace(/\s+/g, ''),
    },
  };
}

export function validateHistorianRequest(
  raw: unknown,
): ValidationResult<HistorianChatInput> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }
  const obj = raw as Record<string, unknown>;
  const rawPrompt = typeof obj.prompt === 'string' ? sanitizeText(obj.prompt) : '';
  const mode: HistorianMode = obj.mode === 'academic' ? 'academic' : 'simple';
  const lang: AppLang = obj.lang === 'en' ? 'en' : 'ar';
  const stream = obj.stream === true;

  const imgResult = validateImagePayload(
    obj.image as HistorianImagePayload | null | undefined,
  );
  if (!imgResult.ok) {
    return { ok: false, error: imgResult.error };
  }

  if (!rawPrompt && !imgResult.value) {
    return {
      ok: false,
      error: lang === 'ar' ? 'يرجى كتابة سؤال أو إرفاق صورة.' : 'Please enter a question or attach an image.',
    };
  }
  if (rawPrompt.length > MAX_PROMPT_LENGTH) {
    return {
      ok: false,
      error: lang === 'ar'
        ? `السؤال طويل جدًا (الحد الأقصى ${MAX_PROMPT_LENGTH} حرف).`
        : `Prompt exceeds maximum length (${MAX_PROMPT_LENGTH} characters).`,
    };
  }

  // Keep only the last 4 turns with bounded length for fast low-latency context
  const safeHistory: Array<{ role: 'user' | 'model'; text: string }> = [];
  if (Array.isArray(obj.history)) {
    for (const item of obj.history.slice(-4)) {
      if (
        item &&
        typeof item === 'object' &&
        ((item as { role?: unknown }).role === 'user' ||
          (item as { role?: unknown }).role === 'model') &&
        typeof (item as { text?: unknown }).text === 'string'
      ) {
        const clean = sanitizeText((item as { text: string }).text).slice(0, 800);
        if (clean) {
          safeHistory.push({
            role: (item as { role: 'user' | 'model' }).role,
            text: clean,
          });
        }
      }
    }
  }

  return {
    ok: true,
    value: {
      prompt: rawPrompt || (lang === 'ar' ? 'حلل هذه الصورة الأثرية.' : 'Analyze this artifact or monument image.'),
      mode,
      lang,
      stream,
      history: safeHistory,
      image: imgResult.value ?? null,
    },
  };
}
