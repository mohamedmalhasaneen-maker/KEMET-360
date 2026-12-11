// Generates real binary .glb 3D Pharaonic architectural models into /public/models/
// Run via: npx tsx scripts/generatePharaonicGlbs.ts

(globalThis as unknown as { FileReader: unknown }).FileReader = class {
  result: ArrayBuffer | null = null;
  onloadend: ((ev: { target: unknown }) => void) | null = null;
  onerror: ((err: unknown) => void) | null = null;
  readAsArrayBuffer(blob: Blob) {
    blob
      .arrayBuffer()
      .then((ab) => {
        this.result = ab;
        this.onloadend?.({ target: this });
      })
      .catch((err) => {
        this.onerror?.(err);
      });
  }
};

import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const OUT_DIR = path.resolve(process.cwd(), 'public/models');

// Named placeholder PBR materials embedded in GLB and upgraded at runtime with Canvas PBR maps
const MAT_SANDSTONE = new THREE.MeshStandardMaterial({
  name: 'sandstone',
  color: 0xc29e6c,
  roughness: 0.85,
  metalness: 0.04,
});
const MAT_GRANITE = new THREE.MeshStandardMaterial({
  name: 'granite',
  color: 0x7a4b3a,
  roughness: 0.68,
  metalness: 0.1,
});
const MAT_OBSIDIAN = new THREE.MeshStandardMaterial({
  name: 'obsidian',
  color: 0x161b26,
  roughness: 0.34,
  metalness: 0.36,
});
const MAT_GOLD = new THREE.MeshStandardMaterial({
  name: 'gold',
  color: 0xe5c158,
  roughness: 0.2,
  metalness: 0.92,
});
const MAT_LAPIS = new THREE.MeshStandardMaterial({
  name: 'lapis',
  color: 0x1d4ed8,
  roughness: 0.32,
  metalness: 0.25,
});
const MAT_EMBER = new THREE.MeshStandardMaterial({
  name: 'ember',
  color: 0xff9a2e,
  emissive: new THREE.Color(0xff6b00),
  emissiveIntensity: 1.8,
  roughness: 0.4,
  metalness: 0.05,
});

function normalizePart(
  geo: THREE.BufferGeometry,
  tx = 0,
  ty = 0,
  tz = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  const mat = new THREE.Matrix4().compose(
    new THREE.Vector3(tx, ty, tz),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );
  g.applyMatrix4(mat);
  if (!g.attributes.normal) {
    g.computeVertexNormals();
  }
  if (!g.attributes.uv) {
    const count = g.attributes.position.count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  // Keep only consistent attributes so mergeGeometries never fails
  for (const key of Object.keys(g.attributes)) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') {
      g.deleteAttribute(key);
    }
  }
  geo.dispose();
  return g;
}

function addMergedSlot(
  group: THREE.Group,
  slotName: string,
  parts: THREE.BufferGeometry[],
  material: THREE.Material,
) {
  if (parts.length === 0) return;
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  if (!merged) return;
  const mesh = new THREE.Mesh(merged, material);
  mesh.name = slotName;
  group.add(mesh);
}

function buildTemplePylon(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'TemplePylon';

  const sandstoneParts: THREE.BufferGeometry[] = [];
  const goldParts: THREE.BufferGeometry[] = [];
  const lapisParts: THREE.BufferGeometry[] = [];
  const obsidianParts: THREE.BufferGeometry[] = [];

  // Battered Pylon Tower profile (extruded)
  const towerShape = new THREE.Shape();
  towerShape.moveTo(-4.6, 0);
  towerShape.lineTo(4.6, 0);
  towerShape.lineTo(3.65, 13.8);
  towerShape.lineTo(-3.65, 13.8);
  towerShape.closePath();

  const makeTower = (xPos: number) => {
    const tGeo = new THREE.ExtrudeGeometry(towerShape, {
      depth: 3.6,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.16,
      bevelSegments: 2,
    });
    tGeo.translate(0, 0, -1.8);
    sandstoneParts.push(normalizePart(tGeo, xPos, 0, 0));

    // Flared cavetto cornice atop tower
    sandstoneParts.push(
      normalizePart(new THREE.BoxGeometry(7.9, 0.72, 4.35), xPos, 14.1, 0),
    );
    goldParts.push(
      normalizePart(new THREE.BoxGeometry(7.55, 0.18, 4.05), xPos, 13.68, 0),
    );

    // Flagstaff vertical niche recesses on front face (obsidian dark inlay)
    obsidianParts.push(
      normalizePart(new THREE.BoxGeometry(0.48, 8.6, 0.16), xPos - 1.5, 4.3, 1.92),
      normalizePart(new THREE.BoxGeometry(0.48, 8.6, 0.16), xPos + 1.5, 4.3, 1.92),
    );

    // Gold vertical corner torus moldings
    goldParts.push(
      normalizePart(new THREE.CylinderGeometry(0.11, 0.13, 13.5, 8), xPos - 4.05, 6.75, 1.88, 0, 0, -0.068),
      normalizePart(new THREE.CylinderGeometry(0.11, 0.13, 13.5, 8), xPos + 4.05, 6.75, 1.88, 0, 0, 0.068),
    );
  };

  makeTower(-6.5);
  makeTower(6.5);

  // Monumental Gateway Lintel + Door Jambs
  sandstoneParts.push(
    normalizePart(new THREE.BoxGeometry(6.9, 2.5, 3.0), 0, 9.3, 0),
    normalizePart(new THREE.BoxGeometry(1.15, 8.2, 2.95), -2.45, 4.1, 0),
    normalizePart(new THREE.BoxGeometry(1.15, 8.2, 2.95), 2.45, 4.1, 0),
  );
  goldParts.push(normalizePart(new THREE.BoxGeometry(7.45, 0.42, 3.35), 0, 10.7, 0));

  // Winged Solar Disc atop Gateway
  goldParts.push(
    normalizePart(new THREE.CylinderGeometry(0.58, 0.58, 0.34, 24), 0, 9.35, 1.56, Math.PI / 2),
    normalizePart(new THREE.TorusGeometry(0.68, 0.07, 8, 24), 0, 9.35, 1.68),
  );
  lapisParts.push(
    normalizePart(new THREE.BoxGeometry(2.7, 0.3, 0.18), -1.68, 9.35, 1.54, 0, 0, -0.05),
    normalizePart(new THREE.BoxGeometry(2.7, 0.3, 0.18), 1.68, 9.35, 1.54, 0, 0, 0.05),
  );
  goldParts.push(
    normalizePart(new THREE.BoxGeometry(2.55, 0.1, 0.2), -1.64, 9.52, 1.56, 0, 0, -0.05),
    normalizePart(new THREE.BoxGeometry(2.55, 0.1, 0.2), 1.64, 9.52, 1.56, 0, 0, 0.05),
  );

  addMergedSlot(group, 'sandstone', sandstoneParts, MAT_SANDSTONE);
  addMergedSlot(group, 'gold', goldParts, MAT_GOLD);
  addMergedSlot(group, 'lapis', lapisParts, MAT_LAPIS);
  addMergedSlot(group, 'obsidian', obsidianParts, MAT_OBSIDIAN);
  return group;
}

function buildPapyrusColumn(highDetail: boolean): THREE.Group {
  const group = new THREE.Group();
  group.name = highDetail ? 'PapyrusColumn_LOD0' : 'PapyrusColumn_LOD1';

  const radialSegs = highDetail ? 24 : 10;
  const ringSegs = highDetail ? 20 : 10;

  const sandstoneParts: THREE.BufferGeometry[] = [];
  const goldParts: THREE.BufferGeometry[] = [];
  const lapisParts: THREE.BufferGeometry[] = [];

  // Stepped Circular Plinth
  sandstoneParts.push(
    normalizePart(new THREE.CylinderGeometry(1.06, 1.22, 0.45, radialSegs), 0, 0.225, 0),
  );

  // Open Papyrus Umbel Shaft Profile via LatheGeometry
  const pts = [
    new THREE.Vector2(0.78, 0),
    new THREE.Vector2(0.86, 0.72),
    new THREE.Vector2(0.75, 4.85),
    new THREE.Vector2(0.64, 5.72),
    new THREE.Vector2(1.14, 6.52),
    new THREE.Vector2(1.06, 6.66),
    new THREE.Vector2(0, 6.66),
  ];
  sandstoneParts.push(normalizePart(new THREE.LatheGeometry(pts, radialSegs), 0, 0.45, 0));

  // Clustered papyrus reed flutes on LOD0
  if (highDetail) {
    for (let i = 0; i < 8; i += 1) {
      const ang = (i / 8) * Math.PI * 2;
      const rx = Math.cos(ang) * 0.73;
      const rz = Math.sin(ang) * 0.73;
      sandstoneParts.push(
        normalizePart(new THREE.CylinderGeometry(0.13, 0.16, 4.95, 8), rx, 3.3, rz),
      );
    }
  }

  // Abacus
  sandstoneParts.push(normalizePart(new THREE.BoxGeometry(1.68, 0.36, 1.68), 0, 7.28, 0));

  // Gold & Lapis Necking Bands
  goldParts.push(
    normalizePart(new THREE.TorusGeometry(0.69, 0.055, 8, ringSegs), 0, 6.14, 0, Math.PI / 2),
    normalizePart(new THREE.TorusGeometry(0.76, 0.045, 8, ringSegs), 0, 5.84, 0, Math.PI / 2),
  );
  lapisParts.push(
    normalizePart(new THREE.TorusGeometry(0.72, 0.048, 8, ringSegs), 0, 6.0, 0, Math.PI / 2),
  );

  addMergedSlot(group, 'sandstone', sandstoneParts, MAT_SANDSTONE);
  addMergedSlot(group, 'gold', goldParts, MAT_GOLD);
  addMergedSlot(group, 'lapis', lapisParts, MAT_LAPIS);
  return group;
}

function buildGuardianStatue(highDetail: boolean): THREE.Group {
  const group = new THREE.Group();
  group.name = highDetail ? 'GuardianStatue_LOD0' : 'GuardianStatue_LOD1';

  const segs = highDetail ? 18 : 10;
  const obsidianParts: THREE.BufferGeometry[] = [];
  const goldParts: THREE.BufferGeometry[] = [];
  const lapisParts: THREE.BufferGeometry[] = [];

  // Stepped Pedestal & Back Pillar Stele
  obsidianParts.push(
    normalizePart(new THREE.BoxGeometry(2.15, 0.65, 2.75), 0, 0.325, 0),
    normalizePart(new THREE.BoxGeometry(1.48, 1.85, 1.56), 0, 1.64, -0.2),
    normalizePart(new THREE.BoxGeometry(0.76, 2.65, 0.32), 0, 2.85, -0.82),
    // Legs, shendyt kilt & forearms
    normalizePart(new THREE.BoxGeometry(1.16, 1.25, 1.12), 0, 1.35, 0.45),
    normalizePart(new THREE.BoxGeometry(0.24, 0.22, 0.92), -0.52, 2.02, 0.42),
    normalizePart(new THREE.BoxGeometry(0.24, 0.22, 0.92), 0.52, 2.02, 0.42),
    // Torso & Head
    normalizePart(new THREE.CylinderGeometry(0.57, 0.45, 1.42, segs), 0, 2.7, 0.05),
    normalizePart(new THREE.SphereGeometry(0.36, segs, Math.max(8, segs - 2)), 0, 3.76, 0.1, 0, 0, 0, 0.92, 1.1, 1.0),
  );

  // Pedestal Gold Trim, Usekh Collar, False Beard, Pschent Crown, Uraeus
  goldParts.push(
    normalizePart(new THREE.BoxGeometry(2.22, 0.09, 2.82), 0, 0.68, 0),
    normalizePart(new THREE.TorusGeometry(0.47, 0.09, 8, segs), 0, 3.26, 0.12, Math.PI / 2 - 0.18),
    normalizePart(new THREE.CylinderGeometry(0.055, 0.075, 0.42, 8), 0, 3.24, 0.38, -0.22),
    normalizePart(new THREE.CylinderGeometry(0.2, 0.29, 0.56, segs), 0, 4.38, 0.08),
    normalizePart(new THREE.SphereGeometry(0.085, 10, 10), 0, 4.02, 0.45),
  );

  // Nemes Headdress Lappets (Extruded in Lapis Lazuli)
  const nemesShape = new THREE.Shape();
  nemesShape.moveTo(-0.56, 0.36);
  nemesShape.lineTo(0.56, 0.36);
  nemesShape.lineTo(0.68, -0.45);
  nemesShape.lineTo(0.36, -0.78);
  nemesShape.lineTo(-0.36, -0.78);
  nemesShape.lineTo(-0.68, -0.45);
  nemesShape.closePath();

  const nemesGeo = new THREE.ExtrudeGeometry(nemesShape, {
    depth: 0.48,
    bevelEnabled: highDetail,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  nemesGeo.translate(0, 0, -0.26);
  lapisParts.push(normalizePart(nemesGeo, 0, 3.84, 0.04));

  addMergedSlot(group, 'obsidian', obsidianParts, MAT_OBSIDIAN);
  addMergedSlot(group, 'gold', goldParts, MAT_GOLD);
  addMergedSlot(group, 'lapis', lapisParts, MAT_LAPIS);
  return group;
}

function buildGraniteObelisk(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'GraniteObelisk';

  const graniteParts: THREE.BufferGeometry[] = [
    normalizePart(new THREE.BoxGeometry(1.85, 0.88, 1.85), 0, 0.44, 0),
    normalizePart(new THREE.BoxGeometry(1.45, 0.32, 1.45), 0, 1.02, 0),
    normalizePart(new THREE.CylinderGeometry(0.34, 0.62, 8.4, 4), 0, 1.18 + 4.2, 0, 0, Math.PI / 4, 0),
  ];

  const goldParts: THREE.BufferGeometry[] = [
    normalizePart(new THREE.BoxGeometry(1.52, 0.1, 1.52), 0, 1.19, 0),
    normalizePart(new THREE.ConeGeometry(0.48, 0.92, 4), 0, 1.18 + 8.4 + 0.46, 0, 0, Math.PI / 4, 0),
  ];

  addMergedSlot(group, 'granite', graniteParts, MAT_GRANITE);
  addMergedSlot(group, 'gold', goldParts, MAT_GOLD);
  return group;
}

function buildTempleBrazier(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'TempleBrazier';

  const sandstoneParts: THREE.BufferGeometry[] = [
    normalizePart(new THREE.CylinderGeometry(0.54, 0.68, 0.32, 12), 0, 0.16, 0),
  ];
  const obsidianParts: THREE.BufferGeometry[] = [];
  const goldParts: THREE.BufferGeometry[] = [];
  const emberParts: THREE.BufferGeometry[] = [];

  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * Math.PI * 2;
    obsidianParts.push(
      normalizePart(
        new THREE.BoxGeometry(0.12, 1.15, 0.12),
        Math.cos(a) * 0.36,
        0.82,
        Math.sin(a) * 0.36,
        0,
        -a,
        0,
      ),
    );
  }

  const bowlPts = [
    new THREE.Vector2(0.05, 0),
    new THREE.Vector2(0.32, 0.12),
    new THREE.Vector2(0.56, 0.42),
    new THREE.Vector2(0.62, 0.5),
    new THREE.Vector2(0.48, 0.5),
    new THREE.Vector2(0.18, 0.2),
    new THREE.Vector2(0, 0.18),
  ];
  obsidianParts.push(normalizePart(new THREE.LatheGeometry(bowlPts, 16), 0, 1.25, 0));
  goldParts.push(
    normalizePart(new THREE.TorusGeometry(0.58, 0.045, 8, 20), 0, 1.75, 0, Math.PI / 2),
    normalizePart(new THREE.TorusGeometry(0.42, 0.04, 8, 16), 0, 1.15, 0, Math.PI / 2),
  );
  emberParts.push(normalizePart(new THREE.SphereGeometry(0.34, 12, 10), 0, 1.66, 0, 0, 0, 0, 1, 0.45, 1));

  addMergedSlot(group, 'sandstone', sandstoneParts, MAT_SANDSTONE);
  addMergedSlot(group, 'obsidian', obsidianParts, MAT_OBSIDIAN);
  addMergedSlot(group, 'gold', goldParts, MAT_GOLD);
  addMergedSlot(group, 'ember', emberParts, MAT_EMBER);
  return group;
}

function buildHorizonPyramids(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'GizaHorizonPyramids';

  const sandstoneParts: THREE.BufferGeometry[] = [
    // Great Pyramid of Khufu silhouette
    normalizePart(new THREE.ConeGeometry(16, 13.5, 4), -22, 6.75, -62, 0, Math.PI / 4, 0),
    // Khafre silhouette
    normalizePart(new THREE.ConeGeometry(13.5, 11.8, 4), 24, 5.9, -68, 0, Math.PI / 4, 0),
    // Menkaure silhouette
    normalizePart(new THREE.ConeGeometry(8.5, 7.2, 4), 40, 3.6, -56, 0, Math.PI / 4, 0),
  ];
  const goldParts: THREE.BufferGeometry[] = [
    // Golden limestone apex cap on Khafre & Khufu
    normalizePart(new THREE.ConeGeometry(2.3, 2.0, 4), -22, 12.6, -62, 0, Math.PI / 4, 0),
    normalizePart(new THREE.ConeGeometry(2.5, 2.2, 4), 24, 10.8, -68, 0, Math.PI / 4, 0),
  ];

  addMergedSlot(group, 'sandstone', sandstoneParts, MAT_SANDSTONE);
  addMergedSlot(group, 'gold', goldParts, MAT_GOLD);
  return group;
}

async function exportGlb(object: THREE.Object3D, filename: string) {
  const exporter = new GLTFExporter();
  const ab = await new Promise<ArrayBuffer>((resolve, reject) => {
    exporter.parse(
      object,
      (res) => resolve(res as ArrayBuffer),
      (err) => reject(err),
      { binary: true },
    );
  });
  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, Buffer.from(ab));
  console.log(`Generated ${filename} (${(ab.byteLength / 1024).toFixed(1)} KB)`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  await exportGlb(buildTemplePylon(), 'temple-pylon.glb');
  await exportGlb(buildPapyrusColumn(true), 'papyrus-column-lod0.glb');
  await exportGlb(buildPapyrusColumn(false), 'papyrus-column-lod1.glb');
  await exportGlb(buildGuardianStatue(true), 'guardian-statue-lod0.glb');
  await exportGlb(buildGuardianStatue(false), 'guardian-statue-lod1.glb');
  await exportGlb(buildGraniteObelisk(), 'granite-obelisk.glb');
  await exportGlb(buildTempleBrazier(), 'temple-brazier.glb');
  await exportGlb(buildHorizonPyramids(), 'giza-horizon-pyramids.glb');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
