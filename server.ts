import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  sanitizeText,
  validateHistorianRequest,
  type AppLang,
} from './src/utils/historianValidation.ts';
import {
  formatReadableAiError,
  getAiClient,
  runHistorianChat,
  runHistorianChatStream,
  runHistorianQuiz,
} from './src/server/historianService.ts';
import { validateHieroglyphAssistRequest } from './src/utils/hieroglyphValidation.ts';
import { runHieroglyphAssist } from './src/server/hieroglyphService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use('/api', express.json({ limit: '6mb' }));

  // Ensure JSON parse / payload-too-large errors on /api/* always return JSON, never HTML
  app.use('/api', (err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object') {
      const status = (err as { status?: number }).status;
      if (status === 413) {
        res.status(413).json({
          error: 'حجم البيانات أو الصورة المرفقة يتجاوز الحد المسموح.',
        });
        return;
      }
      if (err instanceof SyntaxError || status === 400) {
        res.status(400).json({
          error: 'تنسيق الطلب غير صالح (JSON غير صحيح).',
        });
        return;
      }
    }
    next(err);
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      geminiConfigured: Boolean(getAiClient()),
    });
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

    const input = validation.value;

    // Streaming SSE branch
    if (input.stream) {
      res.status(200);
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      const writeEvent = (payload: Record<string, unknown>) => {
        if (!res.writableEnded) {
          res.write(`data: ${JSON.stringify(payload)}\n\n`);
        }
      };

      try {
        const result = await runHistorianChatStream(
          ai,
          input,
          (text) => writeEvent({ type: 'chunk', text }),
          25_000,
        );
        writeEvent({
          type: 'done',
          answer: result.answer,
          mode: result.mode,
          lang: result.lang,
        });
        res.end();
      } catch (err) {
        console.error('[Server] AI Historian stream error:', err);
        const readable = formatReadableAiError(err, input.lang);
        writeEvent({ type: 'error', error: readable.message, status: readable.status });
        res.end();
      }
      return;
    }

    // Standard JSON branch
    try {
      const result = await runHistorianChat(ai, input, 25_000);
      res.json({
        answer: result.answer,
        mode: result.mode,
        lang: result.lang,
      });
    } catch (err) {
      console.error('[Server] AI Historian chat error:', err);
      const readable = formatReadableAiError(err, input.lang);
      res.status(readable.status).json({ error: readable.message });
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
      const parsed = await runHistorianQuiz(ai, topic, lang, 25_000);
      res.json(parsed);
    } catch (err) {
      console.error('[Server] AI Historian quiz error:', err);
      const readable = formatReadableAiError(err, lang);
      res.status(readable.status).json({ error: readable.message });
    }
  });

  app.post('/api/hieroglyphs/assist', async (req, res) => {
    const validation = validateHieroglyphAssistRequest(req.body);
    if (!validation.ok || !validation.value) {
      res.status(400).json({ error: validation.error ?? 'Invalid input.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          validation.value.lang === 'ar'
            ? 'خدمة مساعد الهيروغليفية غير مهيأة بمفتاح API على الخادم حاليًا.'
            : 'Hieroglyph AI Assistant is unavailable without a configured server API key.',
      });
      return;
    }

    try {
      const result = await runHieroglyphAssist(ai, validation.value, 25_000);
      res.json({
        answer: result.answer,
        lang: result.lang,
        mode: result.mode,
      });
    } catch (err) {
      console.error('[Server] Hieroglyph Assistant error:', err);
      const readable = formatReadableAiError(err, validation.value.lang);
      res.status(readable.status).json({ error: readable.message });
    }
  });

  // Catch any unknown /api/* route with JSON 404 before Vite or static SPA fallback
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Final Express error handler for /api/* guaranteeing JSON responses
  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[Server] Unhandled /api error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error.' });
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
