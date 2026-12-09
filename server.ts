import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  sanitizeText,
  validateHistorianRequest,
  type AppLang,
  type HistorianMode,
} from './src/utils/historianValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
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

function buildSystemInstruction(mode: HistorianMode, lang: AppLang): string {
  const languageDirective =
    lang === 'ar'
      ? 'أجب باللغة العربية الفصحى الواضحة والدقيقة (مع ذكر المصطلحات الأجنبية أو الهيروغليفية عند الفائدة).'
      : 'Respond in clear, precise English (including Arabic or ancient Egyptian transliterations where helpful).';

  const depthDirective =
    mode === 'academic'
      ? 'Style: Academic & curatorial depth. Include approximate dynasties/dates (using scholarly consensus ranges), architectural/material context, and cite authoritative Egyptological works (e.g., Ian Shaw, Toby Wilkinson, Barry Kemp, UNESCO, Ministry of Tourism and Antiquities).'
      : 'Style: Accessible, engaging, and educational for students and young learners. Keep explanations structured, vivid, and easy to understand while preserving strict historical accuracy.';

  return [
    'You are AI HISTORIAN (المؤرخ الذكي) on the EGYPT 360 digital museum platform.',
    languageDirective,
    depthDirective,
    'STRICT HISTORICAL INTEGRITY RULES:',
    '1. Never invent dates, rulers, inscriptions, museum accession numbers, or historical facts.',
    '2. Explicitly separate established HISTORICAL FACTS (حقائق تاريخية موثقة) from SCHOLARLY THEORIES OR DEBATES (نظريات وآراء علمية مختلف عليها) when discussing disputed topics (such as pyramid construction techniques, exact dates, or Amarna succession).',
    '3. When analyzing an uploaded image: describe only the visible elements first, offer plausible identifications clearly labeled as possibilities (احتمالات), explain any visible hieroglyphic or iconographic symbols, and explicitly warn the user whenever exact identification cannot be confirmed from the image alone. Never present a guess as a confirmed fact.',
    '4. Always end with a short "Sources & References / المصادر والمراجع" section naming real academic or institutional references.',
  ].join('\n');
}

async function generateWithFallback(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI['models']['generateContent']>[0],
) {
  try {
    return await ai.models.generateContent(params);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('high demand')) {
      return await ai.models.generateContent({
        ...params,
        model: 'gemini-3.1-flash-lite',
      });
    }
    throw err;
  }
}

function formatReadableAiError(err: unknown, lang: AppLang): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('503') || raw.includes('UNAVAILABLE') || raw.includes('high demand')) {
    return lang === 'ar'
      ? 'خادم الذكاء الاصطناعي يشهد ضغطًا مؤقتًا الآن. يرجى المحاولة مرة أخرى بعد لحظات.'
      : 'The AI research service is experiencing temporary high demand. Please retry in a moment.';
  }
  return lang === 'ar'
    ? 'تعذر إتمام الطلب حاليًا. يرجى المحاولة مرة أخرى.'
    : 'Unable to complete the historical query right now. Please try again.';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/historian/chat', async (req, res) => {
    const validation = validateHistorianRequest(req.body);
    if (!validation.ok || !validation.value) {
      res.status(400).json({ error: validation.error ?? 'Invalid input.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          validation.value.lang === 'ar'
            ? 'خدمة المؤرخ الذكي غير مهيأة بمفتاح API على الخادم حاليًا.'
            : 'AI Historian service is currently unavailable without a configured server API key.',
      });
      return;
    }

    const { prompt, mode, lang, history, image } = validation.value;

    try {
      const contents: Array<{
        role: 'user' | 'model';
        parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }>;
      }> = [];

      if (history && history.length > 0) {
        for (const msg of history) {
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
      if (image) {
        currentParts.push({
          inlineData: {
            mimeType: image.mimeType,
            data: image.data,
          },
        });
      }
      currentParts.push({ text: prompt });
      contents.push({ role: 'user', parts: currentParts });

      const response = await generateWithFallback(ai, {
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(mode, lang),
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({
          error:
            lang === 'ar'
              ? 'لم يتم استلام إجابة من النموذج.'
              : 'No response was returned from the model.',
        });
        return;
      }

      res.json({ answer, mode, lang });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upstream AI error';
      console.error('AI Historian error:', message);
      res.status(502).json({
        error: formatReadableAiError(err, lang),
      });
    }
  });

  app.post('/api/historian/quiz', async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const topic =
      typeof body.topic === 'string'
        ? sanitizeText(body.topic).slice(0, 120)
        : '';
    const lang: AppLang = body.lang === 'en' ? 'en' : 'ar';

    if (!topic) {
      res.status(400).json({
        error: lang === 'ar' ? 'يرجى تحديد موضوع الاختبار.' : 'Please provide a quiz topic.',
      });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          lang === 'ar'
            ? 'خدمة إنشاء الاختبارات بالذكاء الاصطناعي غير مهيأة على الخادم.'
            : 'AI quiz generation service is unavailable.',
      });
      return;
    }

    try {
      const prompt =
        lang === 'ar'
          ? `أنشئ اختبارًا تعليميًا من 4 أسئلة اختيار من متعدد موثقة تاريخيًا حول: "${topic}". يجب أن تكون كل الإجابات والتواريخ دقيقة ومستندة للمصادر التاريخية المعروفة.`
          : `Create a 4-question historically verified multiple-choice quiz about: "${topic}". All dates, rulers, and explanations must strictly reflect mainstream historical scholarship.`;

      const response = await generateWithFallback(ai, {
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Generate strictly factual Egyptian history multiple-choice questions. Never fabricate dates or rulers.',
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
      const parsed = JSON.parse(rawJson);
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Quiz generation failed';
      console.error('AI Historian quiz error:', message);
      res.status(502).json({ error: formatReadableAiError(err, lang) });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    process.env.DISABLE_HMR ??= 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: { server: httpServer },
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`EGYPT 360 server listening on http://localhost:${PORT}`);
  });
}

startServer();
