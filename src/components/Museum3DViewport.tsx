import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { MuseumHall, ProceduralModelType } from '../types';

interface Museum3DViewportProps {
  hall: MuseumHall;
  modelType: ProceduralModelType;
  lightingPreset: 'gallery' | 'golden' | 'dramatic';
  resetTrigger: number;
  onArtifactClick: () => void;
}

function createHieroglyphicTexture(
  bgColor: string,
  inkColor: string,
  maxAniso: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone grain
    for (let i = 0; i < 1600; i += 1) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, y, 2, 2);
    }

    // Carved register bands & stylized geometric Egyptian motifs
    ctx.strokeStyle = inkColor;
    ctx.fillStyle = inkColor;
    ctx.lineWidth = 2;
    for (let row = 0; row < 8; row += 1) {
      const y = 36 + row * 58;
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(484, y);
      ctx.stroke();

      for (let col = 0; col < 10; col += 1) {
        const x = 48 + col * 42;
        const kind = (row + col) % 4;
        if (kind === 0) {
          // Ankh-inspired glyph
          ctx.beginPath();
          ctx.arc(x + 8, y + 14, 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x + 8, y + 19);
          ctx.lineTo(x + 8, y + 36);
          ctx.moveTo(x + 2, y + 24);
          ctx.lineTo(x + 14, y + 24);
          ctx.stroke();
        } else if (kind === 1) {
          // Cartouche oval
          ctx.strokeRect(x, y + 12, 16, 24);
          ctx.fillRect(x + 3, y + 17, 10, 3);
          ctx.fillRect(x + 3, y + 24, 10, 3);
        } else if (kind === 2) {
          // Sun disk & horizon
          ctx.beginPath();
          ctx.arc(x + 8, y + 24, 6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Zigzag water ripple
          ctx.beginPath();
          ctx.moveTo(x, y + 24);
          ctx.lineTo(x + 5, y + 18);
          ctx.lineTo(x + 10, y + 24);
          ctx.lineTo(x + 15, y + 18);
          ctx.stroke();
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

function createStoneBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2400; i += 1) {
      const x = (i * 53) % 256;
      const y = (i * 97) % 256;
      const shade = 110 + ((i * 19) % 45);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, 'rgba(0,0,0,0.65)');
    grad.addColorStop(0.6, 'rgba(0,0,0,0.22)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

function buildCompositeArtifact(
  type: ProceduralModelType,
  maxAniso: number,
): { group: THREE.Group; disposables: Array<{ dispose: () => void }> } {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const bumpTex = createStoneBumpTexture();
  const glyphGoldTex = createHieroglyphicTexture('#6D4334', '#E5C158', maxAniso);
  const darkSteleTex = createHieroglyphicTexture('#20242B', '#C9B186', maxAniso);
  disposables.push(bumpTex, glyphGoldTex, darkSteleTex);

  const limestoneMat = new THREE.MeshStandardMaterial({
    color: 0xd9c39e,
    roughness: 0.84,
    metalness: 0.04,
    bumpMap: bumpTex,
    bumpScale: 0.018,
  });
  const graniteMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: glyphGoldTex,
    roughness: 0.62,
    metalness: 0.08,
    bumpMap: bumpTex,
    bumpScale: 0.015,
  });
  const steleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: darkSteleTex,
    roughness: 0.48,
    metalness: 0.14,
    bumpMap: bumpTex,
    bumpScale: 0.02,
  });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe5c158,
    roughness: 0.18,
    metalness: 0.94,
    clearcoat: 0.4,
  });
  const lapisMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.28,
    metalness: 0.25,
  });
  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x161a24,
    roughness: 0.35,
    metalness: 0.4,
  });
  const alabasterMat = new THREE.MeshPhysicalMaterial({
    color: 0xf2e7d0,
    roughness: 0.3,
    metalness: 0.02,
    clearcoat: 0.5,
  });

  disposables.push(
    limestoneMat,
    graniteMat,
    steleMat,
    goldMat,
    lapisMat,
    obsidianMat,
    alabasterMat,
  );

  // Museum stepped plinth base (common grounded stage)
  const plinthLower = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.25, 0.24, 32), obsidianMat);
  plinthLower.position.y = 0.12;
  plinthLower.receiveShadow = true;
  const plinthTrim = new THREE.Mesh(new THREE.CylinderGeometry(2.02, 2.02, 0.05, 32), goldMat);
  plinthTrim.position.y = 0.265;
  group.add(plinthLower, plinthTrim);
  disposables.push(plinthLower.geometry, plinthTrim.geometry);

  const stageY = 0.29;

  if (type === 'step-pyramid') {
    // 6-tier Step Pyramid of Djoser + enclosure wall & entrance bastions
    const tiers = 6;
    let curY = stageY;
    for (let i = 0; i < tiers; i += 1) {
      const w = 2.6 - i * 0.36;
      const d = 2.3 - i * 0.32;
      const h = 0.24;
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, limestoneMat);
      mesh.position.y = curY + h / 2;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      disposables.push(geo);
      curY += h;
    }
    const wallGeo = new THREE.BoxGeometry(3.1, 0.18, 0.08);
    const wallFront = new THREE.Mesh(wallGeo, limestoneMat);
    wallFront.position.set(0, stageY + 0.09, 1.4);
    const wallBack = new THREE.Mesh(wallGeo, limestoneMat);
    wallBack.position.set(0, stageY + 0.09, -1.4);
    group.add(wallFront, wallBack);
    disposables.push(wallGeo);
  } else if (type === 'obelisk') {
    // Stepped base + tapered inscribed monolith + gleaming electrum pyramidion
    const baseGeo = new THREE.BoxGeometry(1.1, 0.42, 1.1);
    const base = new THREE.Mesh(baseGeo, obsidianMat);
    base.position.y = stageY + 0.21;
    base.castShadow = true;

    const shaftGeo = new THREE.CylinderGeometry(0.24, 0.4, 2.6, 4);
    shaftGeo.rotateY(Math.PI / 4);
    const shaft = new THREE.Mesh(shaftGeo, graniteMat);
    shaft.position.y = stageY + 0.42 + 1.3;
    shaft.castShadow = true;

    const capGeo = new THREE.ConeGeometry(0.34, 0.52, 4);
    capGeo.rotateY(Math.PI / 4);
    const cap = new THREE.Mesh(capGeo, goldMat);
    cap.position.y = stageY + 0.42 + 2.6 + 0.26;
    cap.castShadow = true;

    const collarGeo = new THREE.BoxGeometry(0.62, 0.08, 0.62);
    const collar = new THREE.Mesh(collarGeo, goldMat);
    collar.position.y = stageY + 0.46;

    group.add(base, shaft, cap, collar);
    disposables.push(baseGeo, shaftGeo, capGeo, collarGeo);
  } else if (type === 'sarcophagus') {
    // Royal Quartzite Chest + stepped dais + corner reliefs + cartouche lid
    const daisGeo = new THREE.BoxGeometry(2.6, 0.18, 1.4);
    const dais = new THREE.Mesh(daisGeo, obsidianMat);
    dais.position.y = stageY + 0.09;

    const chestGeo = new THREE.BoxGeometry(2.2, 0.72, 1.05);
    const chest = new THREE.Mesh(chestGeo, graniteMat);
    chest.position.y = stageY + 0.18 + 0.36;
    chest.castShadow = true;

    const rimGeo = new THREE.BoxGeometry(2.3, 0.1, 1.15);
    const rim = new THREE.Mesh(rimGeo, goldMat);
    rim.position.y = stageY + 0.92;

    const lidGeo = new THREE.BoxGeometry(2.1, 0.22, 0.96);
    const lid = new THREE.Mesh(lidGeo, graniteMat);
    lid.position.y = stageY + 1.08;
    lid.castShadow = true;

    const cartoucheGeo = new THREE.CapsuleGeometry(0.14, 0.75, 6, 12);
    cartoucheGeo.rotateZ(Math.PI / 2);
    const cartouche = new THREE.Mesh(cartoucheGeo, goldMat);
    cartouche.position.y = stageY + 1.22;

    group.add(dais, chest, rim, lid, cartouche);
    disposables.push(daisGeo, chestGeo, rimGeo, lidGeo, cartoucheGeo);
  } else if (type === 'scarab-pectoral') {
    // Museum cradle + gilded frame + sculpted lapis scarab + wings + solar disk
    const standStemGeo = new THREE.CylinderGeometry(0.08, 0.14, 0.9, 16);
    const standStem = new THREE.Mesh(standStemGeo, obsidianMat);
    standStem.position.y = stageY + 0.45;

    const frameGeo = new THREE.BoxGeometry(2.3, 1.25, 0.12);
    const frame = new THREE.Mesh(frameGeo, goldMat);
    frame.position.y = stageY + 1.35;
    frame.castShadow = true;

    const innerGeo = new THREE.BoxGeometry(2.08, 1.03, 0.14);
    const inner = new THREE.Mesh(innerGeo, obsidianMat);
    inner.position.y = stageY + 1.35;

    const scarabBodyGeo = new THREE.SphereGeometry(0.32, 24, 18);
    scarabBodyGeo.scale(0.85, 1.15, 0.55);
    const scarabBody = new THREE.Mesh(scarabBodyGeo, lapisMat);
    scarabBody.position.set(0, stageY + 1.32, 0.1);

    const sunDiskGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.08, 24);
    sunDiskGeo.rotateX(Math.PI / 2);
    const sunDisk = new THREE.Mesh(sunDiskGeo, goldMat);
    sunDisk.position.set(0, stageY + 1.78, 0.1);

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(0.85, 0.25);
    wingShape.lineTo(0.72, -0.22);
    wingShape.lineTo(0.08, -0.18);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });

    const rightWing = new THREE.Mesh(wingGeo, goldMat);
    rightWing.position.set(0.2, stageY + 1.38, 0.06);
    const leftWing = new THREE.Mesh(wingGeo, goldMat);
    leftWing.scale.x = -1;
    leftWing.position.set(-0.2, stageY + 1.38, 0.06);

    group.add(standStem, frame, inner, scarabBody, sunDisk, rightWing, leftWing);
    disposables.push(standStemGeo, frameGeo, innerGeo, scarabBodyGeo, sunDiskGeo, wingGeo);
  } else if (type === 'canopic-shrine') {
    // Gilded shrine base + cornice + 4 sculpted alabaster canopic jars
    const shrineBaseGeo = new THREE.BoxGeometry(1.9, 0.55, 1.9);
    const shrineBase = new THREE.Mesh(shrineBaseGeo, goldMat);
    shrineBase.position.y = stageY + 0.275;
    shrineBase.castShadow = true;

    const topTrimGeo = new THREE.BoxGeometry(2.04, 0.12, 2.04);
    const topTrim = new THREE.Mesh(topTrimGeo, lapisMat);
    topTrim.position.y = stageY + 0.6;

    group.add(shrineBase, topTrim);
    disposables.push(shrineBaseGeo, topTrimGeo);

    const jarPoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.18, 0),
      new THREE.Vector2(0.24, 0.35),
      new THREE.Vector2(0.21, 0.72),
      new THREE.Vector2(0.15, 0.82),
      new THREE.Vector2(0, 0.82),
    ];
    const jarGeo = new THREE.LatheGeometry(jarPoints, 20);
    const lidGeo = new THREE.SphereGeometry(0.17, 16, 14);
    const collarRingGeo = new THREE.TorusGeometry(0.17, 0.025, 8, 20);
    collarRingGeo.rotateX(Math.PI / 2);
    disposables.push(jarGeo, lidGeo, collarRingGeo);

    const offsets: Array<[number, number]> = [
      [-0.45, -0.45],
      [0.45, -0.45],
      [-0.45, 0.45],
      [0.45, 0.45],
    ];
    offsets.forEach(([ox, oz]) => {
      const jar = new THREE.Mesh(jarGeo, alabasterMat);
      jar.position.set(ox, stageY + 0.66, oz);
      jar.castShadow = true;
      const lid = new THREE.Mesh(lidGeo, goldMat);
      lid.position.set(ox, stageY + 1.54, oz);
      const ring = new THREE.Mesh(collarRingGeo, lapisMat);
      ring.position.set(ox, stageY + 1.46, oz);
      group.add(jar, lid, ring);
    });
  } else if (type === 'rosetta-stele') {
    // Dark granodiorite curved-top stele + museum steel cradle
    const cradleGeo = new THREE.BoxGeometry(1.7, 0.25, 0.6);
    const cradle = new THREE.Mesh(cradleGeo, obsidianMat);
    cradle.position.y = stageY + 0.125;

    const steleShape = new THREE.Shape();
    steleShape.moveTo(-0.82, 0);
    steleShape.lineTo(0.82, 0);
    steleShape.lineTo(0.82, 1.72);
    steleShape.absarc(0, 1.72, 0.82, 0, Math.PI, false);
    steleShape.closePath();

    const steleGeo = new THREE.ExtrudeGeometry(steleShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    steleGeo.translate(0, 0, -0.14);
    const stele = new THREE.Mesh(steleGeo, steleMat);
    stele.position.y = stageY + 0.22;
    stele.castShadow = true;

    const clampLGeo = new THREE.BoxGeometry(0.12, 0.35, 0.38);
    const clampL = new THREE.Mesh(clampLGeo, goldMat);
    clampL.position.set(-0.62, stageY + 0.32, 0);
    const clampR = new THREE.Mesh(clampLGeo, goldMat);
    clampR.position.set(0.62, stageY + 0.32, 0);

    group.add(cradle, stele, clampL, clampR);
    disposables.push(cradleGeo, steleGeo, clampLGeo);
  } else {
    // lotus-column: stepped base + fluted papyrus shaft + bell capital + abacus + architrave
    const colBaseGeo = new THREE.CylinderGeometry(0.68, 0.76, 0.24, 24);
    const colBase = new THREE.Mesh(colBaseGeo, limestoneMat);
    colBase.position.y = stageY + 0.12;

    const shaftPts = [
      new THREE.Vector2(0.46, 0),
      new THREE.Vector2(0.5, 0.25),
      new THREE.Vector2(0.44, 1.5),
      new THREE.Vector2(0.38, 1.95),
      new THREE.Vector2(0.68, 2.38),
      new THREE.Vector2(0.64, 2.46),
      new THREE.Vector2(0, 2.46),
    ];
    const shaftGeo = new THREE.LatheGeometry(shaftPts, 24);
    const shaft = new THREE.Mesh(shaftGeo, graniteMat);
    shaft.position.y = stageY + 0.24;
    shaft.castShadow = true;

    const ringGeo = new THREE.TorusGeometry(0.41, 0.035, 10, 24);
    ringGeo.rotateX(Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, goldMat);
    ring.position.y = stageY + 0.24 + 1.92;

    const abacusGeo = new THREE.BoxGeometry(1.1, 0.22, 1.1);
    const abacus = new THREE.Mesh(abacusGeo, limestoneMat);
    abacus.position.y = stageY + 2.81;

    const lintelGeo = new THREE.BoxGeometry(2.1, 0.28, 0.8);
    const lintel = new THREE.Mesh(lintelGeo, limestoneMat);
    lintel.position.y = stageY + 3.06;

    group.add(colBase, shaft, ring, abacus, lintel);
    disposables.push(colBaseGeo, shaftGeo, ringGeo, abacusGeo, lintelGeo);
  }

  // Soft radial contact shadow disc
  const shadowTex = createContactShadowTexture();
  const shadowGeo = new THREE.CircleGeometry(2.45, 32);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = 0.015;
  group.add(shadowPlane);
  disposables.push(shadowTex, shadowGeo, shadowMat);

  return { group, disposables };
}

export const Museum3DViewport: React.FC<Museum3DViewportProps> = ({
  hall,
  modelType,
  lightingPreset,
  resetTrigger,
  onArtifactClick,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const onClickRef = useRef(onArtifactClick);
  onClickRef.current = onArtifactClick;

  const [webglError, setWebglError] = useState(false);

  const sceneApiRef = useRef<{
    setHall: (h: MuseumHall) => void;
    setModel: (m: ProceduralModelType) => void;
    setLighting: (preset: 'gallery' | 'golden' | 'dramatic') => void;
    resetCam: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 500);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(hall.bgHex);
    scene.fog = new THREE.FogExp2(hall.fogHex, 0.045);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / (container.clientHeight || 500),
      0.1,
      100,
    );
    camera.position.set(4.3, 2.9, 5.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 1.55, 0);
    controls.minDistance = 2.6;
    controls.maxDistance = 11;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;

    // Studio Gallery Floor
    const floorGeo = new THREE.CircleGeometry(18, 48);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0f1219,
      roughness: 0.72,
      metalness: 0.15,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Three-Point Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xcbe0ff, 0x2b2012, 0.65);
    const keyLight = new THREE.DirectionalLight(0xffe7b3, 1.85);
    keyLight.position.set(4.5, 6.5, 4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    const d = 4;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.9);
    rimLight.position.set(-4.5, 3.8, -4.5);

    scene.add(hemi, keyLight, rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    let currentModel: { group: THREE.Group; disposables: Array<{ dispose: () => void }> } | null =
      null;

    const mountModel = (type: ProceduralModelType) => {
      if (currentModel) {
        scene.remove(currentModel.group);
        currentModel.disposables.forEach((item) => item.dispose());
      }
      currentModel = buildCompositeArtifact(type, maxAniso);
      scene.add(currentModel.group);
    };

    mountModel(modelType);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let resettingCam = false;
    const desiredCamPos = new THREE.Vector3(4.3, 2.9, 5.4);
    const desiredTarget = new THREE.Vector3(0, 1.55, 0);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        if (resettingCam) {
          camera.position.lerp(desiredCamPos, 0.18);
          controls.target.lerp(desiredTarget, 0.18);
          if (camera.position.distanceTo(desiredCamPos) < 0.03) {
            camera.position.copy(desiredCamPos);
            controls.target.copy(desiredTarget);
            resettingCam = false;
          } else {
            renderDirty = true;
          }
        }
        controls.update();
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('start', () => {
      resettingCam = false;
    });
    controls.addEventListener('change', requestRender);

    // Raycast click without dragging
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6 || !currentModel) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(currentModel.group.children, true);
      if (hits.length > 0) {
        onClickRef.current();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    sceneApiRef.current = {
      setHall: (nextHall) => {
        scene.background = new THREE.Color(nextHall.bgHex);
        scene.fog = new THREE.FogExp2(nextHall.fogHex, 0.045);
        requestRender();
      },
      setModel: (nextModel) => {
        mountModel(nextModel);
        requestRender();
      },
      setLighting: (preset) => {
        if (preset === 'golden') {
          keyLight.color.setHex(0xffc970);
          keyLight.intensity = 2.2;
          rimLight.color.setHex(0x3b82f6);
          rimLight.intensity = 0.7;
          hemi.intensity = 0.5;
        } else if (preset === 'dramatic') {
          keyLight.color.setHex(0xffe0a3);
          keyLight.intensity = 2.4;
          rimLight.color.setHex(0xd4af37);
          rimLight.intensity = 1.25;
          hemi.intensity = 0.28;
        } else {
          keyLight.color.setHex(0xffe7b3);
          keyLight.intensity = 1.85;
          rimLight.color.setHex(0x60a5fa);
          rimLight.intensity = 0.9;
          hemi.intensity = 0.65;
        }
        requestRender();
      },
      resetCam: () => {
        resettingCam = true;
        requestRender();
      },
    };

    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      if (currentModel) {
        currentModel.disposables.forEach((item) => item.dispose());
      }
      floorGeo.dispose();
      floorMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    sceneApiRef.current?.setHall(hall);
  }, [hall]);

  useEffect(() => {
    sceneApiRef.current?.setModel(modelType);
  }, [modelType]);

  useEffect(() => {
    sceneApiRef.current?.setLighting(lightingPreset);
  }, [lightingPreset]);

  useEffect(() => {
    if (resetTrigger > 0) {
      sceneApiRef.current?.resetCam();
    }
  }, [resetTrigger]);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0C0F16] p-6 text-center text-sm text-[#D9CEB8]">
        WebGL is unavailable on this device. Switch to Lightweight 2D Mode below.
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="museum-3d-canvas"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
};
