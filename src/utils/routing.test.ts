import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_NAV } from '../i18n/translations';

test('every navigation item in ALL_NAV is explicitly handled in App.tsx renderPage', () => {
  const appPath = path.resolve(process.cwd(), 'src/App.tsx');
  const appSource = fs.readFileSync(appPath, 'utf8');
  for (const item of ALL_NAV) {
    assert.ok(
      appSource.includes(`case '${item.id}':`),
      `App.tsx renderPage() must handle case '${item.id}'`,
    );
  }
});

test('MuseumPage keeps official Matterport URL and all referenced local photos exist in public/', () => {
  const museumPagePath = path.resolve(process.cwd(), 'src/pages/MuseumPage.tsx');
  const museumSource = fs.readFileSync(museumPagePath, 'utf8');

  assert.ok(
    museumSource.includes('https://my.matterport.com/show/?m=85n8j312Ur4'),
    'MuseumPage must preserve official Matterport tour URL',
  );

  const srcMatches = museumSource.matchAll(/src:\s*'(\/[^']+)'/g);
  const checkedPaths: string[] = [];
  for (const match of srcMatches) {
    const relPath = match[1].replace(/^\//, '');
    const absPath = path.resolve(process.cwd(), 'public', relPath);
    assert.ok(fs.existsSync(absPath), `Missing image asset referenced in MuseumPage: public/${relPath}`);
    checkedPaths.push(relPath);
  }
  assert.ok(checkedPaths.length >= 8, `Expected at least 8 verified local photos, found ${checkedPaths.length}`);
});
