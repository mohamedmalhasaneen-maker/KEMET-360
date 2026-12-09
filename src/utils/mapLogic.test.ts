import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  computeHaversineKm,
  EGYPT_BOUNDS,
  filterSites,
  formatCoordinates,
  getRouteGeometry,
  isWithinEgyptCoordinates,
} from './mapLogic';
import { ARCHAEOLOGICAL_SITES, GEOGRAPHIC_ROUTES } from '../data/sites';
import { ERAS } from '../data/eras';

const REQUIRED_SITE_IDS = [
  'giza-pyramids',
  'great-sphinx',
  'saqqara',
  'dahshur',
  'gem',
  'egyptian-museum-tahrir',
  'luxor-temple',
  'karnak-temple',
  'valley-of-the-kings',
  'hatshepsut-temple',
  'edfu-temple',
  'kom-ombo-temple',
  'abu-simbel',
  'philae-temple',
  'citadel-saladin',
  'bibliotheca-alexandrina',
];

test('all 16 requested monuments + existing sites exist with valid Egypt WGS84 coordinates and era links', () => {
  const byId = new Map(ARCHAEOLOGICAL_SITES.map((s) => [s.id, s]));
  const eraIds = new Set(ERAS.map((e) => e.id));

  for (const id of REQUIRED_SITE_IDS) {
    assert.ok(byId.has(id), `Missing required archaeological site: ${id}`);
  }

  for (const site of ARCHAEOLOGICAL_SITES) {
    assert.ok(
      isWithinEgyptCoordinates(site.lat, site.lng),
      `${site.id} coordinates out of Egypt range: ${site.lat}, ${site.lng}`,
    );
    assert.ok(eraIds.has(site.eraId), `${site.id} links to unknown eraId: ${site.eraId}`);
    assert.ok(site.image, `${site.id} should reference a verified photo`);
    const diskPath = path.join(
      process.cwd(),
      site.image.startsWith('/src/') ? '' : 'public',
      site.image.replace(/^\//, ''),
    );
    assert.ok(fs.existsSync(diskPath), `Missing image file for ${site.id}: ${diskPath}`);
  }
});

test('EGYPT_BOUNDS frames Egypt from Abu Simbel in the south to Alexandria in the north and Sinai in the east', () => {
  const [[minLat, minLng], [maxLat, maxLng]] = EGYPT_BOUNDS;
  for (const site of ARCHAEOLOGICAL_SITES) {
    assert.ok(site.lat >= minLat && site.lat <= maxLat, `${site.id} latitude outside default Egypt view`);
    assert.ok(site.lng >= minLng && site.lng <= maxLng, `${site.id} longitude outside default Egypt view`);
  }
});

test('filterSites filters accurately by search, eraId, governorate, and category', () => {
  const oldKingdom = filterSites(ARCHAEOLOGICAL_SITES, { eraId: 'old-kingdom' });
  assert.ok(oldKingdom.some((s) => s.id === 'giza-pyramids'));
  assert.ok(oldKingdom.some((s) => s.id === 'dahshur'));
  assert.ok(!oldKingdom.some((s) => s.id === 'abu-simbel'));

  const aswanTemples = filterSites(ARCHAEOLOGICAL_SITES, {
    governorate: 'aswan',
    category: 'temples',
  });
  assert.deepEqual(
    aswanTemples.map((s) => s.id).sort(),
    ['abu-simbel', 'edfu-temple', 'kom-ombo-temple', 'philae-temple'],
  );

  const searchSphinx = filterSites(ARCHAEOLOGICAL_SITES, { search: 'أبو الهول' });
  assert.ok(searchSphinx.some((s) => s.id === 'great-sphinx'));
});

test('geographic routes resolve real site coordinates and positive haversine distances', () => {
  assert.ok(GEOGRAPHIC_ROUTES.length >= 3);
  for (const route of GEOGRAPHIC_ROUTES) {
    const geom = getRouteGeometry(route, ARCHAEOLOGICAL_SITES);
    assert.equal(geom.resolvedSites.length, route.siteIds.length);
    assert.ok(geom.totalKm > 5, `${route.id} should have realistic route distance`);
  }
  const gizaToLuxor = computeHaversineKm(29.9792, 31.1342, 25.6995, 32.6391);
  assert.ok(gizaToLuxor > 450 && gizaToLuxor < 550);
  assert.match(formatCoordinates(29.9792, 31.1342, 'en'), /29\.9792.*N.*31\.1342.*E/);
});
