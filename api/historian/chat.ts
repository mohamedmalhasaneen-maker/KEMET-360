import type { ServerResponse } from 'http';
import { validateHistorianRequest } from '../../src/utils/historianValidation.ts';
import {
  formatReadableAiError,
  getAiClient,
  runHistorianChat,
  runHistorianChatStream,
} from '../../src/server/historianService.ts';
import {
  applyApiHeaders,
  readJsonBody,
  sendJson,
  type VercelLikeRequest,
} from '../../src/server/vercelHelpers.ts';

export default async function handler(req: VercelLikeRequest, res: ServerResponse) {
  applyApiHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req, 6 * 1024 * 1024);
  } catch (err) {
    const status = (err as { status?: number })?.status === 413 ? 413 : 400;
    sendJson(res, status, {
      error:
        status === 413
          ? 'حجم الطلب أو الصورة يتجاوز الحد المسموح.'
          : 'تنسيق الطلب غير صالح.',
    });
    return;
  }

  const validation = validateHistorianRequest(body);
  if (!validation.ok || !validation.value) {
    sendJson(res, 400, { error: validation.error ?? 'Invalid input.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    sendJson(res, 503, {
      error:
        validation.value.lang === 'ar'
          ? 'خدمة المؤرخ الذكي غير مهيأة بمفتاح API على الخادم حاليًا.'
          : 'AI Historian service is currently unavailable without a configured server API key.',
    });
    return;
  }

  const input = validation.value;

  if (input.stream) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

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
      console.error('[Vercel /api/historian/chat] Stream error:', err);
      const readable = formatReadableAiError(err, input.lang);
      writeEvent({ type: 'error', error: readable.message, status: readable.status });
      res.end();
    }
    return;
  }

  try {
    const result = await runHistorianChat(ai, input, 25_000);
    sendJson(res, 200, {
      answer: result.answer,
      mode: result.mode,
      lang: result.lang,
    });
  } catch (err) {
    console.error('[Vercel /api/historian/chat] Error:', err);
    const readable = formatReadableAiError(err, input.lang);
    sendJson(res, readable.status, { error: readable.message });
  }
}
