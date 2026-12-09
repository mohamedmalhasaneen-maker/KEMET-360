import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_IMAGE_BYTES,
  MAX_PROMPT_LENGTH,
  validateHistorianRequest,
  validateImagePayload,
} from './historianValidation';

test('validateHistorianRequest accepts valid bilingual prompt', () => {
  const res = validateHistorianRequest({
    prompt: 'ما هي أهمية حجر رشيد؟',
    mode: 'academic',
    lang: 'ar',
  });
  assert.equal(res.ok, true);
  assert.equal(res.value?.mode, 'academic');
  assert.equal(res.value?.lang, 'ar');
});

test('validateHistorianRequest rejects empty prompt without image and oversized prompts', () => {
  const empty = validateHistorianRequest({ prompt: '   ', mode: 'simple', lang: 'en' });
  assert.equal(empty.ok, false);

  const tooLong = validateHistorianRequest({
    prompt: 'a'.repeat(MAX_PROMPT_LENGTH + 1),
    mode: 'simple',
    lang: 'en',
  });
  assert.equal(tooLong.ok, false);
});

test('validateImagePayload enforces MIME allowlist and size limits', () => {
  const badMime = validateImagePayload({
    mimeType: 'image/svg+xml',
    data: 'AAAA',
  });
  assert.equal(badMime.ok, false);

  const validImg = validateImagePayload({
    mimeType: 'image/png',
    data: Buffer.from('hello-png').toString('base64'),
  });
  assert.equal(validImg.ok, true);

  const oversized = validateImagePayload({
    mimeType: 'image/jpeg',
    data: 'A'.repeat(Math.ceil((MAX_IMAGE_BYTES * 4) / 3) + 100),
  });
  assert.equal(oversized.ok, false);
});
