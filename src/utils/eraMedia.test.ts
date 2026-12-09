import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  clampZoomScale,
  getEraAllPhotos,
  stepGalleryIndex,
  validateEraMediaIntegrity,
} from './eraMedia';
import { ERAS } from '../data/eras';

test('clampZoomScale keeps zoom within 1x to 3x range', () => {
  assert.equal(clampZoomScale(0.5), 1);
  assert.equal(clampZoomScale(1.75), 1.75);
  assert.equal(clampZoomScale(4.5), 3);
  assert.equal(clampZoomScale(Number.NaN), 1);
});

test('stepGalleryIndex wraps cleanly across gallery bounds', () => {
  assert.equal(stepGalleryIndex(0, -1, 6), 5);
  assert.equal(stepGalleryIndex(5, 1, 6), 0);
  assert.equal(stepGalleryIndex(2, 1, 6), 3);
  assert.equal(stepGalleryIndex(0, 1, 0), 0);
});

test('all 13 historical eras pass real Wikimedia photo & metadata integrity validation', () => {
  assert.equal(ERAS.length, 13);
  const issues = validateEraMediaIntegrity(ERAS);
  assert.deepEqual(issues, []);
});

test('every photo referenced by ERAS exists as a real local JPEG in public/era-photos', () => {
  for (const era of ERAS) {
    const photos = getEraAllPhotos(era);
    assert.ok(photos.length >= 5, `${era.id} should have at least 5 verified photos`);
    for (const photo of photos) {
      const filePath = path.join(process.cwd(), 'public', photo.src.replace(/^\//, ''));
      assert.ok(fs.existsSync(filePath), `Missing file on disk: ${filePath}`);
      const stat = fs.statSync(filePath);
      assert.ok(stat.size > 5000, `File too small to be valid photo: ${filePath}`);
    }
  }
});
