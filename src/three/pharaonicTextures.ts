import * as THREE from 'three';
import type { ResolvedQualityTier } from './modelRegistry';

export interface PbrTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.DataTexture;
}

/**
 * Generates a linear tangent-space normal map and roughness map from a scalar heightfield [0..1].
 */
function buildNormalAndRoughnessFromHeight(
  heightField: Float32Array,
  size: number,
  normalStrength: number,
  minRough: number,
  maxRough: number,
  repeat = 1,
): { normalMap: THREE.DataTexture; roughnessMap: THREE.DataTexture } {
  const normalData = new Uint8Array(size * size * 4);
  const roughData = new Uint8Array(size * size * 4);

  const sampleH = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightField[wy * size + wx];
  };

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const idx = (y * size + x) * 4;
      const hL = sampleH(x - 1, y);
      const hR = sampleH(x + 1, y);
      const hU = sampleH(x, y - 1);
      const hD = sampleH(x, y + 1);

      const dx = (hR - hL) * normalStrength;
      const dy = (hD - hU) * normalStrength;
      const dz = 1.0;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      normalData[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      normalData[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      normalData[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      normalData[idx + 3] = 255;

      const h = sampleH(x, y);
      // Recessed joints/grooves are rougher; raised stone is slightly smoother
      const rVal = Math.round(
        THREE.MathUtils.clamp(THREE.MathUtils.lerp(maxRough, minRough, h), 0, 1) * 255,
      );
      roughData[idx] = rVal;
      roughData[idx + 1] = rVal;
      roughData[idx + 2] = rVal;
      roughData[idx + 3] = 255;
    }
  }

  const normalMap = new THREE.DataTexture(normalData, size, size, THREE.RGBAFormat);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeat, repeat);
  normalMap.needsUpdate = true;

  const roughnessMap = new THREE.DataTexture(roughData, size, size, THREE.RGBAFormat);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeat, repeat);
  roughnessMap.needsUpdate = true;

  return { normalMap, roughnessMap };
}

export function createSandstonePbrTextures(
  tier: ResolvedQualityTier,
  maxAniso: number,
): PbrTextureSet {
  const size = tier === 'high' ? 512 : 256;
  const heightField = new Float32Array(size * size);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Fill heightfield with sedimentary stone strata + masonry joints + incised registers
  for (let y = 0; y < size; y += 1) {
    const ny = y / size;
    const strata = Math.sin(ny * Math.PI * 26) * 0.08 + Math.cos(ny * Math.PI * 7) * 0.05;
    const rowBand = Math.floor(ny * 6);
    const inRow = (ny * 6) % 1;
    const jointH = inRow < 0.045 || inRow > 0.955 ? -0.35 : 0;

    for (let x = 0; x < size; x += 1) {
      const nx = x / size;
      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const grain = (hash - Math.floor(hash) - 0.5) * 0.14;
      const colShift = (rowBand % 2) * 0.5;
      const inCol = ((nx * 4 + colShift) % 1 + 1) % 1;
      const jointV = inCol < 0.03 ? -0.32 : 0;

      // Subtle carved hieroglyphic register groove
      const inGlyphGroove =
        inRow > 0.25 && inRow < 0.72 && Math.sin(nx * Math.PI * 24) > 0.65 ? -0.18 : 0;

      heightField[y * size + x] = THREE.MathUtils.clamp(
        0.58 + strata + grain + jointH + jointV + inGlyphGroove,
        0,
        1,
      );
    }
  }

  if (ctx) {
    const img = ctx.createImageData(size, size);
    for (let i = 0; i < size * size; i += 1) {
      const h = heightField[i];
      const idx = i * 4;
      img.data[idx] = Math.round(115 + h * 76); // Warm ochre/sandstone R
      img.data[idx + 1] = Math.round(86 + h * 62); // G
      img.data[idx + 2] = Math.round(54 + h * 44); // B
      img.data[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);

    // Paint subtle gold pigment trace inside incised register dividers
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.24)';
    ctx.lineWidth = Math.max(1, size / 256);
    for (let row = 1; row < 6; row += 1) {
      const ry = (row / 6) * size;
      ctx.beginPath();
      ctx.moveTo(0, ry + size * 0.03);
      ctx.lineTo(size, ry + size * 0.03);
      ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAniso;

  const { normalMap, roughnessMap } = buildNormalAndRoughnessFromHeight(
    heightField,
    size,
    2.4,
    0.72,
    0.95,
    1,
  );
  normalMap.anisotropy = maxAniso;

  return { map, normalMap, roughnessMap };
}

export function createGranitePbrTextures(
  tier: ResolvedQualityTier,
  maxAniso: number,
): PbrTextureSet {
  const size = tier === 'high' ? 256 : 128;
  const heightField = new Float32Array(size * size);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const hash = Math.sin(x * 19.31 + y * 41.73) * 19432.12;
        const crystal = hash - Math.floor(hash);
        heightField[y * size + x] = 0.4 + crystal * 0.4;
        const idx = (y * size + x) * 4;
        // Aswan rose/terracotta granite with dark biotite speckles
        if (crystal > 0.78) {
          img.data[idx] = 52;
          img.data[idx + 1] = 36;
          img.data[idx + 2] = 34;
        } else {
          img.data[idx] = Math.round(118 + crystal * 56);
          img.data[idx + 1] = Math.round(72 + crystal * 36);
          img.data[idx + 2] = Math.round(58 + crystal * 30);
        }
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAniso;

  const { normalMap, roughnessMap } = buildNormalAndRoughnessFromHeight(
    heightField,
    size,
    1.8,
    0.52,
    0.82,
    1,
  );

  return { map, normalMap, roughnessMap };
}

export function createDesertSandPbrTextures(
  tier: ResolvedQualityTier,
  maxAniso: number,
): PbrTextureSet {
  const size = tier === 'high' ? 512 : 256;
  const repeat = 16;
  const heightField = new Float32Array(size * size);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  for (let y = 0; y < size; y += 1) {
    const ny = y / size;
    for (let x = 0; x < size; x += 1) {
      const nx = x / size;
      const ripple =
        Math.sin((ny + Math.sin(nx * Math.PI * 4) * 0.04) * Math.PI * 24) * 0.5 + 0.5;
      const hash = Math.sin(x * 7.13 + y * 53.9) * 32145.67;
      const sparkle = (hash - Math.floor(hash) - 0.5) * 0.14;
      heightField[y * size + x] = THREE.MathUtils.clamp(0.25 + ripple * 0.58 + sparkle, 0, 1);
    }
  }

  if (ctx) {
    const img = ctx.createImageData(size, size);
    for (let i = 0; i < size * size; i += 1) {
      const h = heightField[i];
      const idx = i * 4;
      img.data[idx] = Math.round(142 + h * 74);
      img.data[idx + 1] = Math.round(104 + h * 58);
      img.data[idx + 2] = Math.round(62 + h * 38);
      img.data[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeat, repeat);
  map.anisotropy = maxAniso;

  const { normalMap, roughnessMap } = buildNormalAndRoughnessFromHeight(
    heightField,
    size,
    2.6,
    0.85,
    0.98,
    repeat,
  );
  normalMap.anisotropy = maxAniso;

  return { map, normalMap, roughnessMap };
}

export function createGlowingGlyphWallTexture(
  glyphs: string[],
  tintHex: string,
  maxAniso: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 1024);

    const frameGrad = ctx.createLinearGradient(0, 0, 0, 1024);
    frameGrad.addColorStop(0, 'rgba(212, 175, 55, 0)');
    frameGrad.addColorStop(0.15, 'rgba(212, 175, 55, 0.18)');
    frameGrad.addColorStop(0.5, 'rgba(212, 175, 55, 0.28)');
    frameGrad.addColorStop(0.85, 'rgba(212, 175, 55, 0.18)');
    frameGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');

    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 40, 172, 944);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '72px "Noto Sans Egyptian Hieroglyphs", "Segoe UI Historic", serif';
    ctx.shadowColor = tintHex;
    ctx.shadowBlur = 18;
    ctx.fillStyle = tintHex;

    glyphs.forEach((g, idx) => {
      ctx.fillText(g, 128, 135 + idx * 145);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

export function createParticleSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 244, 200, 1)');
    grad.addColorStop(0.35, 'rgba(229, 193, 88, 0.72)');
    grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
