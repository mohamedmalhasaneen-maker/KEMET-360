import type { ServerResponse } from 'http';
import { getAiClient } from '../src/server/historianService.ts';
import {
  applyApiHeaders,
  sendJson,
  type VercelLikeRequest,
} from '../src/server/vercelHelpers.ts';

export default async function handler(req: VercelLikeRequest, res: ServerResponse) {
  applyApiHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  sendJson(res, 200, {
    ok: true,
    geminiConfigured: Boolean(getAiClient()),
  });
}
