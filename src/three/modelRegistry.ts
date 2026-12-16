export type QualityTier = 'auto' | 'high' | 'balanced' | 'lite';
export type ResolvedQualityTier = 'high' | 'balanced' | 'lite';

export interface ModelAssetMeta {
  id: string;
  url: string;
  lod1Url?: string;
  chunkPriority: 1 | 2 | 3 | 4;
  titleAr: string;
  titleEn: string;
  license: string;
  source: string;
}

export const PHARAONIC_MODEL_REGISTRY: ModelAssetMeta[] = [
  {
    id: 'temple-pylon',
    url: '/models/temple-pylon.glb',
    chunkPriority: 1,
    titleAr: 'البوابة الصرحية الكبرى للمعبد',
    titleEn: 'Grand Battered Temple Pylon',
    license: 'CC0-1.0 / Apache-2.0',
    source: 'KEMET 360 Architectural Archive (Karnak/Edfu Proportions)',
  },
  {
    id: 'papyrus-column',
    url: '/models/papyrus-column-lod0.glb',
    lod1Url: '/models/papyrus-column-lod1.glb',
    chunkPriority: 2,
    titleAr: 'أعمدة البردي الفرعونية المجمعة',
    titleEn: 'Fluted Open-Umbel Papyrus Columns (Instanced + LOD)',
    license: 'CC0-1.0 / Apache-2.0',
    source: 'KEMET 360 Architectural Archive',
  },
  {
    id: 'guardian-statue',
    url: '/models/guardian-statue-lod0.glb',
    lod1Url: '/models/guardian-statue-lod1.glb',
    chunkPriority: 3,
    titleAr: 'تماثيل الحرس الملكي الجالسة',
    titleEn: 'Seated Pharaoh Guardian Colossi (LOD)',
    license: 'CC0-1.0 / Apache-2.0',
    source: 'KEMET 360 Architectural Archive',
  },
  {
    id: 'granite-obelisk',
    url: '/models/granite-obelisk.glb',
    chunkPriority: 4,
    titleAr: 'مسلات الجرانيت الوردي وقمم الإلكتروم',
    titleEn: 'Aswan Granite Obelisks with Electrum Pyramidions',
    license: 'CC0-1.0 / Apache-2.0',
    source: 'KEMET 360 Architectural Archive',
  },
  {
    id: 'temple-brazier',
    url: '/models/temple-brazier.glb',
    chunkPriority: 4,
    titleAr: 'مباخر ومشاعل المعبد البرونزية',
    titleEn: 'Ceremonial Tripod Temple Braziers (Instanced)',
    license: 'CC0-1.0 / Apache-2.0',
    source: 'KEMET 360 Architectural Archive',
  },
  {
    id: 'giza-horizon-pyramids',
    url: '/models/giza-horizon-pyramids.glb',
    chunkPriority: 4,
    titleAr: 'أفق أهرامات الجيزة البعيدة',
    titleEn: 'Distant Giza Plateau Pyramids Silhouette',
    license: 'CC0-1.0 / Apache-2.0',
    source: 'KEMET 360 Architectural Archive',
  },
];
