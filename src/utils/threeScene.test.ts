import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { PHARAONIC_MODEL_REGISTRY } from '../three/modelRegistry';
import { clampCameraToSafeBounds, PAGE_SCENE_PRESETS } from '../three/sceneConfig';
import { ALL_NAV } from '../i18n/translations';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

test('all registered GLB models and LOD variants exist on disk with valid binary glTF header', () => {
  for (const model of PHARAONIC_MODEL_REGISTRY) {
    const urls = model.lod1Url ? [model.url, model.lod1Url] : [model.url];
    for (const url of urls) {
      const fullPath = path.join(PUBLIC_DIR, url.replace(/^\//, ''));
      assert.equal(fs.existsSync(fullPath), true, `Missing GLB asset: ${url}`);
      const buf = fs.readFileSync(fullPath);
      assert.ok(buf.byteLength > 512, `GLB too small: ${url}`);
      // Check standard glTF binary header "glTF"
      assert.equal(buf.subarray(0, 4).toString('ascii'), 'glTF', `Invalid GLB magic header: ${url}`);
    }
  }
});

test('self-hosted Draco decoder binaries exist in public/draco/', () => {
  const required = ['draco_decoder.js', 'draco_decoder.wasm', 'draco_wasm_wrapper.js'];
  for (const file of required) {
    const p = path.join(PUBLIC_DIR, 'draco', file);
    assert.equal(fs.existsSync(p), true, `Missing Draco asset: ${file}`);
  }
});

test('clampCameraToSafeBounds stops camera from colliding with columns, statues, pylon, or ground', () => {
  const vec = new THREE.Vector3(12, 0.1, -30);
  clampCameraToSafeBounds(vec);
  assert.ok(vec.x <= 4.1 && vec.x >= -4.1, 'X must remain inside temple aisle');
  assert.ok(vec.y >= 1.8 && vec.y <= 9.6, 'Y must remain above causeway floor');
  assert.ok(vec.z >= -10.5 && vec.z <= 22.5, 'Z must stay clear of statues, obelisks, and pylon');
});

test('every PageId in navigation and home has a dedicated 3D camera waypoint & atmosphere preset', () => {
  assert.ok(PAGE_SCENE_PRESETS.home, 'Missing home preset');
  for (const nav of ALL_NAV) {
    const preset = PAGE_SCENE_PRESETS[nav.id];
    assert.ok(preset, `Missing 3D scene preset for page: ${nav.id}`);
    assert.equal(preset.camPos.length, 3);
    assert.equal(preset.lookAt.length, 3);
  }
});
