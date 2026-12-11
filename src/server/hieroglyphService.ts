import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { AppLang } from '../utils/historianValidation.ts';
import type {
  HieroglyphAssistInput,
  HieroglyphAssistMode,
} from '../utils/hieroglyphValidation.ts';
import {
  detectResponseLanguage,
  formatReadableAiError,
  getAiClient,
} from './historianService.ts';

const PRIMARY_FAST_MODEL = 'gemini-3.5-flash-lite';
const SECONDARY_FAST_MODEL = 'gemini-4-hydrogen';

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

export function buildHieroglyphSystemInstruction(mode: HieroglyphAssistMode, lang: AppLang): string {
  const languageDirective =
    lang === 'ar'
      ? 'أجب باللغة العربية الفصحى الواضحة مع إدراج رموز الهيروغليفية وأكواد غاردنر والنقحرة العلمية بوضوح.'
      : 'Respond in clear, scholarly English with exact Gardiner codes and Egyptological transliteration.';

  const depthDirective =
    mode === 'scholarly'
      ? 'Use rigorous Egyptological terminology (uniliteral/biliteral/triliteral, phonetic complement, determinative, honorific transposition, language stage: Old/Middle/Late/Ptolemaic) in ~220-350 words.'
      : 'Explain clearly for learners (~140-260 words) with step-by-step clarity and zero jargon overload.';

  return [
    'You are the Egyptology & Hieroglyphs Assistant (مساعد الهيروغليفية الذكي) for KEMET 360 / EGYPT 360.',
    languageDirective,
    depthDirective,
    'Mandatory Scientific & Pedagogical Rules:',
    '1. Whenever analyzing a sign sequence or inscription, explicitly separate:',
    '   - Transliteration / Phonetic Reading (النقحرة / القراءة الصوتية)',
    '   - Literal Sign-by-Sign Meaning (التحليل الحرفي لكل علامة)',
    '   - Contextual Meaning & Language Stage (المعنى السياقي ومرحلة اللغة: قديمة / وسطى / متأخرة / بطلمية)',
    '2. NEVER pretend that modern Arabic or English sentences can be converted into authentic Ancient Egyptian via a naive 1-to-1 letter substitution cipher.',
    '   - If asked to write a modern name or phrase in hieroglyphs, state clearly that Ancient Egyptian is an independent language with historical orthography (uniliterals, biliterals, triliterals, phonetic complements, determinatives, and omitted short vowels), then offer only a phonetic approximation labeled clearly as an approximation—never as an authentic Egyptian sentence.',
    '3. Never fabricate or guess Gardiner sign codes, Unicode characters, phonetic values, or translations. Verify against this ground-truth Gardiner reference (use exact codes only; if a sign is outside your verified knowledge, explicitly mark it uncertain):',
    '   - Uniliterals: G1 𓄿 (ꜣ vulture), M17 𓇋 (j reed), D36 𓂝 (ꜥ forearm), G43 𓅱 (w quail chick), D58 𓃀 (b foot), Q3 𓊪 (p stool), I9 𓆑 (f horned viper), G17 𓅓 (m owl), N35 𓈖 (n water ripple), D21 𓂋 (r mouth), O4 𓉔 (h shelter), V28 𓎛 (ḥ flax wick), Aa1 𓐍 (ḫ sieve/disk), F32 𓄡 (ẖ animal belly), O34 𓊃 (z door bolt), S29 𓋴 (s folded cloth), N37 𓈙 (š pool), N29 𓈎 (q hill), V31 𓎡 (k basket), W11 𓎼 (g jar stand), X1 𓏏 (t bread loaf), V13 𓍿 (ṯ rope), D46 𓂧 (d hand), I10 𓆓 (ḏ cobra).',
    '   - Common Bi/Triliterals & Ideograms: O1 𓉐 (pr house), G39 𓅭 (zꜣ/sꜣ son/duck), U7 𓌸 (mr hoe/love), Aa11 𓌷 (mꜣꜥ plinth), M23 𓇓 (nsw sedge/king), N5 𓇳 (rꜥ sun disk), S34 𓋹 (ꜥnḫ life), F35 𓄤 (nfr heart/windpipe = good/beautiful), L1 𓆣 (ḫpr scarab), R4 𓊵 (ḥtp bread on mat = peace/offering), R8 𓊹 (nṯr sacred pole = god), A1 𓀀 (seated man determinative), N35A 𓈗 (mw water), Z1 𓏺 (1 / ideogram stroke), V20 𓎆 (10), V1 𓍢 (100), M12 𓆼 (1000 lotus).',
    '4. Cite authoritative Egyptological references concisely where appropriate (Alan H. Gardiner "Egyptian Grammar", James P. Allen "Middle Egyptian", University of Chicago Oriental Institute, Thesaurus Linguae Aegyptiae).',
  ].join('\n');
}

function formatAssistUserMessage(input: HieroglyphAssistInput): string {
  const parts: string[] = [];
  if (input.signs && input.signs.length > 0) {
    const signSummary = input.signs
      .map(
        (s, idx) =>
          `#${idx + 1}: ${s.glyph || '?'} [${s.gardinerCode || 'unknown'}]${s.transliteration ? ` (${s.transliteration})` : ''}`,
      )
      .join(' | ');
    parts.push(
      `Selected sign sequence (reading direction configured in lab: ${input.direction ?? 'rtl'}): ${signSummary}`,
    );
  }
  parts.push(`User request: ${input.prompt}`);
  return parts.join('\n\n');
}

export async function runHieroglyphAssist(
  ai: GoogleGenAI,
  input: HieroglyphAssistInput,
  timeoutMs = 25_000,
): Promise<{ answer: string; lang: AppLang; mode: HieroglyphAssistMode; model: string }> {
  const responseLang = detectResponseLanguage(input.prompt, input.lang);
  const systemInstruction = buildHieroglyphSystemInstruction(input.mode, responseLang);
  const userMessage = formatAssistUserMessage(input);

  const attempts = [PRIMARY_FAST_MODEL, SECONDARY_FAST_MODEL, PRIMARY_FAST_MODEL];
  const backoffMs = [0, 0, 400];

  let lastError: unknown = null;
  for (let i = 0; i < attempts.length; i++) {
    const model = attempts[i];
    if (backoffMs[i] > 0) await sleep(backoffMs[i]);
    try {
      const thinkingLevel =
        model === SECONDARY_FAST_MODEL
          ? ThinkingLevel.LOW
          : input.mode === 'scholarly'
            ? ThinkingLevel.LOW
            : ThinkingLevel.MINIMAL;

      const response = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel },
          abortSignal: AbortSignal.timeout(timeoutMs),
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        throw new Error('Empty model response');
      }
      return {
        answer,
        lang: responseLang,
        mode: input.mode,
        model,
      };
    } catch (err) {
      lastError = err;
      console.error(
        `[Hieroglyph Assistant] Attempt ${i + 1} (${model}) failed:`,
        err instanceof Error ? err.message : err,
      );
      if (isRetryableModelError(err)) {
        continue;
      }
      throw err;
    }
  }

  throw lastError ?? new Error('All Gemini models failed for hieroglyph assistant');
}

export { formatReadableAiError, getAiClient };
