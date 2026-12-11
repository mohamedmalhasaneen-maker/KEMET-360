import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Compass, RotateCcw, X } from 'lucide-react';
import type { Lang, PageId } from '../types';
import type { QualityTier } from '../three/modelRegistry';
import {
  clampCameraToSafeBounds,
  detectIsSoftwareGl,
  PAGE_SCENE_PRESETS,
  resolveQualityTier,
} from '../three/sceneConfig';
import {
  createGlowingGlyphWallTexture,
  createParticleSpriteTexture,
} from '../three/pharaonicTextures';
import { createPharaonicMaterialPool } from '../three/pharaonicMaterials';
import { PharaonicAssetLoader } from '../three/pharaonicLoaders';

interface PharaonicBackground3DProps {
  currentPage: PageId;
  reducedMotion: boolean;
  qualityTier: QualityTier;
  explore3D: boolean;
  onExitExplore3D: () => void;
  paused: boolean;
  lang: Lang;
}

function createSkyDomeMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x050814) },
      uMidColor: { value: new THREE.Color(0x132756) },
      uHorizonColor: { value: new THREE.Color(0x7c431e) },
      uSunColor: { value: new THREE.Color(0xf6b95b) },
      uSunDir: { value: new THREE.Vector3(0, 0.16, -1).normalize() },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, -0.2, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.02, 0.28, h));
        col = mix(col, uTopColor, smoothstep(0.24, 0.78, h));
        float sunAmt = max(dot(dir, uSunDir), 0.0);
        col += uSunColor * pow(sunAmt, 14.0) * 0.42;
        col += uSunColor * pow(sunAmt, 96.0) * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export const PharaonicBackground3D: React.FC<PharaonicBackground3DProps> = ({
  currentPage,
  reducedMotion,
  qualityTier,
  explore3D,
  onExitExplore3D,
  paused,
  lang,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  const targetPresetRef = useRef(PAGE_SCENE_PRESETS[currentPage] ?? PAGE_SCENE_PRESETS.home);
  const exploreModeRef = useRef(explore3D);
  const pausedRef = useRef(paused);
  const wakeRenderRef = useRef<(() => void) | null>(null);
  const resetExploreCamRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetPresetRef.current = PAGE_SCENE_PRESETS[currentPage] ?? PAGE_SCENE_PRESETS.home;
    wakeRenderRef.current?.();
  }, [currentPage]);

  useEffect(() => {
    exploreModeRef.current = explore3D;
    wakeRenderRef.current?.();
  }, [explore3D]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) {
      wakeRenderRef.current?.();
    }
  }, [paused]);

  useEffect(() => {
    if (reducedMotion) return;

    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectIsSoftwareGl();
    const resolvedTier = resolveQualityTier(qualityTier, isSoftwareGl);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && resolvedTier !== 'lite',
        powerPreference: resolvedTier === 'lite' ? 'low-power' : 'high-performance',
        alpha: false,
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const maxDpr = resolvedTier === 'high' ? 1.75 : resolvedTier === 'balanced' ? 1.3 : 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, maxDpr));
    renderer.shadowMap.enabled = !isSoftwareGl && resolvedTier !== 'lite';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(window.innerWidth, window.innerHeight);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialPreset = targetPresetRef.current;
    scene.fog = new THREE.FogExp2(initialPreset.fogHex, 0.022);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      window.innerWidth < 768 ? 56 : 45,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      210,
    );
    camera.position.set(...initialPreset.camPos);

    const disposables: Array<{ dispose: () => void }> = [];
    const maxAniso =
      resolvedTier === 'lite' ? 1 : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    // 1. Sky Dome Shader
    const skyGeo = new THREE.SphereGeometry(128, 32, 20);
    const skyMat = createSkyDomeMaterial();
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);
    disposables.push(skyGeo, skyMat);

    // 2. Shared PBR Material Pool + Particle / Hieroglyph Wall Textures
    const materialPool = createPharaonicMaterialPool(resolvedTier, isSoftwareGl, maxAniso);
    const particleTex = createParticleSpriteTexture();
    const glyphLeftTex = createGlowingGlyphWallTexture(
      ['𓋹', '𓇳', '𓂀', '𓆣', '𓊹', '𓈖'],
      '#E5C158',
      maxAniso,
    );
    const glyphRightTex = createGlowingGlyphWallTexture(
      ['𓁹', '𓇓', '𓏏', '𓆑', '𓋴', '𓊵'],
      '#2DD4BF',
      maxAniso,
    );
    disposables.push(particleTex, glyphLeftTex, glyphRightTex);

    // 3. Desert Terrain & Stone Processional Causeway (Immediate Chunk 0)
    const groundSegs = resolvedTier === 'high' ? 48 : resolvedTier === 'balanced' ? 32 : 20;
    const groundGeo = new THREE.PlaneGeometry(190, 175, groundSegs, groundSegs);
    groundGeo.rotateX(-Math.PI / 2);
    const gPos = groundGeo.attributes.position;
    for (let i = 0; i < gPos.count; i += 1) {
      const gx = gPos.getX(i);
      const gz = gPos.getZ(i);
      const aisleMask = THREE.MathUtils.smoothstep(Math.abs(gx), 6, 22);
      const dune =
        (Math.sin(gx * 0.08 + gz * 0.05) * 1.45 + Math.cos(gz * 0.09 - gx * 0.04) * 0.95) *
        aisleMask;
      gPos.setY(i, dune - 0.15);
    }
    groundGeo.computeVertexNormals();
    const ground = new THREE.Mesh(groundGeo, materialPool.desertGround);
    ground.receiveShadow = renderer.shadowMap.enabled;
    scene.add(ground);
    disposables.push(groundGeo);

    const causewayGeo = new THREE.BoxGeometry(10.6, 0.24, 70);
    const causeway = new THREE.Mesh(causewayGeo, materialPool.sandstone);
    causeway.position.set(0, 0.02, -10);
    causeway.receiveShadow = renderer.shadowMap.enabled;
    scene.add(causeway);
    disposables.push(causewayGeo);

    const architraveGeo = new THREE.BoxGeometry(1.52, 0.72, 42);
    const leftArch = new THREE.Mesh(architraveGeo, materialPool.sandstone);
    leftArch.position.set(-6.4, 7.82, -7.5);
    const rightArch = new THREE.Mesh(architraveGeo, materialPool.sandstone);
    rightArch.position.set(6.4, 7.82, -7.5);
    scene.add(leftArch, rightArch);
    disposables.push(architraveGeo);

    // Faintly Glowing Inscribed Hieroglyphic Wall Panels
    const glyphMatL = new THREE.MeshBasicMaterial({
      map: glyphLeftTex,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const glyphMatR = new THREE.MeshBasicMaterial({
      map: glyphRightTex,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const glyphPlaneGeo = new THREE.PlaneGeometry(1.85, 7.0);
    const glyphPanelL = new THREE.Mesh(glyphPlaneGeo, glyphMatL);
    glyphPanelL.position.set(-8.6, 4.1, 1.5);
    glyphPanelL.rotation.y = 0.35;
    const glyphPanelR = new THREE.Mesh(glyphPlaneGeo, glyphMatR);
    glyphPanelR.position.set(8.6, 4.1, 1.5);
    glyphPanelR.rotation.y = -0.35;
    scene.add(glyphPanelL, glyphPanelR);
    disposables.push(glyphMatL, glyphMatR, glyphPlaneGeo);

    // Golden Dust Motes & Ground Sand Drift
    const moteCount = resolvedTier === 'high' ? 240 : resolvedTier === 'balanced' ? 140 : 75;
    const motePos = new Float32Array(moteCount * 3);
    const moteSpeeds = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i += 1) {
      motePos[i * 3] = (Math.random() - 0.5) * 30;
      motePos[i * 3 + 1] = 0.3 + Math.random() * 11.2;
      motePos[i * 3 + 2] = 14 - Math.random() * 48;
      moteSpeeds[i] = 0.14 + Math.random() * 0.32;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.28,
      map: particleTex,
      color: 0xffe49e,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteGeo, moteMat);

    const sandCount = resolvedTier === 'high' ? 160 : resolvedTier === 'balanced' ? 95 : 45;
    const sandPos = new Float32Array(sandCount * 3);
    for (let i = 0; i < sandCount; i += 1) {
      sandPos[i * 3] = (Math.random() - 0.5) * 44;
      sandPos[i * 3 + 1] = 0.15 + Math.random() * 1.4;
      sandPos[i * 3 + 2] = 14 - Math.random() * 42;
    }
    const sandGeo = new THREE.BufferGeometry();
    sandGeo.setAttribute('position', new THREE.BufferAttribute(sandPos, 3));
    const sandMat = new THREE.PointsMaterial({
      size: 0.42,
      map: particleTex,
      color: 0xd9a86c,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const sandDrift = new THREE.Points(sandGeo, sandMat);
    scene.add(sandDrift);
    disposables.push(sandGeo, sandMat);

    // 4. Cinematic 3-Point Egyptian Sunset Lighting (Shadow size scaled per device tier)
    const hemi = new THREE.HemisphereLight(0x4b74c9, 0x3b2314, 0.74);
    const keyLight = new THREE.DirectionalLight(initialPreset.keyHex, 2.25);
    keyLight.position.set(16, 14, -18);
    keyLight.castShadow = renderer.shadowMap.enabled;
    const shadowRes = resolvedTier === 'high' ? 1024 : 512;
    keyLight.shadow.mapSize.width = shadowRes;
    keyLight.shadow.mapSize.height = shadowRes;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 70;
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 22;
    keyLight.shadow.camera.bottom = -22;
    keyLight.shadow.bias = -0.0006;

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 0.78);
    rimLight.position.set(-14, 9, 16);

    const sanctuaryLight = new THREE.PointLight(initialPreset.sanctuaryHex, 24, 34, 1.5);
    sanctuaryLight.position.set(0, 4.5, -27);

    scene.add(hemi, keyLight, rimLight, sanctuaryLight);

    // 5. Progressive Lazy Loading of Real GLB 3D Models (InstancedMesh + LOD)
    const assetLoader = new PharaonicAssetLoader();
    const lodObjects: THREE.LOD[] = [];
    let isDisposed = false;

    const streamPharaonicGlbChunks = async () => {
      const castShadow = renderer.shadowMap.enabled;
      const receiveShadow = renderer.shadowMap.enabled;

      try {
        // Chunk 1: Grand Battered Temple Pylon
        const pylon = await assetLoader.loadGlb(
          '/models/temple-pylon.glb',
          materialPool,
          castShadow,
          receiveShadow,
        );
        if (isDisposed) return;
        pylon.position.set(0, 0, -34);
        scene.add(pylon);
        wakeRenderRef.current?.();

        // Chunk 2: Colonnade Papyrus Columns via InstancedMesh + LOD
        const useLod0 = resolvedTier !== 'lite';
        const colGlbPrimary = await assetLoader.loadGlb(
          useLod0 ? '/models/papyrus-column-lod0.glb' : '/models/papyrus-column-lod1.glb',
          materialPool,
          castShadow,
          receiveShadow,
        );
        if (isDisposed) return;

        const colZPositions = [10, 3, -4, -11, -18, -25];
        const nearTransforms: Array<{ position: THREE.Vector3 }> = [];
        const farTransforms: Array<{ position: THREE.Vector3 }> = [];
        colZPositions.forEach((zPos, idx) => {
          const targetArr = idx < 3 ? nearTransforms : farTransforms;
          targetArr.push({ position: new THREE.Vector3(-6.4, 0, zPos) });
          targetArr.push({ position: new THREE.Vector3(6.4, 0, zPos) });
        });

        const nearCols = assetLoader.buildInstancedGroup(
          colGlbPrimary,
          nearTransforms,
          castShadow,
          receiveShadow,
        );
        scene.add(nearCols);

        if (useLod0) {
          const colGlbLod1 = await assetLoader.loadGlb(
            '/models/papyrus-column-lod1.glb',
            materialPool,
            castShadow,
            receiveShadow,
          );
          if (isDisposed) return;
          const farCols = assetLoader.buildInstancedGroup(
            colGlbLod1,
            farTransforms,
            castShadow,
            receiveShadow,
          );
          scene.add(farCols);
        } else {
          const farCols = assetLoader.buildInstancedGroup(
            colGlbPrimary,
            farTransforms,
            false,
            false,
          );
          scene.add(farCols);
        }
        wakeRenderRef.current?.();

        // Chunk 3: Seated Royal Pharaoh Guardian Colossi (THREE.LOD)
        const statueLod1 = await assetLoader.loadGlb(
          '/models/guardian-statue-lod1.glb',
          materialPool,
          castShadow,
          receiveShadow,
        );
        if (isDisposed) return;

        let statueLod0: THREE.Group | null = null;
        if (useLod0) {
          statueLod0 = await assetLoader.loadGlb(
            '/models/guardian-statue-lod0.glb',
            materialPool,
            castShadow,
            receiveShadow,
          );
          if (isDisposed) return;
        }

        const buildGuardianLod = (xPos: number, rotY: number) => {
          const lod = new THREE.LOD();
          if (statueLod0) {
            lod.addLevel(statueLod0.clone(), 0);
            lod.addLevel(statueLod1.clone(), 34);
          } else {
            lod.addLevel(statueLod1.clone(), 0);
          }
          lod.position.set(xPos, 0.1, -15);
          lod.rotation.y = rotY;
          scene.add(lod);
          lodObjects.push(lod);
        };
        buildGuardianLod(-4.15, 0.24);
        buildGuardianLod(4.15, -0.24);
        wakeRenderRef.current?.();

        // Chunk 4: Granite Obelisks, Instanced Temple Braziers, & Giza Horizon Pyramids
        const obelisk = await assetLoader.loadGlb(
          '/models/granite-obelisk.glb',
          materialPool,
          castShadow,
          receiveShadow,
        );
        if (isDisposed) return;
        const leftOb = obelisk.clone();
        leftOb.position.set(-4.3, 0.05, -28);
        const rightOb = obelisk.clone();
        rightOb.position.set(4.3, 0.05, -28);
        scene.add(leftOb, rightOb);

        if (resolvedTier !== 'lite') {
          const [brazier, pyramids] = await Promise.all([
            assetLoader.loadGlb('/models/temple-brazier.glb', materialPool, false, false),
            assetLoader.loadGlb('/models/giza-horizon-pyramids.glb', materialPool, false, false),
          ]);
          if (isDisposed) return;

          const brazierTransforms = [6.5, -0.5, -7.5, -20.5].flatMap((bz) => [
            { position: new THREE.Vector3(-4.4, 0.12, bz) },
            { position: new THREE.Vector3(4.4, 0.12, bz) },
          ]);
          const instBraziers = assetLoader.buildInstancedGroup(
            brazier,
            brazierTransforms,
            false,
            false,
          );
          scene.add(instBraziers);
          scene.add(pyramids);
        }

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
        wakeRenderRef.current?.();
      } catch (err) {
        console.warn('3D Pharaonic chunk warning:', err);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Start asynchronous lazy GLB streaming immediately without blocking React render
    const streamTimer = window.setTimeout(() => {
      if (!isDisposed) {
        void streamPharaonicGlbChunks();
      }
    }, 30);

    // 6. Camera Motion, Interactive Mouse/Touch Exploration & Idle Render Loop
    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;

    // Explore 3D free-look offsets (damped & clamped)
    let exploreYawTarget = 0;
    let explorePitchTarget = 0;
    let exploreZOffsetTarget = 0;
    let exploreXOffsetTarget = 0;
    let exploreYaw = 0;
    let explorePitch = 0;
    let exploreZOffset = 0;
    let exploreXOffset = 0;
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let lastPinchDist = 0;

    const currentCamPos = new THREE.Vector3(...initialPreset.camPos);
    const targetCamPos = new THREE.Vector3(...initialPreset.camPos);
    const currentLookAt = new THREE.Vector3(...initialPreset.lookAt);
    const targetLookAt = new THREE.Vector3(...initialPreset.lookAt);

    // Pre-allocated color & vector helpers (Zero GC in tick)
    const _targetKeyColor = new THREE.Color();
    const _targetSanctuaryColor = new THREE.Color();
    const _targetFogColor = new THREE.Color();
    const _targetHorizonColor = new THREE.Color();

    const clock = new THREE.Clock();
    let frameId = 0;
    let isSleeping = false;
    let isTabHidden = document.hidden;
    let lastActivityAt = performance.now();

    const wakeRender = () => {
      lastActivityAt = performance.now();
      if (isSleeping && !isDisposed && !isTabHidden && !pausedRef.current) {
        isSleeping = false;
        clock.getDelta();
        tick();
      }
    };
    wakeRenderRef.current = wakeRender;

    resetExploreCamRef.current = () => {
      exploreYawTarget = 0;
      explorePitchTarget = 0;
      exploreZOffsetTarget = 0;
      exploreXOffsetTarget = 0;
      wakeRender();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (exploreModeRef.current) {
        if (isDragging) {
          const dx = e.clientX - lastDragX;
          const dy = e.clientY - lastDragY;
          lastDragX = e.clientX;
          lastDragY = e.clientY;
          exploreYawTarget = THREE.MathUtils.clamp(exploreYawTarget - dx * 0.0042, -1.05, 1.05);
          explorePitchTarget = THREE.MathUtils.clamp(explorePitchTarget - dy * 0.0032, -0.35, 0.48);
          wakeRender();
        }
        return;
      }

      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);
      wakeRender();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!exploreModeRef.current) return;
      if ((e.target as HTMLElement)?.closest('[data-explore-ui="true"]')) return;
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      wakeRender();
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!exploreModeRef.current) return;
      if ((e.target as HTMLElement)?.closest('[data-explore-ui="true"]')) return;
      if (e.touches.length === 1) {
        isDragging = true;
        lastDragX = e.touches[0].clientX;
        lastDragY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        lastPinchDist = Math.hypot(dx, dy);
      }
      wakeRender();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!exploreModeRef.current) return;
      if (e.touches.length === 1 && isDragging) {
        const dx = e.touches[0].clientX - lastDragX;
        const dy = e.touches[0].clientY - lastDragY;
        lastDragX = e.touches[0].clientX;
        lastDragY = e.touches[0].clientY;
        exploreYawTarget = THREE.MathUtils.clamp(exploreYawTarget - dx * 0.0052, -1.05, 1.05);
        explorePitchTarget = THREE.MathUtils.clamp(explorePitchTarget - dy * 0.004, -0.35, 0.48);
        wakeRender();
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const deltaPinch = dist - lastPinchDist;
        lastPinchDist = dist;
        exploreZOffsetTarget = THREE.MathUtils.clamp(
          exploreZOffsetTarget - deltaPinch * 0.06,
          -26,
          3,
        );
        wakeRender();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!exploreModeRef.current) return;
      e.preventDefault();
      exploreZOffsetTarget = THREE.MathUtils.clamp(
        exploreZOffsetTarget + e.deltaY * 0.014,
        -26,
        3,
      );
      exploreXOffsetTarget = THREE.MathUtils.clamp(
        exploreXOffsetTarget + e.deltaX * 0.008,
        -3.5,
        3.5,
      );
      wakeRender();
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollFactor = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
      wakeRender();
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (exploreModeRef.current) return;
      if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
        pointerX = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
        pointerY = THREE.MathUtils.clamp((e.beta - 35) / 35, -1, 1);
        wakeRender();
      }
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.fov = w < 768 ? 56 : 45;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      wakeRender();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed || isTabHidden || pausedRef.current || isSleeping) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (isDisposed || isTabHidden || pausedRef.current) {
        isSleeping = true;
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      const preset = targetPresetRef.current;
      const mobileDistOffset = window.innerWidth < 768 ? 2.4 : 0;

      if (exploreModeRef.current) {
        exploreYaw = THREE.MathUtils.damp(exploreYaw, exploreYawTarget, 5.2, delta);
        explorePitch = THREE.MathUtils.damp(explorePitch, explorePitchTarget, 5.2, delta);
        exploreZOffset = THREE.MathUtils.damp(exploreZOffset, exploreZOffsetTarget, 4.4, delta);
        exploreXOffset = THREE.MathUtils.damp(exploreXOffset, exploreXOffsetTarget, 4.4, delta);

        targetCamPos.set(
          exploreXOffset,
          3.75 + Math.sin(explorePitch) * 1.4,
          17.5 + mobileDistOffset + exploreZOffset,
        );
        clampCameraToSafeBounds(targetCamPos);

        targetLookAt.set(
          targetCamPos.x + Math.sin(exploreYaw) * 24,
          3.8 + Math.sin(explorePitch) * 16,
          targetCamPos.z - Math.cos(exploreYaw) * 24,
        );
      } else {
        targetCamPos.set(
          preset.camPos[0] + pointerX * 1.15,
          preset.camPos[1] - pointerY * 0.45 - scrollFactor * 0.55,
          preset.camPos[2] + mobileDistOffset - scrollFactor * 3.8,
        );
        clampCameraToSafeBounds(targetCamPos);

        targetLookAt.set(
          preset.lookAt[0] + pointerX * 0.45,
          preset.lookAt[1] - scrollFactor * 0.35,
          preset.lookAt[2],
        );
      }

      const prevCamDist = currentCamPos.distanceToSquared(targetCamPos);
      currentCamPos.x = THREE.MathUtils.damp(currentCamPos.x, targetCamPos.x, 3.2, delta);
      currentCamPos.y = THREE.MathUtils.damp(currentCamPos.y, targetCamPos.y, 3.2, delta);
      currentCamPos.z = THREE.MathUtils.damp(currentCamPos.z, targetCamPos.z, 2.8, delta);

      currentLookAt.x = THREE.MathUtils.damp(currentLookAt.x, targetLookAt.x, 3.2, delta);
      currentLookAt.y = THREE.MathUtils.damp(currentLookAt.y, targetLookAt.y, 3.2, delta);
      currentLookAt.z = THREE.MathUtils.damp(currentLookAt.z, targetLookAt.z, 3.2, delta);

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Update LOD levels relative to camera
      for (let i = 0; i < lodObjects.length; i += 1) {
        lodObjects[i].update(camera);
      }

      // Smooth per-page atmospheric color transitions
      _targetKeyColor.setHex(preset.keyHex);
      _targetSanctuaryColor.setHex(preset.sanctuaryHex);
      _targetFogColor.setHex(preset.fogHex);
      _targetHorizonColor.setHex(preset.horizonHex);

      const colorDamp = 1 - Math.exp(-2.2 * delta);
      const colorDiff =
        Math.abs(keyLight.color.r - _targetKeyColor.r) +
        Math.abs(keyLight.color.g - _targetKeyColor.g) +
        Math.abs(keyLight.color.b - _targetKeyColor.b) +
        Math.abs(sanctuaryLight.color.r - _targetSanctuaryColor.r);

      keyLight.color.lerp(_targetKeyColor, colorDamp);
      sanctuaryLight.color.lerp(_targetSanctuaryColor, colorDamp);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_targetFogColor, colorDamp);
      }
      skyMat.uniforms.uHorizonColor.value.lerp(_targetHorizonColor, colorDamp);

      sanctuaryLight.intensity = 22 + Math.sin(elapsed * 1.1) * 3.0;
      keyLight.intensity = 2.2 + Math.sin(elapsed * 0.45) * 0.14;

      glyphMatL.opacity = 0.25 + Math.sin(elapsed * 0.9) * 0.07;
      glyphMatR.opacity = 0.22 + Math.cos(elapsed * 0.85) * 0.06;

      // Animate dust & desert sand only while loop is awake
      const mArr = moteGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < moteCount; i += 1) {
        const idx = i * 3;
        mArr[idx + 1] += moteSpeeds[i] * delta;
        mArr[idx] += Math.sin(elapsed * 0.6 + i) * 0.06 * delta;
        if (mArr[idx + 1] > 11.8) {
          mArr[idx + 1] = 0.3;
        }
      }
      moteGeo.attributes.position.needsUpdate = true;

      const sArr = sandGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < sandCount; i += 1) {
        const idx = i * 3;
        sArr[idx] += 1.35 * delta;
        if (sArr[idx] > 22) {
          sArr[idx] = -22;
        }
      }
      sandGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);

      // Idle Render Loop Sleep: stop rAF once camera & colors settle cleanly (saves battery/GPU while reading)
      const idleMs = performance.now() - lastActivityAt;
      const settled = prevCamDist < 0.00025 && colorDiff < 0.002 && !isDragging;
      if (settled && idleMs > 2200) {
        isSleeping = true;
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden && !isDisposed && !pausedRef.current) {
        wakeRender();
      } else {
        isSleeping = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    tick();

    return () => {
      isDisposed = true;
      clearTimeout(streamTimer);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('deviceorientation', onOrientation);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      assetLoader.dispose();
      materialPool.dispose();
      disposables.forEach((d) => d.dispose());
      envTex.dispose();
      renderer.dispose();
    };
  }, [reducedMotion, qualityTier]);

  if (reducedMotion || fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#07090F]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 25%, rgba(212, 175, 55, 0.14), rgba(22, 59, 138, 0.14) 52%, rgba(7, 9, 15, 0.98) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 opacity-30"
          style={{
            background:
              'linear-gradient(to top, rgba(124, 67, 30, 0.35), rgba(212, 175, 55, 0.06), transparent)',
          }}
        />
      </div>
    );
  }

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden={!explore3D}
        style={{ touchAction: explore3D ? 'none' : 'pan-y' }}
        className={`fixed inset-0 z-0 overflow-hidden ${
          explore3D ? 'cursor-grab active:cursor-grabbing pointer-events-auto' : 'pointer-events-none'
        }`}
      />

      {explore3D && (
        <div
          data-explore-ui="true"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-[#D4AF37]/45 bg-[#090C14]/92 px-4 py-2.5 shadow-2xl max-w-[94vw]"
        >
          <span className="inline-flex items-center gap-2 text-xs text-[#E5C158] font-medium px-1">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'ar'
                ? 'اسحب للالتفاف داخل المعبد · مرّر أو قرّب للتقدم'
                : 'Drag to look around · Scroll or pinch to move'}
            </span>
          </span>
          <button
            type="button"
            onClick={() => resetExploreCamRef.current?.()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#F5EFE2] hover:border-[#D4AF37]/50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'إعادة الضبط' : 'Reset'}</span>
          </button>
          <button
            type="button"
            onClick={onExitExplore3D}
            className="kemet-btn-gold inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'العودة للمحتوى' : 'Return to Content'}</span>
          </button>
        </div>
      )}
    </>
  );
};
