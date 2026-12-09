import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  AlertTriangle,
  Crosshair,
  Eye,
  EyeOff,
  Globe,
  Layers,
  RefreshCw,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ArchaeologicalSite, GeographicRoute, Lang } from '../types';
import { CATEGORY_LABELS } from '../i18n/translations';
import { EGYPT_BOUNDS, formatCoordinates, getRouteGeometry } from '../utils/mapLogic';

type BaseLayerMode = 'satellite' | 'osm';

interface EgyptSatelliteMapProps {
  sites: ArchaeologicalSite[];
  allSites: ArchaeologicalSite[];
  activeSiteId: string | null;
  focusRequestTick: number;
  activeRoute: GeographicRoute | null;
  lang: Lang;
  onSelectSite: (siteId: string) => void;
  onInspectSiteDetails: (siteId: string) => void;
  onOpenAcademy: (eraId: string) => void;
  onOpenTimeline: (eraId: string) => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildMarkerIcon(isSelected: boolean): L.DivIcon {
  const size = isSelected ? 30 : 22;
  const fill = isSelected ? '#E5C158' : '#2563EB';
  const stroke = isSelected ? '#090B0F' : '#F5EFE2';
  const ring = isSelected
    ? '<span style="position:absolute;inset:-5px;border-radius:9999px;border:2px solid rgba(229,193,88,0.7);pointer-events:none;"></span>'
    : '';
  return L.divIcon({
    className: 'egypt360-custom-pin',
    html: `<div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;">
      ${ring}
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,0.65));">
        <path d="M12 2C7.8 2 4.5 5.3 4.5 9.5c0 5.4 7.5 12.5 7.5 12.5s7.5-7.1 7.5-12.5C19.5 5.3 16.2 2 12 2z" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="12" cy="9.5" r="3" fill="#090B0F"/>
      </svg>
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
  });
}

export const EgyptSatelliteMap: React.FC<EgyptSatelliteMapProps> = ({
  sites,
  allSites,
  activeSiteId,
  focusRequestTick,
  activeRoute,
  lang,
  onSelectSite,
  onInspectSiteDetails,
  onOpenAcademy,
  onOpenTimeline,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayerRef = useRef<L.TileLayer | null>(null);
  const labelsLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const routeGroupRef = useRef<L.LayerGroup | null>(null);
  const userGroupRef = useRef<L.LayerGroup | null>(null);
  const callbacksRef = useRef({
    onSelectSite,
    onInspectSiteDetails,
    onOpenAcademy,
    onOpenTimeline,
  });

  callbacksRef.current = {
    onSelectSite,
    onInspectSiteDetails,
    onOpenAcademy,
    onOpenTimeline,
  };

  const [baseMode, setBaseMode] = useState<BaseLayerMode>('satellite');
  const [showPlaceLabels, setShowPlaceLabels] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const [tileErrorCount, setTileErrorCount] = useState(0);
  const [tileLoadedCount, setTileLoadedCount] = useState(0);
  const [geoStatus, setGeoStatus] = useState<{ type: 'error' | 'info'; text: string } | null>(null);
  const [locating, setLocating] = useState(false);

  // Track browser online / offline status cleanly
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setTileErrorCount(0);
    };
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Initialize Leaflet Map once and frame all of Egypt
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      minZoom: 5,
      maxZoom: 18,
      worldCopyJump: false,
      maxBounds: [
        [18.0, 20.0],
        [35.0, 41.0],
      ],
      maxBoundsViscosity: 0.75,
    });

    map.fitBounds(EGYPT_BOUNDS, { padding: [18, 18] });

    const markersGroup = L.layerGroup().addTo(map);
    const routeGroup = L.layerGroup().addTo(map);
    const userGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    markersGroupRef.current = markersGroup;
    routeGroupRef.current = routeGroup;
    userGroupRef.current = userGroup;

    // Handle popup button clicks cleanly via event delegation
    map.on('popupopen', (ev) => {
      const popupEl = ev.popup.getElement();
      if (!popupEl) return;
      const detailsBtn = popupEl.querySelector<HTMLButtonElement>('[data-map-action="details"]');
      const academyBtn = popupEl.querySelector<HTMLButtonElement>('[data-map-action="academy"]');
      const timelineBtn = popupEl.querySelector<HTMLButtonElement>('[data-map-action="timeline"]');

      detailsBtn?.addEventListener('click', () => {
        const sid = detailsBtn.dataset.siteId;
        if (sid) callbacksRef.current.onInspectSiteDetails(sid);
      });
      academyBtn?.addEventListener('click', () => {
        const eid = academyBtn.dataset.eraId;
        if (eid) callbacksRef.current.onOpenAcademy(eid);
      });
      timelineBtn?.addEventListener('click', () => {
        const eid = timelineBtn.dataset.eraId;
        if (eid) callbacksRef.current.onOpenTimeline(eid);
      });
    });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      baseLayerRef.current = null;
      labelsLayerRef.current = null;
      markersGroupRef.current = null;
      routeGroupRef.current = null;
      userGroupRef.current = null;
      markersByIdRef.current.clear();
    };
  }, []);

  // Manage Base Tile Layer (Esri World Imagery or OpenStreetMap) and optional Esri Places/Roads Overlay
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (baseLayerRef.current) {
      map.removeLayer(baseLayerRef.current);
      baseLayerRef.current = null;
    }
    if (labelsLayerRef.current) {
      map.removeLayer(labelsLayerRef.current);
      labelsLayerRef.current = null;
    }

    setTileErrorCount(0);
    setTileLoadedCount(0);

    const layerUrl =
      baseMode === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const attribution =
      baseMode === 'satellite'
        ? 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
        : '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer noopener">OpenStreetMap</a> contributors';

    const baseLayer = L.tileLayer(layerUrl, {
      attribution,
      maxZoom: baseMode === 'satellite' ? 18 : 19,
      minZoom: 5,
      updateWhenIdle: true,
      keepBuffer: 2,
      crossOrigin: true,
    });

    baseLayer.on('tileload', () => {
      setTileLoadedCount((c) => c + 1);
    });
    baseLayer.on('tileerror', () => {
      setTileErrorCount((c) => c + 1);
    });

    baseLayer.addTo(map);
    baseLayerRef.current = baseLayer;

    // Reference overlay (governorates, major cities, roads, Nile labels) when toggled on over satellite
    if (baseMode === 'satellite' && showPlaceLabels) {
      const labelsOverlay = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Labels &copy; Esri',
          maxZoom: 18,
          minZoom: 5,
          pane: 'overlayPane',
          updateWhenIdle: true,
          crossOrigin: true,
        },
      );
      labelsOverlay.addTo(map);
      labelsLayerRef.current = labelsOverlay;
    }
  }, [baseMode, showPlaceLabels]);

  // Render Archaeological Site Markers & Popups
  useEffect(() => {
    const markersGroup = markersGroupRef.current;
    if (!markersGroup) return;

    markersGroup.clearLayers();
    markersByIdRef.current.clear();

    if (!showMarkers) return;

    for (const site of sites) {
      const isSelected = site.id === activeSiteId;
      const siteName = lang === 'ar' ? site.nameAr : site.nameEn;
      const categoryLabel = CATEGORY_LABELS[site.category][lang];
      const coordText = formatCoordinates(site.lat, site.lng, lang);

      const marker = L.marker([site.lat, site.lng], {
        icon: buildMarkerIcon(isSelected),
        zIndexOffset: isSelected ? 600 : 100,
        title: siteName,
      });

      marker.bindTooltip(escapeHtml(siteName), {
        direction: 'top',
        offset: [0, isSelected ? -28 : -20],
        className: 'egypt360-tooltip',
      });

      const dirAttr = lang === 'ar' ? 'rtl' : 'ltr';
      const imgHtml = site.image
        ? `<div style="width:100%;height:124px;overflow:hidden;border-bottom:1px solid rgba(255,255,255,0.1);background:#080B12;">
             <img src="${escapeHtml(site.image)}" alt="${escapeHtml(siteName)}" style="width:100%;height:124px;object-fit:cover;display:block;" loading="lazy" />
           </div>`
        : '';

      const popupHtml = `
        <div dir="${dirAttr}" style="font-family:Cairo,system-ui,sans-serif;text-align:start;">
          ${imgHtml}
          <div style="padding:12px;display:flex;flex-direction:column;gap:8px;">
            <div>
              <div style="font-size:11px;color:#E5C158;font-weight:600;">${escapeHtml(categoryLabel)} · ${escapeHtml(site.governorate[lang])}</div>
              <div style="font-size:14px;font-weight:700;color:#F5EFE2;line-height:1.35;margin-top:2px;">${escapeHtml(siteName)}</div>
            </div>
            <div style="font-size:11px;color:#60A5FA;font-weight:600;">${escapeHtml(site.era[lang])}</div>
            <p style="font-size:11.5px;color:#D9CEB8;line-height:1.45;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
              ${escapeHtml(site.summary[lang])}
            </p>
            <div style="font-size:10.5px;color:#8E826D;font-family:'JetBrains Mono',monospace;">
              ${escapeHtml(coordText)}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:4px;border-top:1px solid rgba(255,255,255,0.08);">
              <button type="button" data-map-action="details" data-site-id="${escapeHtml(site.id)}"
                style="flex:1;min-width:110px;background:#D4AF37;color:#090B0F;border:none;border-radius:6px;padding:6px 8px;font-size:11px;font-weight:700;cursor:pointer;">
                ${lang === 'ar' ? 'بطاقة التفاصيل' : 'Full Dossier'}
              </button>
              <button type="button" data-map-action="academy" data-era-id="${escapeHtml(site.eraId)}"
                style="background:rgba(255,255,255,0.07);color:#F5EFE2;border:1px solid rgba(255,255,255,0.16);border-radius:6px;padding:6px 8px;font-size:11px;font-weight:600;cursor:pointer;">
                ${lang === 'ar' ? 'الأكاديمية' : 'Academy'}
              </button>
              <button type="button" data-map-action="timeline" data-era-id="${escapeHtml(site.eraId)}"
                style="background:rgba(255,255,255,0.07);color:#F5EFE2;border:1px solid rgba(255,255,255,0.16);border-radius:6px;padding:6px 8px;font-size:11px;font-weight:600;cursor:pointer;">
                ${lang === 'ar' ? 'الخط الزمني' : 'Timeline'}
              </button>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, {
        className: 'egypt360-popup',
        maxWidth: 280,
        minWidth: 250,
        autoPan: true,
        autoPanPaddingTopLeft: L.point(16, 20),
        autoPanPaddingBottomRight: L.point(16, 16),
      });

      marker.on('click', () => {
        callbacksRef.current.onSelectSite(site.id);
      });

      marker.addTo(markersGroup);
      markersByIdRef.current.set(site.id, marker);
    }
  }, [sites, activeSiteId, showMarkers, lang]);

  // Focus & open popup when user explicitly requests focus on a site (directory click / deep-link)
  useEffect(() => {
    if (focusRequestTick === 0 || !activeSiteId) return;
    const map = mapRef.current;
    const targetSite = sites.find((s) => s.id === activeSiteId) ?? allSites.find((s) => s.id === activeSiteId);
    if (!map || !targetSite) return;

    const openTargetPopup = () => {
      const marker = markersByIdRef.current.get(targetSite.id);
      if (marker && showMarkers) {
        marker.openPopup();
      }
    };

    map.once('moveend', openTargetPopup);
    map.flyTo([targetSite.lat, targetSite.lng], Math.max(map.getZoom(), 11), {
      duration: 0.65,
    });

    return () => {
      map.off('moveend', openTargetPopup);
    };
  }, [focusRequestTick, activeSiteId, sites, allSites, showMarkers]);

  // Render Geographical Corridor Route Polyline when selected
  useEffect(() => {
    const map = mapRef.current;
    const routeGroup = routeGroupRef.current;
    if (!map || !routeGroup) return;

    routeGroup.clearLayers();
    if (!activeRoute) return;

    const geom = getRouteGeometry(activeRoute, allSites);
    if (geom.points.length < 2) return;

    L.polyline(geom.points, {
      color: activeRoute.color,
      weight: 3.5,
      opacity: 0.88,
      dashArray: '8 6',
    }).addTo(routeGroup);

    geom.resolvedSites.forEach((s, idx) => {
      L.circleMarker([s.lat, s.lng], {
        radius: 5,
        color: '#090B0F',
        weight: 1.5,
        fillColor: activeRoute.color,
        fillOpacity: 1,
      })
        .bindTooltip(`${idx + 1}. ${lang === 'ar' ? s.nameAr : s.nameEn}`, {
          className: 'egypt360-tooltip',
        })
        .addTo(routeGroup);
    });

    map.flyToBounds(L.latLngBounds(geom.points), {
      padding: [36, 36],
      duration: 0.8,
      maxZoom: 12,
    });
  }, [activeRoute, allSites, lang]);

  const handleResetEgyptView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.closePopup();
    map.flyToBounds(EGYPT_BOUNDS, { padding: [18, 18], duration: 0.7 });
  };

  const handleLocateUser = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus({
        type: 'error',
        text:
          lang === 'ar'
            ? 'متصفحك لا يدعم خدمة تحديد الموقع الجغرافي.'
            : 'Your browser does not support geolocation.',
      });
      return;
    }

    setLocating(true);
    setGeoStatus(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const { latitude, longitude, accuracy } = pos.coords;
        const map = mapRef.current;
        const userGroup = userGroupRef.current;
        if (!map || !userGroup) return;

        userGroup.clearLayers();
        L.circle([latitude, longitude], {
          radius: Math.min(accuracy, 5000),
          color: '#38BDF8',
          fillColor: '#38BDF8',
          fillOpacity: 0.14,
          weight: 1.5,
        }).addTo(userGroup);

        L.circleMarker([latitude, longitude], {
          radius: 8,
          color: '#FFFFFF',
          weight: 2.5,
          fillColor: '#0284C7',
          fillOpacity: 1,
        })
          .bindTooltip(lang === 'ar' ? 'موقعك الحالي' : 'Your Current Location', {
            permanent: false,
            className: 'egypt360-tooltip',
          })
          .addTo(userGroup);

        map.flyTo([latitude, longitude], 12, { duration: 0.85 });
        setGeoStatus({
          type: 'info',
          text:
            lang === 'ar'
              ? `تم تحديد موقعك (${formatCoordinates(latitude, longitude, lang)})`
              : `Location found (${formatCoordinates(latitude, longitude, lang)})`,
        });
      },
      (err) => {
        setLocating(false);
        const denied = err.code === err.PERMISSION_DENIED;
        setGeoStatus({
          type: 'error',
          text: denied
            ? lang === 'ar'
              ? 'لم يتم منح إذن الوصول للموقع. يمكنك السماح به من إعدادات المتصفح.'
              : 'Location permission denied. Enable location access in browser settings to center on you.'
            : lang === 'ar'
              ? 'تعذر تحديد موقعك حاليًا. تأكد من تفعيل خدمة الموقع.'
              : 'Unable to determine current location right now.',
        });
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 },
    );
  };

  const handleRetryTiles = () => {
    setTileErrorCount(0);
    baseLayerRef.current?.redraw();
    labelsLayerRef.current?.redraw();
  };

  const showTileOutageWarning = isOffline || (tileErrorCount >= 4 && tileLoadedCount === 0);

  return (
    <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0C1018] p-3 sm:p-4 space-y-3">
      {/* Map Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Base Map Mode: Esri Satellite vs OpenStreetMap */}
          <div
            className="inline-flex rounded-lg border border-white/15 bg-[#11151E] p-0.5"
            role="group"
            aria-label={lang === 'ar' ? 'مزود الخريطة' : 'Map tile provider'}
          >
            <button
              type="button"
              onClick={() => setBaseMode('satellite')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                baseMode === 'satellite'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'text-[#D9CEB8] hover:text-[#E5C158]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'أقمار صناعية (Esri)' : 'Satellite (Esri)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setBaseMode('osm')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                baseMode === 'osm'
                  ? 'bg-[#D4AF37] text-[#090B0F]'
                  : 'text-[#D9CEB8] hover:text-[#E5C158]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'طرق ومدن (OSM)' : 'Streets (OSM)'}</span>
            </button>
          </div>

          {/* Governorate/City Labels Overlay Toggle (active in Satellite mode) */}
          {baseMode === 'satellite' && (
            <button
              type="button"
              onClick={() => setShowPlaceLabels((v) => !v)}
              aria-pressed={showPlaceLabels}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                showPlaceLabels
                  ? 'border-[#60A5FA]/50 bg-[#2563EB]/20 text-[#93C5FD]'
                  : 'border-white/15 bg-[#11151E] text-[#BCAE93] hover:border-white/30'
              }`}
            >
              {lang === 'ar' ? 'أسماء المحافظات والمدن' : 'Place Labels'}
            </button>
          )}

          {/* Show / Hide Site Markers */}
          <button
            type="button"
            onClick={() => setShowMarkers((v) => !v)}
            aria-pressed={showMarkers}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              showMarkers
                ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C158]'
                : 'border-white/15 bg-[#11151E] text-[#BCAE93]'
            }`}
          >
            {showMarkers ? (
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {showMarkers
                ? lang === 'ar'
                  ? `إخفاء العلامات (${sites.length})`
                  : `Hide Pins (${sites.length})`
                : lang === 'ar'
                  ? 'إظهار العلامات'
                  : 'Show Pins'}
            </span>
          </button>
        </div>

        {/* Zoom + Geolocation + Reset Full Egypt */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleLocateUser}
            disabled={locating}
            title={lang === 'ar' ? 'تحديد موقعي الحالي' : 'Locate me'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151E] px-2.5 py-1.5 text-xs font-medium text-[#E8D8B8] hover:border-[#D4AF37] disabled:opacity-50 cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
            <span>{locating ? (lang === 'ar' ? 'جارٍ التحديد...' : 'Locating...') : lang === 'ar' ? 'موقعي' : 'My Location'}</span>
          </button>

          <button
            type="button"
            onClick={handleResetEgyptView}
            title={lang === 'ar' ? 'العودة إلى عرض مصر بالكامل' : 'Reset to full Egypt view'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1.5 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/20 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'مصر بالكامل' : 'Full Egypt'}</span>
          </button>

          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut()}
            aria-label={lang === 'ar' ? 'تصغير الخريطة' : 'Zoom out map'}
            className="p-1.5 rounded-lg border border-white/15 bg-[#11151E] text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn()}
            aria-label={lang === 'ar' ? 'تكبير الخريطة' : 'Zoom in map'}
            className="p-1.5 rounded-lg border border-white/15 bg-[#11151E] text-[#E8D8B8] hover:border-[#D4AF37] cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Offline / Tile Failure Banner */}
      {showTileOutageWarning && (
        <div
          role="alert"
          className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-100"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {isOffline
                ? lang === 'ar'
                  ? 'انقطع الاتصال بالإنترنت — يتعذر تحميل بلاطات الأقمار الصناعية حاليًا، وتظل جميع المواقع الأثرية وبياناتها متاحة محليًا.'
                  : 'You are currently offline — satellite map tiles cannot load, while all archaeological sites and coordinates remain accessible.'
                : lang === 'ar'
                  ? 'تعذر تحميل بعض بلاطات الخريطة من المزود الخارجي. يمكنك إعادة المحاولة أو التبديل لطبقة OpenStreetMap.'
                  : 'Some map tiles failed to load from the external provider. Retry or switch to OpenStreetMap.'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleRetryTiles}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/40 bg-black/30 px-3 py-1.5 font-semibold text-amber-200 hover:bg-black/50 shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}</span>
          </button>
        </div>
      )}

      {/* Geolocation Feedback Message */}
      {geoStatus && (
        <div
          className={`rounded-lg border px-3.5 py-2 text-xs flex items-center justify-between gap-2 ${
            geoStatus.type === 'error'
              ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
              : 'border-[#60A5FA]/35 bg-[#2563EB]/10 text-[#93C5FD]'
          }`}
        >
          <span>{geoStatus.text}</span>
          <button
            type="button"
            onClick={() => setGeoStatus(null)}
            className="text-[11px] opacity-75 hover:opacity-100 cursor-pointer"
          >
            {lang === 'ar' ? 'إغلاق' : 'Dismiss'}
          </button>
        </div>
      )}

      {/* Real Leaflet Interactive Satellite Map Container */}
      <div className="relative w-full h-[430px] sm:h-[540px] lg:h-[600px] rounded-xl overflow-hidden border border-white/10 bg-[#070A10]">
        <div
          ref={containerRef}
          className="w-full h-full z-0"
          role="region"
          aria-label={
            lang === 'ar'
              ? 'خريطة مصر الجغرافية التفاعلية بالأقمار الصناعية'
              : 'Interactive Satellite Map of Egypt'
          }
        />
      </div>

      {/* Explicit Provider Attribution & Performance Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#8E826D] px-1">
        <div>
          {baseMode === 'satellite'
            ? lang === 'ar'
              ? 'مصدر صور الأقمار الصناعية: Esri World Imagery (Esri, Maxar, Earthstar Geographics)'
              : 'Satellite Imagery Provider: Esri World Imagery (Esri, Maxar, Earthstar Geographics)'
            : lang === 'ar'
              ? 'مصدر الخريطة: OpenStreetMap contributors'
              : 'Map Provider: OpenStreetMap contributors'}
        </div>
        <div className="font-mono-num">
          {lang === 'ar'
            ? 'تحميل البلاطات تدريجيًا حسب مستوى التكبير (Z5–Z18)'
            : 'Viewport zoom-based tile streaming (Z5–Z18)'}
        </div>
      </div>
    </div>
  );
};
