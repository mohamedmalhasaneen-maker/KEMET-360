# KEMET 360 — 3D Assets Attribution & License Registry

All architectural 3D GLB assets in `/public/models/` are original procedural Pharaonic heritage geometries engineered specifically for **KEMET 360** using Three.js and `GLTFExporter`, inspired by classical New Kingdom temple proportions (Karnak, Luxor, Edfu, and the Giza Plateau).

| Asset File | Subject | LOD / Optimization | License | Author / Source |
|---|---|---|---|---|
| `temple-pylon.glb` | Twin Battered Egyptian Temple Pylon & Winged Solar Disc Gateway | Merged by PBR material slot (`sandstone`, `gold`, `lapis`, `obsidian`) | CC0-1.0 / Apache-2.0 | KEMET 360 Studio (`scripts/generatePharaonicGlbs.ts`) |
| `papyrus-column-lod0.glb` | Fluted Open-Umbel Papyrus Temple Column (High Detail) | 24-segment Lathe + 8 reed flutes (`InstancedMesh` ready) | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |
| `papyrus-column-lod1.glb` | Open-Umbel Papyrus Temple Column (Distance / Lite LOD1) | 10-segment simplified Lathe (~72% polygon reduction) | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |
| `guardian-statue-lod0.glb` | Seated Royal Pharaoh Guardian Colossus (Nemes, Usekh, Pschent) | Composite merged bevel geometry (`obsidian`, `gold`, `lapis`) | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |
| `guardian-statue-lod1.glb` | Seated Royal Pharaoh Guardian Colossus (Distance / Lite LOD1) | Reduced segment & non-beveled silhouette (~70% polygon reduction) | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |
| `granite-obelisk.glb` | Monolithic Aswan Granite Obelisk with Electrum Pyramidion | Merged granite shaft & plinth + gold cap | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |
| `temple-brazier.glb` | Ceremonial Tripod Lotus Brazier with Warm Ember Bowl | `InstancedMesh` ready for avenue pairs | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |
| `giza-horizon-pyramids.glb` | Distant Giza Plateau Pyramids Silhouette | Ultra-low-poly horizon landmarks (< 40 triangles) | CC0-1.0 / Apache-2.0 | KEMET 360 Studio |

## Compression & Decoding Support
- `GLTFLoader` is configured with local self-hosted **Draco Decoder** (`/draco/draco_decoder.wasm`) and Three.js **MeshoptDecoder** (`meshopt_decoder.module.js`), sourced from `three` (MIT License).
- All PBR textures (Sandstone albedo/normal/roughness, Granite, Desert sand ripples, Hieroglyphic relief panels) are generated deterministically via `CanvasTexture` / `DataTexture` in `src/three/pharaonicTextures.ts` with proper `SRGBColorSpace` / linear `NoColorSpace` separation and anisotropic filtering.
