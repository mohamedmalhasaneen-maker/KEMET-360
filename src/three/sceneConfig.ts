import * as THREE from 'three';
import type { PageId } from '../types';
import type { QualityTier, ResolvedQualityTier } from './modelRegistry';

export interface PageScenePreset {
  keyHex: number;
  sanctuaryHex: number;
  fogHex: number;
  horizonHex: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
}

export const PAGE_SCENE_PRESETS: Record<PageId, PageScenePreset> = {
  home: {
    keyHex: 0xffcc70,
    sanctuaryHex: 0xf59e0b,
    fogHex: 0x16110e,
    horizonHex: 0x7c431e,
    camPos: [0, 3.65, 19.2],
    lookAt: [0, 3.85, -22],
  },
  museum: {
    keyHex: 0xffd78a,
    sanctuaryHex: 0xe5c158,
    fogHex: 0x121016,
    horizonHex: 0x5f3820,
    camPos: [-1.1, 3.9, 14.5],
    lookAt: [0.4, 4.1, -24],
  },
  hieroglyphs: {
    keyHex: 0xffe09c,
    sanctuaryHex: 0x2dd4bf,
    fogHex: 0x0c1322,
    horizonHex: 0x234078,
    camPos: [1.35, 3.4, 12.2],
    lookAt: [-0.8, 4.2, -16],
  },
  historian: {
    keyHex: 0xf6c979,
    sanctuaryHex: 0x3b82f6,
    fogHex: 0x0c1220,
    horizonHex: 0x1e3a8a,
    camPos: [0, 5.1, 16.5],
    lookAt: [0, 3.9, -26],
  },
  academy: {
    keyHex: 0xffd27d,
    sanctuaryHex: 0xd4af37,
    fogHex: 0x141114,
    horizonHex: 0x623b1c,
    camPos: [-1.45, 3.55, 15.8],
    lookAt: [0.6, 3.95, -22],
  },
  timeline: {
    keyHex: 0xffd07a,
    sanctuaryHex: 0xd4af37,
    fogHex: 0x131116,
    horizonHex: 0x5b371e,
    camPos: [1.5, 4.35, 17.5],
    lookAt: [-0.5, 3.8, -25],
  },
  kings: {
    keyHex: 0xffda8b,
    sanctuaryHex: 0xf59e0b,
    fogHex: 0x16110d,
    horizonHex: 0x733f1b,
    camPos: [0, 3.15, 11.4],
    lookAt: [0, 3.6, -18],
  },
  map: {
    keyHex: 0xf4cf84,
    sanctuaryHex: 0x14b8a6,
    fogHex: 0x0d151d,
    horizonHex: 0x25495e,
    camPos: [0.6, 6.4, 20.5],
    lookAt: [-0.6, 2.8, -32],
  },
  quest: {
    keyHex: 0xffca63,
    sanctuaryHex: 0xf59e0b,
    fogHex: 0x17100c,
    horizonHex: 0x7e4219,
    camPos: [-1.2, 3.35, 13.0],
    lookAt: [0.3, 4.0, -24],
  },
  discover: {
    keyHex: 0xffd682,
    sanctuaryHex: 0xf59e0b,
    fogHex: 0x16120e,
    horizonHex: 0x74411e,
    camPos: [1.4, 4.8, 19.0],
    lookAt: [-0.4, 3.6, -28],
  },
  galleries: {
    keyHex: 0xffd88c,
    sanctuaryHex: 0xd4af37,
    fogHex: 0x121015,
    horizonHex: 0x5c3721,
    camPos: [-0.9, 3.7, 15.2],
    lookAt: [0.2, 4.1, -22],
  },
  'images-library': {
    keyHex: 0xf7d086,
    sanctuaryHex: 0x38bdf8,
    fogHex: 0x0e131d,
    horizonHex: 0x27406b,
    camPos: [1.1, 4.1, 17.0],
    lookAt: [-0.2, 3.9, -24],
  },
};

export function detectIsSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param));
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function resolveQualityTier(
  preference: QualityTier,
  isSoftwareGl: boolean,
): ResolvedQualityTier {
  if (preference !== 'auto') return preference;
  if (isSoftwareGl) return 'lite';

  try {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) return 'lite';
    if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return 'lite';
    if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return 'lite';

    const isNarrowOrTouch = window.innerWidth < 900;
    if (
      isNarrowOrTouch ||
      (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4) ||
      (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4)
    ) {
      return 'balanced';
    }
  } catch {
    return 'balanced';
  }

  return 'high';
}

/**
 * Prevents the camera from ever penetrating temple columns (x = ±6.4),
 * guardian statues (z = -15), obelisks (z = -28), pylon (z = -34), or stone causeway floor.
 */
export function clampCameraToSafeBounds(vec: THREE.Vector3): THREE.Vector3 {
  vec.x = THREE.MathUtils.clamp(vec.x, -4.1, 4.1);
  vec.y = THREE.MathUtils.clamp(vec.y, 1.8, 9.6);
  vec.z = THREE.MathUtils.clamp(vec.z, -10.5, 22.5);
  return vec;
}
