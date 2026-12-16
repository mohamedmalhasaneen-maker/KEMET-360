import * as THREE from 'three';
import type { ResolvedQualityTier } from './modelRegistry';
import {
  createDesertSandPbrTextures,
  createGranitePbrTextures,
  createSandstonePbrTextures,
} from './pharaonicTextures';

export interface PharaonicMaterialPool {
  sandstone: THREE.MeshStandardMaterial;
  granite: THREE.MeshStandardMaterial;
  obsidian: THREE.MeshStandardMaterial;
  gold: THREE.MeshPhysicalMaterial;
  lapis: THREE.MeshStandardMaterial;
  ember: THREE.MeshStandardMaterial;
  desertGround: THREE.MeshStandardMaterial;
  getBySlotName: (slotName: string) => THREE.Material;
  dispose: () => void;
}

export function createPharaonicMaterialPool(
  tier: ResolvedQualityTier,
  isSoftwareGl: boolean,
  maxAniso: number,
): PharaonicMaterialPool {
  const sandstoneTex = createSandstonePbrTextures(tier, maxAniso);
  const graniteTex = createGranitePbrTextures(tier, maxAniso);
  const desertTex = createDesertSandPbrTextures(tier, maxAniso);

  const sandstone = new THREE.MeshStandardMaterial({
    name: 'sandstone',
    color: 0xf4e4cb,
    map: sandstoneTex.map,
    normalMap: sandstoneTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: sandstoneTex.roughnessMap,
    roughness: 0.92,
    metalness: 0.04,
  });

  const granite = new THREE.MeshStandardMaterial({
    name: 'granite',
    color: 0xd4a58c,
    map: graniteTex.map,
    normalMap: graniteTex.normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: graniteTex.roughnessMap,
    roughness: 0.78,
    metalness: 0.12,
  });

  const obsidian = new THREE.MeshStandardMaterial({
    name: 'obsidian',
    color: 0x161b26,
    roughness: 0.34,
    metalness: 0.36,
  });

  const gold = new THREE.MeshPhysicalMaterial({
    name: 'gold',
    color: 0xe8c55a,
    roughness: 0.18,
    metalness: 0.92,
    clearcoat: isSoftwareGl ? 0 : 0.38,
    clearcoatRoughness: 0.16,
    anisotropy: isSoftwareGl ? 0 : 0.5,
  });

  const lapis = new THREE.MeshStandardMaterial({
    name: 'lapis',
    color: 0x1e40af,
    roughness: 0.32,
    metalness: 0.25,
  });

  const ember = new THREE.MeshStandardMaterial({
    name: 'ember',
    color: 0xffa940,
    emissive: new THREE.Color(0xff7a18),
    emissiveIntensity: 2.1,
    roughness: 0.38,
    metalness: 0.04,
  });

  const desertGround = new THREE.MeshStandardMaterial({
    name: 'desertGround',
    color: 0xe6c89c,
    map: desertTex.map,
    normalMap: desertTex.normalMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughnessMap: desertTex.roughnessMap,
    roughness: 0.96,
    metalness: 0.02,
  });

  const getBySlotName = (slotName: string): THREE.Material => {
    const key = slotName.toLowerCase();
    if (key.includes('gold')) return gold;
    if (key.includes('lapis')) return lapis;
    if (key.includes('obsidian')) return obsidian;
    if (key.includes('granite')) return granite;
    if (key.includes('ember')) return ember;
    return sandstone;
  };

  const dispose = () => {
    [
      sandstoneTex.map,
      sandstoneTex.normalMap,
      sandstoneTex.roughnessMap,
      graniteTex.map,
      graniteTex.normalMap,
      graniteTex.roughnessMap,
      desertTex.map,
      desertTex.normalMap,
      desertTex.roughnessMap,
    ].forEach((t) => t.dispose());
    [sandstone, granite, obsidian, gold, lapis, ember, desertGround].forEach((m) => m.dispose());
  };

  return {
    sandstone,
    granite,
    obsidian,
    gold,
    lapis,
    ember,
    desertGround,
    getBySlotName,
    dispose,
  };
}
