import { sanitizeText, type AppLang } from './historianValidation.ts';

export type HieroglyphAssistMode = 'beginner' | 'scholarly';
export type HieroglyphDirection = 'rtl' | 'ltr' | 'ttb';

export interface SelectedSignPayload {
  gardinerCode: string;
  glyph: string;
  transliteration?: string;
}

export interface HieroglyphAssistInput {
  prompt: string;
  lang: AppLang;
  mode: HieroglyphAssistMode;
  direction?: HieroglyphDirection;
  signs?: SelectedSignPayload[];
}

export const MAX_HIEROGLYPH_PROMPT_LENGTH = 1500;
export const MAX_SELECTED_SIGNS = 16;

export function validateHieroglyphAssistRequest(body: unknown): {
  ok: boolean;
  error?: string;
  value?: HieroglyphAssistInput;
} {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const raw = body as Record<string, unknown>;
  const lang: AppLang = raw.lang === 'en' ? 'en' : 'ar';
  const mode: HieroglyphAssistMode = raw.mode === 'scholarly' ? 'scholarly' : 'beginner';
  const direction: HieroglyphDirection =
    raw.direction === 'ltr' || raw.direction === 'ttb' ? raw.direction : 'rtl';

  const rawPrompt = typeof raw.prompt === 'string' ? sanitizeText(raw.prompt) : '';

  let signs: SelectedSignPayload[] | undefined;
  if (Array.isArray(raw.signs)) {
    const cleaned = raw.signs
      .slice(0, MAX_SELECTED_SIGNS)
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        gardinerCode:
          typeof item.gardinerCode === 'string' ? sanitizeText(item.gardinerCode).slice(0, 12) : '',
        glyph: typeof item.glyph === 'string' ? sanitizeText(item.glyph).slice(0, 8) : '',
        transliteration:
          typeof item.transliteration === 'string'
            ? sanitizeText(item.transliteration).slice(0, 24)
            : undefined,
      }))
      .filter((s) => s.gardinerCode || s.glyph);

    if (cleaned.length > 0) {
      signs = cleaned;
    }
  }

  if (!rawPrompt && !signs) {
    return {
      ok: false,
      error:
        lang === 'ar'
          ? 'يرجى كتابة سؤال أو اختيار علامة هيروغليفية للتحليل.'
          : 'Please enter a question or select hieroglyphic signs to analyze.',
    };
  }

  if (rawPrompt.length > MAX_HIEROGLYPH_PROMPT_LENGTH) {
    return {
      ok: false,
      error:
        lang === 'ar'
          ? `النص طويل جدًا (الحد الأقصى ${MAX_HIEROGLYPH_PROMPT_LENGTH} حرف).`
          : `Prompt is too long (maximum ${MAX_HIEROGLYPH_PROMPT_LENGTH} characters).`,
    };
  }

  const effectivePrompt =
    rawPrompt ||
    (lang === 'ar'
      ? 'حلل تسلسل العلامات الهيروغليفية المحددة واشرح قيمتها الصوتية والدلالية بدقة.'
      : 'Analyze the selected hieroglyphic sign sequence and explain its phonetic and semantic structure.');

  return {
    ok: true,
    value: {
      prompt: effectivePrompt,
      lang,
      mode,
      direction,
      signs,
    },
  };
}
