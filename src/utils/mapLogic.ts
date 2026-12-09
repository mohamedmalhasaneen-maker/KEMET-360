import type { ArchaeologicalSite, GeographicRoute, Lang, SiteCategory } from '../types';

export const EGYPT_BOUNDS: [[number, number], [number, number]] = [
  [21.7, 24.7],
  [31.7, 36.9],
];

export const EGYPT_CENTER: [number, number] = [26.8206, 30.8025];
export const EGYPT_DEFAULT_ZOOM = 6;

export interface SiteFilterOptions {
  search?: string;
  category?: 'all' | SiteCategory;
  governorate?: string;
  eraId?: string;
}

export function filterSites(
  sites: ArchaeologicalSite[],
  filters: SiteFilterOptions,
): ArchaeologicalSite[] {
  const q = (filters.search ?? '').trim().toLowerCase();
  const category = filters.category ?? 'all';
  const governorate = filters.governorate ?? 'all';
  const eraId = filters.eraId ?? 'all';

  return sites.filter((site) => {
    if (category !== 'all' && site.category !== category) return false;
    if (governorate !== 'all' && site.governorateId !== governorate) return false;
    if (eraId !== 'all' && site.eraId !== eraId) return false;
    if (!q) return true;
    return (
      site.nameAr.toLowerCase().includes(q) ||
      site.nameEn.toLowerCase().includes(q) ||
      site.governorate.ar.toLowerCase().includes(q) ||
      site.governorate.en.toLowerCase().includes(q) ||
      site.era.ar.toLowerCase().includes(q) ||
      site.era.en.toLowerCase().includes(q)
    );
  });
}

export function computeHaversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(1));
}

export function getRouteGeometry(
  route: GeographicRoute,
  sites: ArchaeologicalSite[],
): {
  points: [number, number][];
  totalKm: number;
  resolvedSites: ArchaeologicalSite[];
} {
  const byId = new Map(sites.map((s) => [s.id, s]));
  const resolvedSites: ArchaeologicalSite[] = [];

  for (const id of route.siteIds) {
    const found = byId.get(id);
    if (found) resolvedSites.push(found);
  }

  const points: [number, number][] = resolvedSites.map((s) => [s.lat, s.lng]);
  let totalKm = 0;
  for (let i = 1; i < resolvedSites.length; i++) {
    totalKm += computeHaversineKm(
      resolvedSites[i - 1].lat,
      resolvedSites[i - 1].lng,
      resolvedSites[i].lat,
      resolvedSites[i].lng,
    );
  }

  return {
    points,
    totalKm: Number(totalKm.toFixed(1)),
    resolvedSites,
  };
}

export function formatCoordinates(lat: number, lng: number, lang: Lang): string {
  const latStr = lat.toFixed(4);
  const lngStr = lng.toFixed(4);
  return lang === 'ar'
    ? `${latStr}° شمالاً، ${lngStr}° شرقًا`
    : `${latStr}° N, ${lngStr}° E`;
}

export function isWithinEgyptCoordinates(lat: number, lng: number): boolean {
  return lat >= 21.5 && lat <= 32.0 && lng >= 24.5 && lng <= 37.0;
}
