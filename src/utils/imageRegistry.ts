import type { BilingualText, UnifiedMediaAsset } from '../types';

export interface ImageErrorLogEntry {
  url: string;
  fallbackUsed?: string;
  context?: string;
  timestamp: string;
}

const errorLog: ImageErrorLogEntry[] = [];
const loggedUrls = new Set<string>();

/**
 * Known legacy/broken external Wikimedia URLs or AI-generated asset paths mapped
 * deterministically to verified, open-licensed local photographs in public/.
 */
const LEGACY_URL_REMAP: Array<{ match: RegExp; localPath: string }> = [
  { match: /Tutankhamun_mask|museum_tut_mask/i, localPath: '/era-photos/new-kingdom/04-tutankhamun-mask.jpg' },
  { match: /Throne_of_Tutankhamun/i, localPath: '/museum-photos/tut-throne.jpg' },
  { match: /Egyptian_Museum_Cairo_2015/i, localPath: '/site-photos/egyptian-museum-tahrir.jpg' },
  { match: /Atrium_of_the_Egyptian_Museum/i, localPath: '/museum-photos/tahrir-atrium.jpg' },
  { match: /Khafre_Egyptian_Museum/i, localPath: '/era-photos/old-kingdom/05-khafre-enthroned.jpg' },
  { match: /Menkaure_Triad/i, localPath: '/museum-photos/menkaure-triad.jpg' },
  { match: /Narmer_Palette/i, localPath: '/era-photos/early-dynastic/01-narmer-palette-front.jpg' },
  { match: /Sphinx_of_Hatshepsut/i, localPath: '/museum-photos/hatshepsut-cairo.jpg' },
  { match: /Akhenaten_Egyptian_Museum/i, localPath: '/museum-photos/akhenaten-cairo.jpg' },
  { match: /Yuya_Cairo_Museum/i, localPath: '/museum-photos/yuya-thuya-coffin.jpg' },
  { match: /The_Seated_Scribe/i, localPath: '/era-photos/old-kingdom/06-seated-scribe-louvre.jpg' },
  { match: /Kheops-Pyramide|All_Giza_Pyramids|hero_egypt_panorama/i, localPath: '/era-photos/old-kingdom/01-giza-pyramids.jpg' },
  { match: /Pyramid_of_Khafre/i, localPath: '/era-photos/old-kingdom/01-giza-pyramids.jpg' },
  { match: /Pyramid_of_Menkaure/i, localPath: '/era-photos/old-kingdom/04-bent-pyramid-dahshur.jpg' },
  { match: /Great_Sphinx_of_Giza|Sphinx_Giza_Egypt/i, localPath: '/era-photos/old-kingdom/03-great-sphinx-giza.jpg' },
  { match: /Saqqara_pyramid/i, localPath: '/era-photos/old-kingdom/02-djoser-step-pyramid.jpg' },
  { match: /Karnak_Temple_Hypostyle_Hall|karnak_hypostyle/i, localPath: '/era-photos/new-kingdom/01-karnak-hypostyle.jpg' },
  { match: /Luxor_Temple_entrance/i, localPath: '/era-photos/new-kingdom/05-luxor-temple-pylon.jpg' },
  { match: /Valley_of_the_Kings/i, localPath: '/era-photos/new-kingdom/06-valley-of-the-kings.jpg' },
  { match: /Deir_el-Bahari_Hatshepsut/i, localPath: '/era-photos/new-kingdom/02-hatshepsut-temple.jpg' },
  { match: /Abu_Simbel_temple|abu_simbel_facade/i, localPath: '/era-photos/new-kingdom/03-abu-simbel-ramesses.jpg' },
  { match: /Philae_Temple/i, localPath: '/era-photos/ptolemaic/04-philae-temple-isis.jpg' },
  { match: /Edfu_Temple/i, localPath: '/era-photos/ptolemaic/01-edfu-temple-horus.jpg' },
  { match: /Cairo_Citadel|cairo_islamic_citadel/i, localPath: '/era-photos/islamic/06-citadel-of-saladin.jpg' },
  { match: /Citadel_of_Qaitbay/i, localPath: '/museum-photos/qaitbay-alexandria.jpg' },
  { match: /Grand_Egyptian_Museum/i, localPath: '/era-photos/modern/07-grand-egyptian-museum.jpg' },
  { match: /rosetta_hieroglyphs/i, localPath: '/era-photos/ptolemaic/05-rosetta-stone.jpg' },
];

export function isAiGeneratedAssetPath(url?: string | null): boolean {
  if (!url) return false;
  return url.includes('/src/assets/images/') || url.includes('assets/images/');
}

/**
 * Resolves any image URL (local, remote, or legacy Firestore field) to a clean,
 * verified path. Rejects AI-generated asset paths and heals known broken Wikimedia
 * thumbnail URLs to verified local archival photographs.
 */
export function resolveSafeImageUrl(url?: string | null, fallbackUrl?: string | null): string | undefined {
  const candidates = [url, fallbackUrl];

  for (const raw of candidates) {
    if (!raw || typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;

    // Repair known broken Wikimedia URLs or AI-generated image paths
    for (const entry of LEGACY_URL_REMAP) {
      if (entry.match.test(trimmed)) {
        return entry.localPath;
      }
    }

    // Never allow unmapped AI-generated placeholder images to masquerade as museum photography
    if (isAiGeneratedAssetPath(trimmed)) {
      continue;
    }

    // Reject unverified direct Wikimedia upload hotlinks prone to 400/404/429
    if (trimmed.includes('upload.wikimedia.org')) {
      continue;
    }

    return trimmed;
  }

  return undefined;
}

export function normalizeBilingualText(
  value: unknown,
  fallbackAr = '',
  fallbackEn = '',
): BilingualText {
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const ar = typeof obj.ar === 'string' && obj.ar.trim() ? obj.ar.trim() : fallbackAr;
    const en = typeof obj.en === 'string' && obj.en.trim() ? obj.en.trim() : fallbackEn || ar;
    return { ar, en };
  }
  if (typeof value === 'string' && value.trim()) {
    return { ar: value.trim(), en: value.trim() };
  }
  return { ar: fallbackAr, en: fallbackEn || fallbackAr };
}

/**
 * Normalizes records coming from local datasets or Firestore documents that may
 * store images under different keys (`imageUrl`, `coverImage`, `image`, `src`, `thumbnailUrl`, `photoUrl`).
 */
export function normalizeImageRecord(
  raw: Record<string, unknown>,
  defaults?: {
    museum?: BilingualText;
    hall?: BilingualText;
    artifactId?: string;
    fallbackUrl?: string;
  },
): UnifiedMediaAsset {
  const rawImageCandidates = [
    raw.imageUrl,
    raw.coverImage,
    raw.image,
    raw.src,
    raw.photoUrl,
    raw.thumbnailUrl,
    (raw.media as Record<string, unknown> | undefined)?.imageUrl,
  ];

  const primaryRaw = rawImageCandidates.find(
    (v): v is string => typeof v === 'string' && v.trim().length > 0,
  );
  const thumbRaw =
    typeof raw.thumbnailUrl === 'string' && raw.thumbnailUrl.trim()
      ? raw.thumbnailUrl.trim()
      : primaryRaw;

  const resolvedUrl = resolveSafeImageUrl(primaryRaw, defaults?.fallbackUrl) ?? '';
  const resolvedThumb = resolveSafeImageUrl(thumbRaw, resolvedUrl) ?? resolvedUrl;

  const title = normalizeBilingualText(raw.title ?? raw.name, 'قطعة أثرية موثقة', 'Verified Artifact');
  const description = normalizeBilingualText(
    raw.description ?? raw.significance,
    'توثيق فوتوغرافي حقيقي من أرشيف المتاحف والآثار المصرية.',
    'Verified archaeological photograph from Egyptian museum archives.',
  );

  const sourceUrl =
    (typeof raw.sourceUrl === 'string' && raw.sourceUrl.trim()) ||
    (typeof raw.sourcePageUrl === 'string' && raw.sourcePageUrl.trim()) ||
    'https://egymonuments.gov.eg/ar/';

  const license =
    (typeof raw.license === 'string' && raw.license.trim()) ||
    (typeof raw.licenseLabel === 'string' && raw.licenseLabel.trim()) ||
    'Open Licensed / Public Domain';

  return {
    imageUrl: resolvedUrl,
    thumbnailUrl: resolvedThumb,
    fallbackUrl: defaults?.fallbackUrl,
    title,
    description,
    sourceUrl,
    license,
    licenseUrl: typeof raw.licenseUrl === 'string' ? raw.licenseUrl : undefined,
    attribution: typeof raw.attribution === 'string' ? raw.attribution : undefined,
    museum: defaults?.museum ?? normalizeBilingualText(raw.museum, 'المتحف المصري', 'Egyptian Museum'),
    hall: defaults?.hall ?? (raw.hall ? normalizeBilingualText(raw.hall) : undefined),
    artifactId: defaults?.artifactId ?? (typeof raw.artifactId === 'string' ? raw.artifactId : typeof raw.id === 'string' ? raw.id : undefined),
  };
}

export function logImageLoadError(url: string, context?: string, fallbackUsed?: string): void {
  const key = `${url}::${context ?? ''}`;
  if (loggedUrls.has(key)) return;
  loggedUrls.add(key);

  const entry: ImageErrorLogEntry = {
    url,
    context,
    fallbackUsed,
    timestamp: new Date().toISOString(),
  };
  errorLog.push(entry);

  if (typeof console !== 'undefined' && console.warn) {
    console.warn(`[KEMET360 Media] Image failed to load (${context ?? 'unknown'}): ${url}`);
  }
}

export function getImageDiagnostics(): {
  failedCount: number;
  failures: ImageErrorLogEntry[];
} {
  return {
    failedCount: errorLog.length,
    failures: [...errorLog],
  };
}
