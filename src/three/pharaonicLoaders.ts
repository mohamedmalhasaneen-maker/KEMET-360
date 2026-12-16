import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import type { PharaonicMaterialPool } from './pharaonicMaterials';

export interface LoadedGltfAsset {
  scene: THREE.Group;
  dispose: () => void;
}

export class PharaonicAssetLoader {
  private readonly gltfLoader: GLTFLoader;
  private readonly dracoLoader: DRACOLoader;
  private readonly trackedGeometries = new Set<THREE.BufferGeometry>();
  private readonly trackedTempMaterials = new Set<THREE.Material>();

  constructor() {
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('/draco/');

    this.gltfLoader = new GLTFLoader();
    this.gltfLoader.setDRACOLoader(this.dracoLoader);
    this.gltfLoader.setMeshoptDecoder(MeshoptDecoder);
  }

  async loadGlb(
    url: string,
    materialPool: PharaonicMaterialPool,
    castShadow: boolean,
    receiveShadow: boolean,
  ): Promise<THREE.Group> {
    const gltf = await new Promise<GLTF>((resolve, reject) => {
      this.gltfLoader.load(url, resolve, undefined, reject);
    });

    const root = gltf.scene;
    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        this.trackedGeometries.add(mesh.geometry);

        // Dispose GLB placeholder material(s) and swap in shared cached PBR material pool
        const prevMat = mesh.material;
        const slotName =
          mesh.name ||
          (Array.isArray(prevMat) ? prevMat[0]?.name : prevMat?.name) ||
          'sandstone';

        if (Array.isArray(prevMat)) {
          prevMat.forEach((m) => this.trackedTempMaterials.add(m));
        } else if (prevMat) {
          this.trackedTempMaterials.add(prevMat);
        }

        mesh.material = materialPool.getBySlotName(slotName);
        mesh.castShadow = castShadow;
        mesh.receiveShadow = receiveShadow;
      }
    });

    // Immediately release unused placeholder GLB materials
    this.trackedTempMaterials.forEach((m) => m.dispose());
    this.trackedTempMaterials.clear();

    return root;
  }

  /**
   * Converts a loaded GLB Group (merged by material slot) into a set of THREE.InstancedMesh objects
   * for ultra-low draw-call rendering of repeated Pharaonic structures (columns, braziers).
   */
  buildInstancedGroup(
    templateRoot: THREE.Group,
    transforms: Array<{ position: THREE.Vector3; rotationY?: number; scale?: number }>,
    castShadow: boolean,
    receiveShadow: boolean,
  ): THREE.Group {
    const instancedContainer = new THREE.Group();
    const dummy = new THREE.Object3D();

    templateRoot.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const inst = new THREE.InstancedMesh(
          mesh.geometry,
          mesh.material,
          transforms.length,
        );
        inst.castShadow = castShadow;
        inst.receiveShadow = receiveShadow;

        transforms.forEach((t, idx) => {
          dummy.position.copy(t.position);
          dummy.rotation.set(0, t.rotationY ?? 0, 0);
          dummy.scale.setScalar(t.scale ?? 1);
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);
        });

        inst.instanceMatrix.needsUpdate = true;
        inst.computeBoundingSphere();
        instancedContainer.add(inst);
      }
    });

    return instancedContainer;
  }

  dispose(): void {
    this.trackedGeometries.forEach((g) => g.dispose());
    this.trackedGeometries.clear();
    this.trackedTempMaterials.forEach((m) => m.dispose());
    this.trackedTempMaterials.clear();
    this.dracoLoader.dispose();
  }
}
