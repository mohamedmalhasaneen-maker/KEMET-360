import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ApiClientError,
  getFriendlyStatusError,
  parseSafeJsonResponse,
} from './apiClient.ts';
import {
  MAX_PROMPT_LENGTH,
  validateHistorianRequest,
} from './historianValidation.ts';

test('parseSafeJsonResponse rejects HTML responses cleanly without Unexpected token syntax errors', async () => {
  const htmlResponse = new Response('<!doctype html><html><body>SPA Fallback</body></html>', {
    status: 200,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });

  await assert.rejects(
    () => parseSafeJsonResponse(htmlResponse, 'ar'),
    (err: unknown) => {
      assert.ok(err instanceof ApiClientError);
      assert.ok(!err.message.includes('Unexpected token'));
      assert.ok(!err.message.includes('<!doctype'));
      return true;
    },
  );
});

test('parseSafeJsonResponse handles 404, 500, 503, and malformed JSON safely', async () => {
  const err503 = new Response(
    JSON.stringify({ error: 'خدمة المؤرخ الذكي تشهد ضغطًا مؤقتًا الآن.' }),
    { status: 503, headers: { 'content-type': 'application/json' } },
  );

  await assert.rejects(
    () => parseSafeJsonResponse(err503, 'ar'),
    (err: unknown) => {
      assert.ok(err instanceof ApiClientError);
      assert.equal(err.status, 503);
      assert.match(err.message, /ضغطًا مؤقتًا/);
      return true;
    },
  );

  const malformed = new Response('not-json-{', {
    status: 502,
    headers: { 'content-type': 'application/json' },
  });
  await assert.rejects(
    () => parseSafeJsonResponse(malformed, 'en'),
    (err: unknown) => {
      assert.ok(err instanceof ApiClientError);
      assert.ok(!err.message.includes('Unexpected token'));
      return true;
    },
  );
});

test('getFriendlyStatusError returns localized messages for 404, 500, 503, 504', () => {
  for (const code of [400, 404, 429, 500, 503, 504]) {
    const ar = getFriendlyStatusError(code, 'ar');
    const en = getFriendlyStatusError(code, 'en');
    assert.ok(ar.length > 10);
    assert.ok(en.length > 10);
  }
});

test('validateHistorianRequest accepts long questions up to 4000 chars and trims history to last 4 messages', () => {
  const longQuestion = 'اشرح تطور العمارة الجنائزية في مصر القديمة '.repeat(50);
  assert.ok(longQuestion.length > 1500 && longQuestion.length <= MAX_PROMPT_LENGTH);

  const history = Array.from({ length: 8 }, (_, idx) => ({
    role: (idx % 2 === 0 ? 'user' : 'model') as 'user' | 'model',
    text: `Turn ${idx}`,
  }));

  const res = validateHistorianRequest({
    prompt: longQuestion,
    mode: 'academic',
    lang: 'ar',
    stream: true,
    history,
  });

  assert.equal(res.ok, true);
  assert.equal(res.value?.history?.length, 4);
  assert.equal(res.value?.history?.[0].text, 'Turn 4');
});
