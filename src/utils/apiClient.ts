import type { AppLang, HistorianChatInput } from './historianValidation';

export class ApiClientError extends Error {
  status: number;
  retryable: boolean;

  constructor(message: string, status = 500, retryable = true) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.retryable = retryable;
  }
}

export function getFriendlyStatusError(status: number, lang: AppLang): string {
  if (status === 400) {
    return lang === 'ar'
      ? 'البيانات المرسلة غير صالحة. يرجى التحقق من نص السؤال والمحاولة مرة أخرى.'
      : 'The request input was invalid. Please review your question and try again.';
  }
  if (status === 404) {
    return lang === 'ar'
      ? 'خدمة المؤرخ الذكي غير متاحة على هذا المسار حاليًا.'
      : 'The AI Historian endpoint is currently unavailable.';
  }
  if (status === 429) {
    return lang === 'ar'
      ? 'يوجد ضغط مؤقت في الطلبات. يرجى الانتظار لحظات ثم إعادة المحاولة.'
      : 'Temporary rate limit reached. Please wait a moment and try again.';
  }
  if (status === 504 || status === 408) {
    return lang === 'ar'
      ? 'استغرق الرد وقتًا أطول من المعتاد وانتهت مهلة الطلب. يمكنك إعادة المحاولة.'
      : 'The request timed out. Please try again.';
  }
  if (status >= 500) {
    return lang === 'ar'
      ? 'حدث خلل مؤقت في الخادم أثناء معالجة سؤالك. يرجى المحاولة مرة أخرى.'
      : 'A temporary server issue prevented completing your request. Please retry.';
  }
  return lang === 'ar'
    ? 'تعذر إتمام الطلب حاليًا. يرجى المحاولة مرة أخرى.'
    : 'Unable to complete the request right now. Please try again.';
}

export async function parseSafeJsonResponse<T>(
  res: Response,
  lang: AppLang,
): Promise<T> {
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const rawText = await res.text();
  const trimmed = rawText.trim();

  const looksLikeHtml =
    contentType.includes('text/html') ||
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<!DOCTYPE') ||
    trimmed.startsWith('<html');

  if (looksLikeHtml || (!contentType.includes('json') && !trimmed.startsWith('{') && !trimmed.startsWith('['))) {
    console.error('[API Client] Unexpected non-JSON response:', {
      url: res.url,
      status: res.status,
      contentType,
      bodyPreview: trimmed.slice(0, 220),
    });
    throw new ApiClientError(
      getFriendlyStatusError(res.ok ? 502 : res.status, lang),
      res.status || 502,
      true,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (parseErr) {
    console.error('[API Client] JSON parse failure:', {
      url: res.url,
      status: res.status,
      contentType,
      parseErr,
      bodyPreview: trimmed.slice(0, 220),
    });
    throw new ApiClientError(getFriendlyStatusError(res.status || 502, lang), res.status || 502, true);
  }

  if (!res.ok) {
    const serverMsg =
      parsed && typeof parsed === 'object' && typeof (parsed as { error?: unknown }).error === 'string'
        ? (parsed as { error: string }).error
        : getFriendlyStatusError(res.status, lang);
    console.error('[API Client] API error response:', {
      url: res.url,
      status: res.status,
      serverMsg,
    });
    throw new ApiClientError(serverMsg, res.status, res.status >= 500 || res.status === 429);
  }

  return parsed as T;
}

export async function postSafeJson<T>(
  url: string,
  body: unknown,
  lang: AppLang,
  timeoutMs = 28_000,
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort('timeout'), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    return await parseSafeJsonResponse<T>(res, lang);
  } catch (err) {
    if (err instanceof ApiClientError) throw err;
    console.error('[API Client] Request failed:', { url, err });
    if (
      (err instanceof DOMException && err.name === 'AbortError') ||
      controller.signal.aborted
    ) {
      throw new ApiClientError(getFriendlyStatusError(504, lang), 504, true);
    }
    throw new ApiClientError(
      lang === 'ar'
        ? 'تعذر الاتصال بالخادم. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.'
        : 'Unable to reach the server. Please check your internet connection and retry.',
      0,
      true,
    );
  } finally {
    window.clearTimeout(timer);
  }
}

export interface StreamCallbacks {
  onChunk: (delta: string, accumulated: string) => void;
  signal?: AbortSignal;
}

export async function streamHistorianChat(
  payload: HistorianChatInput,
  callbacks: StreamCallbacks,
  timeoutMs = 30_000,
): Promise<{ answer: string; mode: 'simple' | 'academic'; lang: AppLang }> {
  const controller = new AbortController();
  const onExternalAbort = () => controller.abort(callbacks.signal?.reason);
  if (callbacks.signal) {
    if (callbacks.signal.aborted) {
      controller.abort(callbacks.signal.reason);
    } else {
      callbacks.signal.addEventListener('abort', onExternalAbort);
    }
  }

  let timedOut = false;
  const timer = window.setTimeout(() => {
    timedOut = true;
    controller.abort('timeout');
  }, timeoutMs);

  try {
    const res = await fetch('/api/historian/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream, application/json',
      },
      body: JSON.stringify({ ...payload, stream: true }),
      signal: controller.signal,
    });

    const contentType = (res.headers.get('content-type') || '').toLowerCase();

    // Non-streaming JSON response (or error JSON from backend)
    if (!contentType.includes('text/event-stream')) {
      const json = await parseSafeJsonResponse<{
        answer?: string;
        mode?: 'simple' | 'academic';
        lang?: AppLang;
        error?: string;
      }>(res, payload.lang);

      if (!json.answer) {
        throw new ApiClientError(
          json.error || getFriendlyStatusError(502, payload.lang),
          502,
          true,
        );
      }
      callbacks.onChunk(json.answer, json.answer);
      return {
        answer: json.answer,
        mode: json.mode ?? payload.mode,
        lang: json.lang ?? payload.lang,
      };
    }

    if (!res.ok || !res.body) {
      throw new ApiClientError(getFriendlyStatusError(res.status || 502, payload.lang), res.status || 502, true);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let accumulated = '';
    let finalMode = payload.mode;
    let finalLang = payload.lang;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split('\n\n');
      buffer = events.pop() ?? '';

      for (const evt of events) {
        const lines = evt.split('\n');
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          const dataStr = line.slice(5).trim();
          if (!dataStr || dataStr === '[DONE]') continue;

          let parsedEvent: {
            type?: string;
            text?: string;
            answer?: string;
            mode?: 'simple' | 'academic';
            lang?: AppLang;
            error?: string;
          };
          try {
            parsedEvent = JSON.parse(dataStr);
          } catch {
            continue;
          }

          if (parsedEvent.type === 'chunk' && typeof parsedEvent.text === 'string') {
            accumulated += parsedEvent.text;
            callbacks.onChunk(parsedEvent.text, accumulated);
          } else if (parsedEvent.type === 'done') {
            if (typeof parsedEvent.answer === 'string' && !accumulated) {
              accumulated = parsedEvent.answer;
              callbacks.onChunk(accumulated, accumulated);
            }
            if (parsedEvent.mode) finalMode = parsedEvent.mode;
            if (parsedEvent.lang) finalLang = parsedEvent.lang;
          } else if (parsedEvent.type === 'error') {
            throw new ApiClientError(
              parsedEvent.error || getFriendlyStatusError(502, payload.lang),
              502,
              true,
            );
          }
        }
      }
    }

    const finalText = accumulated.trim();
    if (!finalText) {
      throw new ApiClientError(getFriendlyStatusError(502, payload.lang), 502, true);
    }

    return {
      answer: finalText,
      mode: finalMode,
      lang: finalLang,
    };
  } catch (err) {
    if (err instanceof ApiClientError) throw err;
    console.error('[API Client] Stream error:', err);
    if (timedOut) {
      throw new ApiClientError(getFriendlyStatusError(504, payload.lang), 504, true);
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiClientError(
        payload.lang === 'ar'
          ? 'تم إيقاف الطلب قبل اكتماله. يمكنك المحاولة مرة أخرى.'
          : 'Request was cancelled before completion. You can try again.',
        499,
        true,
      );
    }
    throw new ApiClientError(
      payload.lang === 'ar'
        ? 'تعذر الاتصال بالخادم. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.'
        : 'Connection failed. Please verify your internet connection and retry.',
      0,
      true,
    );
  } finally {
    window.clearTimeout(timer);
    if (callbacks.signal) {
      callbacks.signal.removeEventListener('abort', onExternalAbort);
    }
  }
}
