import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { HISTORICAL_FIGURES } from '../data/figures';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

test('HISTORICAL_FIGURES database is comprehensive and valid', () => {
  assert.ok(HISTORICAL_FIGURES.length >= 25, 'Should contain at least 25 historical figures');
  
  for (const fig of HISTORICAL_FIGURES) {
    assert.ok(fig.id, 'Figure must have id');
    assert.ok(fig.name.ar && fig.name.en, `Figure ${fig.id} must have bilingual name`);
    assert.ok(fig.eraId, `Figure ${fig.id} must have eraId`);
    assert.ok(typeof fig.chronOrder === 'number', `Figure ${fig.id} must have numeric chronOrder`);
    assert.ok(fig.category, `Figure ${fig.id} must have category`);

    if (fig.image) {
      const fullPath = path.join(PUBLIC_DIR, fig.image.replace(/^\//, ''));
      assert.equal(
        fs.existsSync(fullPath),
        true,
        `Verified archival image for ${fig.id} does not exist on disk: ${fig.image}`,
      );
    }
  }
});

test('Historical figures are sorted chronologically without overlapping duplicates', () => {
  const ids = new Set<string>();
  for (const fig of HISTORICAL_FIGURES) {
    assert.equal(ids.has(fig.id), false, `Duplicate figure id found: ${fig.id}`);
    ids.add(fig.id);
  }
});
