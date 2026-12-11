export type Lang = 'ar' | 'en';

export type PageId =
  | 'home'
  | 'academy'
  | 'hieroglyphs'
  | 'timeline'
  | 'kings'
  | 'museum'
  | 'map'
  | 'historian'
  | 'quest'
  | 'discover'
  | 'galleries'
  | 'images-library';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: {
    ar: string[];
    en: string[];
  };
  correctIndex: number;
  explanation: BilingualText;
  source: BilingualText;
}

export interface EraPhoto {
  id: string;
  src: string;
  title: BilingualText;
  description: BilingualText;
  periodOrDate: BilingualText;
  sourceName: BilingualText;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  attribution: string;
  isCover?: boolean;
}

export interface HistoricalEra {
  id: string;
  order: number;
  name: BilingualText;
  dateRange: BilingualText;
  startYear: number; // negative for BCE
  endYear: number;
  dynasties: BilingualText;
  summary: BilingualText;
  overview: BilingualText;
  keyEvents: BilingualText[];
  famousRulers: BilingualText[];
  achievements: BilingualText[];
  monuments: BilingualText[];
  sources: string[];
  image?: string;
  coverPhoto?: EraPhoto;
  gallery?: EraPhoto[];
  imageAvailabilityNote?: BilingualText;
  accentColor: string;
  quiz: QuizQuestion[];
}

export type FigureCategory = 'king' | 'queen' | 'statesman' | 'general' | 'scholar' | 'architect' | 'priest';

export interface HistoricalFigure {
  id: string;
  name: BilingualText;
  title: BilingualText;
  eraId: string;
  eraLabel: BilingualText;
  dynasty: BilingualText;
  reignPeriod: BilingualText;
  category: FigureCategory;
  chronOrder: number;
  summary?: BilingualText;
  achievements: BilingualText[];
  majorEvents: BilingualText[];
  monuments: BilingualText[];
  sources: string[];
  image?: string;
  sourceName?: BilingualText;
  sourceUrl?: string;
  license?: string;
  isDisputed?: boolean;
  cartoucheGlyphs: string;
}

export type MuseumHallId =
  | 'kings'
  | 'sarcophagi'
  | 'statuary'
  | 'jewelry'
  | 'hieroglyphs'
  | 'daily-life'
  | 'architecture';

export interface MuseumHall {
  id: MuseumHallId;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  bgHex: string;
  accentHex: string;
  fogHex: string;
}

export type ProceduralModelType =
  | 'step-pyramid'
  | 'obelisk'
  | 'sarcophagus'
  | 'scarab-pectoral'
  | 'canopic-shrine'
  | 'rosetta-stele'
  | 'lotus-column';

export interface UnifiedMediaAsset {
  imageUrl: string;
  thumbnailUrl: string;
  fallbackUrl?: string;
  title: BilingualText;
  description: BilingualText;
  sourceUrl: string;
  license: string;
  licenseUrl?: string;
  attribution?: string;
  museum?: BilingualText;
  hall?: BilingualText;
  artifactId?: string;
}

export interface MuseumArtifact {
  id: string;
  hallId: MuseumHallId;
  name: BilingualText;
  approxDate: BilingualText;
  material: BilingualText;
  discoveryLocation: BilingualText;
  currentLocation: BilingualText;
  significance: BilingualText;
  sources: string[];
  representationType: '3d-reconstruction' | '2d-plate';
  modelType?: ProceduralModelType;
  image?: string;
  media?: UnifiedMediaAsset;
  galleryImages?: UnifiedMediaAsset[];
}

export type SiteCategory =
  | 'pyramids'
  | 'temples'
  | 'tombs'
  | 'museums'
  | 'islamic'
  | 'coptic'
  | 'modern';

export interface ArchaeologicalSite {
  id: string;
  nameAr: string;
  nameEn: string;
  governorate: BilingualText;
  governorateId: string;
  category: SiteCategory;
  eraId: string;
  lat: number;
  lng: number;
  era: BilingualText;
  summary: BilingualText;
  visitorInfo: BilingualText;
  officialUrl?: string;
  image?: string;
  imageSource?: string;
}

export interface GeographicRoute {
  id: string;
  name: BilingualText;
  description: BilingualText;
  eraId?: string;
  siteIds: string[];
  color: string;
}

export interface ChronologyItem {
  id: string;
  title: BilingualText;
  yearLabel: BilingualText;
  sortYear: number;
}

export interface TombPuzzleStage {
  id: string;
  chamberTitle: BilingualText;
  narrative: BilingualText;
  glyphClue: string;
  question: BilingualText;
  options: { ar: string[]; en: string[] };
  correctIndex: number;
  factReveal: BilingualText;
}

export interface BadgeDef {
  id: string;
  name: BilingualText;
  description: BilingualText;
  xpThreshold?: number;
}

export interface UserProgressState {
  displayName: string;
  xp: number;
  level: number;
  badges: string[];
  completedEras: string[];
  certificates: string[];
  completedQuests: string[];
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  xp: number;
  level: number;
  badgesCount: number;
}

export interface CulturalItinerary {
  id: string;
  title: BilingualText;
  duration: BilingualText;
  region: BilingualText;
  description: BilingualText;
  stops: BilingualText[];
  tips: BilingualText;
  image: string;
}
