import type { IncomingMessage, ServerResponse } from 'http';

export interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

export function applyApiHeaders(req: VercelLikeRequest, res: ServerResponse): void {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  const host = typeof req.headers['x-forwarded-host'] === 'string'
    ? req.headers['x-forwarded-host']
    : typeof req.headers.host === 'string'
      ? req.headers.host
      : '';

  if (origin) {
    try {
      const originUrl = new URL(origin);
      const vercelUrl = process.env.VERCEL_URL || '';
      const appUrl = process.env.APP_URL || '';
      const allowedAppHost = appUrl ? new URL(appUrl).host : '';

      if (
        (host && originUrl.host === host) ||
        (vercelUrl && originUrl.host === vercelUrl) ||
        (allowedAppHost && originUrl.host === allowedAppHost)
      ) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
      }
    } catch {
      // ignore malformed origin header
    }
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

export function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  if (res.writableEnded) return;
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export async function readJsonBody(
  req: VercelLikeRequest,
  maxBytes = 6 * 1024 * 1024,
): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as Record<string, unknown>;
  }

  const chunks: Buffer[] = [];
  let total = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw Object.assign(new Error('Payload too large'), { status: 413 });
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object') {
    throw Object.assign(new Error('Invalid JSON object'), { status: 400 });
  }
  return parsed as Record<string, unknown>;
}
