import type { ServerResponse } from 'http';
import { validateHieroglyphAssistRequest } from '../../src/utils/hieroglyphValidation.ts';
import {
  formatReadableAiError,
  getAiClient,
  runHieroglyphAssist,
} from '../../src/server/hieroglyphService.ts';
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
    body = await readJsonBody(req, 1024 * 1024);
  } catch (err) {
    const status = (err as { status?: number })?.status === 413 ? 413 : 400;
    sendJson(res, status, {
      error: status === 413 ? 'حجم الطلب يتجاوز الحد المسموح.' : 'تنسيق الطلب غير صالح.',
    });
    return;
  }

  const validation = validateHieroglyphAssistRequest(body);
  if (!validation.ok || !validation.value) {
    sendJson(res, 400, { error: validation.error ?? 'Invalid input.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    sendJson(res, 503, {
      error:
        validation.value.lang === 'ar'
          ? 'خدمة مساعد الهيروغليفية غير مهيأة بمفتاح API على الخادم حاليًا.'
          : 'Hieroglyph AI Assistant is unavailable without a configured server API key.',
    });
    return;
  }

  try {
    const result = await runHieroglyphAssist(ai, validation.value, 25_000);
    sendJson(res, 200, {
      answer: result.answer,
      lang: result.lang,
      mode: result.mode,
    });
  } catch (err) {
    console.error('[Vercel /api/hieroglyphs/assist] Error:', err);
    const readable = formatReadableAiError(err, validation.value.lang);
    sendJson(res, readable.status, { error: readable.message });
  }
}
