import type { ServerResponse } from 'http';
import { sanitizeText, type AppLang } from '../../src/utils/historianValidation.ts';
import {
  formatReadableAiError,
  getAiClient,
  runHistorianQuiz,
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
    body = await readJsonBody(req, 32 * 1024);
  } catch {
    sendJson(res, 400, { error: 'تنسيق الطلب غير صالح.' });
    return;
  }

  const topic =
    typeof body.topic === 'string'
      ? sanitizeText(body.topic).slice(0, 120)
      : '';
  const lang: AppLang = body.lang === 'en' ? 'en' : 'ar';

  if (!topic) {
    sendJson(res, 400, {
      error: lang === 'ar' ? 'يرجى تحديد موضوع الاختبار.' : 'Please provide a quiz topic.',
    });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    sendJson(res, 503, {
      error:
        lang === 'ar'
          ? 'خدمة إنشاء الاختبارات بالذكاء الاصطناعي غير مهيأة على الخادم.'
          : 'AI quiz generation service is unavailable.',
    });
    return;
  }

  try {
    const parsed = await runHistorianQuiz(ai, topic, lang, 25_000);
    sendJson(res, 200, parsed);
  } catch (err) {
    console.error('[Vercel /api/historian/quiz] Error:', err);
    const readable = formatReadableAiError(err, lang);
    sendJson(res, readable.status, { error: readable.message });
  }
}
