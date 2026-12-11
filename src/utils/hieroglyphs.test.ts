import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  HIEROGLYPH_LEVELS,
  HIEROGLYPH_SIGNS,
  REAL_INSCRIPTIONS,
  WRITING_LAB_PRESETS,
} from '../data/hieroglyphs';
import { validateHieroglyphAssistRequest } from './hieroglyphValidation';

function assertPublicPhotoExists(src: string) {
  const rel = src.replace(/^\//, '');
  const abs = path.resolve(process.cwd(), 'public', rel);
  assert.ok(fs.existsSync(abs), `Missing public photo asset: public/${rel}`);
}

test('Hieroglyphs dictionary, curriculum, and inscriptions reference valid local photos', () => {
  assert.ok(HIEROGLYPH_SIGNS.length >= 25, 'Dictionary should have >= 25 verified signs');
  for (const sign of HIEROGLYPH_SIGNS) {
    assertPublicPhotoExists(sign.artifactPhoto);
    assert.ok(sign.gardinerCode.length >= 2);
    assert.ok(sign.source.length > 5);
  }

  for (const ins of REAL_INSCRIPTIONS) {
    assertPublicPhotoExists(ins.photo);
    assert.ok(ins.transliteration.length > 0);
    assert.ok(ins.source.length > 5);
  }

  assert.equal(HIEROGLYPH_LEVELS.length, 4, 'Curriculum must have 4 progressive levels');
  const seenKinds = new Set<string>();

  for (const lvl of HIEROGLYPH_LEVELS) {
    assertPublicPhotoExists(lvl.coverPhoto);
    assert.ok(lvl.lessons.length >= 2);
    assert.ok(lvl.finalExam.length >= 4);

    for (const q of lvl.finalExam) {
      seenKinds.add(q.kind);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.ar.length);
      assert.equal(q.options.ar.length, q.options.en.length);
    }

    for (const lesson of lvl.lessons) {
      assertPublicPhotoExists(lesson.artifactPhoto);
      assert.ok(lesson.sources.length >= 1);
      assert.ok(lesson.quiz.length >= 2);
      for (const q of lesson.quiz) {
        seenKinds.add(q.kind);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.ar.length);
      }
    }
  }

  for (const kind of ['meaning', 'phonetic', 'sign-type', 'complete-word', 'inscription-analysis']) {
    assert.ok(seenKinds.has(kind), `Expected quiz question kind '${kind}' in curriculum`);
  }

  for (const preset of WRITING_LAB_PRESETS) {
    for (const sid of preset.signIds) {
      assert.ok(
        HIEROGLYPH_SIGNS.some((s) => s.id === sid),
        `Preset '${preset.id}' references missing sign id '${sid}'`,
      );
    }
  }
});

test('validateHieroglyphAssistRequest handles valid and invalid payloads properly', () => {
  const emptyResult = validateHieroglyphAssistRequest({ prompt: '   ', lang: 'ar' });
  assert.equal(emptyResult.ok, false);

  const tooLong = validateHieroglyphAssistRequest({ prompt: 'a'.repeat(2000), lang: 'en' });
  assert.equal(tooLong.ok, false);

  const validSignsOnly = validateHieroglyphAssistRequest({
    prompt: '',
    lang: 'ar',
    direction: 'rtl',
    signs: [{ gardinerCode: 'S34', glyph: '𓋹', transliteration: 'ꜥnḫ' }],
  });
  assert.equal(validSignsOnly.ok, true);
  assert.equal(validSignsOnly.value?.signs?.length, 1);

  const validQuery = validateHieroglyphAssistRequest({
    prompt: 'ما معنى علامة عنخ 𓋹؟',
    lang: 'ar',
    mode: 'scholarly',
  });
  assert.equal(validQuery.ok, true);
  assert.equal(validQuery.value?.mode, 'scholarly');
});
