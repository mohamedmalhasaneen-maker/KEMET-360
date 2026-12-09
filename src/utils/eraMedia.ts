import type { EraPhoto, HistoricalEra } from '../types';

export const REQUIRED_ERA_IDS = [
  'predynastic',
  'early-dynastic',
  'old-kingdom',
  'first-intermediate',
  'middle-kingdom',
  'second-intermediate',
  'new-kingdom',
  'third-intermediate',
  'late-period',
  'ptolemaic',
  'roman',
  'islamic',
  'modern',
] as const;

export const MIN_ZOOM_SCALE = 1;
export const MAX_ZOOM_SCALE = 3;

export function clampZoomScale(scale: number): number {
  if (!Number.isFinite(scale)) return MIN_ZOOM_SCALE;
  return Math.min(MAX_ZOOM_SCALE, Math.max(MIN_ZOOM_SCALE, Number(scale.toFixed(2))));
}

export function stepGalleryIndex(current: number, delta: -1 | 1, total: number): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

export function getEraAllPhotos(era: HistoricalEra): EraPhoto[] {
  const seen = new Set<string>();
  const list: EraPhoto[] = [];

  if (era.coverPhoto) {
    seen.add(era.coverPhoto.id);
    list.push(era.coverPhoto);
  }

  for (const photo of era.gallery ?? []) {
    if (!seen.has(photo.id)) {
      seen.add(photo.id);
      list.push(photo);
    }
  }

  return list;
}

export interface EraMediaValidationIssue {
  eraId: string;
  message: string;
}

export function validateEraMediaIntegrity(eras: HistoricalEra[]): EraMediaValidationIssue[] {
  const issues: EraMediaValidationIssue[] = [];
  const byId = new Map(eras.map((e) => [e.id, e]));

  for (const reqId of REQUIRED_ERA_IDS) {
    if (!byId.has(reqId)) {
      issues.push({ eraId: reqId, message: `Missing required era: ${reqId}` });
    }
  }

  for (const era of eras) {
    if (era.image && era.image.includes('/src/assets/images/')) {
      issues.push({ eraId: era.id, message: 'Era uses deprecated generated asset path' });
    }
    if (!era.coverPhoto) {
      issues.push({ eraId: era.id, message: 'Missing coverPhoto' });
    }
    const galleryCount = era.gallery?.length ?? 0;
    if (galleryCount < 4 || galleryCount > 8) {
      issues.push({
        eraId: era.id,
        message: `Gallery must have 4-8 additional photos (found ${galleryCount})`,
      });
    }

    const photos = getEraAllPhotos(era);
    for (const p of photos) {
      if (!p.src.startsWith('/era-photos/')) {
        issues.push({ eraId: era.id, message: `Photo ${p.id} does not point to /era-photos/` });
      }
      if (!p.sourceUrl.startsWith('https://commons.wikimedia.org/wiki/File:')) {
        issues.push({ eraId: era.id, message: `Photo ${p.id} missing Wikimedia Commons URL` });
      }
      if (!p.license.trim() || !p.attribution.trim()) {
        issues.push({ eraId: era.id, message: `Photo ${p.id} missing license or attribution` });
      }
      if (!p.title.ar.trim() || !p.description.ar.trim() || !p.periodOrDate.ar.trim()) {
        issues.push({ eraId: era.id, message: `Photo ${p.id} missing required Arabic metadata` });
      }
    }
  }

  return issues;
}
