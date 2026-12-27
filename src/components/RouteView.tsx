import React, { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Car, ExternalLink, Flame, Footprints, LocateFixed, Navigation, Train } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { CAFE_LOCATION, MENU_ITEMS } from '../data/cafeData';
import { OwnerHintButton } from './OwnerHint';

type TravelMode = 'foot' | 'driving';

interface RouteMetrics {
  distanceKm: number;
  etaMinutes: number;
  sourceLabel: string;
  isDemoLocation: boolean;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Demo origin nearby (~1.8 km walk to cafe)
const DEMO_ORIGIN: [number, number] = [35.8045, 51.4282];

export const RouteView: React.FC = () => {
  const { addToCart, showToast, lang } = useCafe();

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);

  const [travelMode, setTravelMode] = useState<TravelMode>('foot');
  const [userCoords, setUserCoords] = useState<[number, number] | null>(null);
  const [isDemoCoords, setIsDemoCoords] = useState(false);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [metrics, setMetrics] = useState<RouteMetrics | null>(null);

  const [ovenSeconds, setOvenSeconds] = useState(11 * 60 + 24);
  useEffect(() => {
    const id = window.setInterval(() => {
      setOvenSeconds((prev) => (prev > 60 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const ovenMinutes = Math.ceil(ovenSeconds / 60);
  const ovenMmSs = `${String(Math.floor(ovenSeconds / 60)).padStart(2, '0')}:${String(
    ovenSeconds % 60
  ).padStart(2, '0')}`;

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [CAFE_LOCATION.lat, CAFE_LOCATION.lng],
      zoom: 15,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    const cafeIcon = L.divIcon({
      className: '',
      html: `<div style="width:20px;height:20px;border-radius:9999px;background:#a6542c;border:3px solid #fffdf9;box-shadow:0 4px 12px rgba(0,0,0,0.35);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    L.marker([CAFE_LOCATION.lat, CAFE_LOCATION.lng], { icon: cafeIcon })
      .addTo(map)
      .bindPopup(`<strong>${CAFE_LOCATION.name.fa}</strong><br/>${CAFE_LOCATION.address.fa}`)
      .openPopup();

    mapRef.current = map;
    setTimeout(() => map.invalidateSize(), 200);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const computeAndDrawRoute = useCallback(
    async (origin: [number, number], mode: TravelMode, demoFlag: boolean) => {
      const map = mapRef.current;
      if (!map) return;

      setLoadingRoute(true);
      if (userMarkerRef.current) map.removeLayer(userMarkerRef.current);
      if (routeLayerRef.current) map.removeLayer(routeLayerRef.current);

      userMarkerRef.current = L.circleMarker(origin, {
        radius: 8,
        color: '#201713',
        weight: 2,
        fillColor: '#db8650',
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup(
          demoFlag
            ? lang === 'fa'
              ? 'مبدا آزمایشی'
              : 'Demo Origin'
            : lang === 'fa'
            ? 'موقعیت فعلی شما'
            : 'Your Live Location'
        );

      let coords: [number, number][] = [origin, [CAFE_LOCATION.lat, CAFE_LOCATION.lng]];
      let distanceKm = haversineKm(origin[0], origin[1], CAFE_LOCATION.lat, CAFE_LOCATION.lng);
      let etaMinutes = Math.max(2, Math.round((distanceKm / (mode === 'foot' ? 4.8 : 24)) * 60));
      let sourceLabel = lang === 'fa' ? 'تخمین مستقیم' : 'Direct estimate';

      try {
        const profile = mode === 'foot' ? 'foot' : 'driving';
        const url = `https://router.project-osrm.org/route/v1/${profile}/${origin[1]},${origin[0]};${CAFE_LOCATION.lng},${CAFE_LOCATION.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          const route = data?.routes?.[0];
          if (route?.geometry?.coordinates?.length) {
            coords = route.geometry.coordinates.map(
              ([lng, lat]: [number, number]) => [lat, lng] as [number, number]
            );
            distanceKm = route.distance / 1000;
            etaMinutes = Math.max(1, Math.round(route.duration / 60));
            sourceLabel =
              mode === 'foot'
                ? lang === 'fa'
                  ? 'مسیر پیاده‌روی خیابان‌ها'
                  : 'Street walking route'
                : lang === 'fa'
                ? 'مسیر خودرویی خیابان‌ها'
                : 'Street driving route';
          }
        }
      } catch {
        // Haversine fallback
      }

      routeLayerRef.current = L.polyline(coords, {
        color: '#a6542c',
        weight: 4.5,
        opacity: 0.9,
      }).addTo(map);

      map.fitBounds(routeLayerRef.current.getBounds(), { padding: [44, 44] });

      setMetrics({
        distanceKm,
        etaMinutes,
        sourceLabel,
        isDemoLocation: demoFlag,
      });
      setLoadingRoute(false);
    },
    [lang]
  );

  useEffect(() => {
    if (userCoords) {
      computeAndDrawRoute(userCoords, travelMode, isDemoCoords);
    }
  }, [travelMode, userCoords, isDemoCoords, computeAndDrawRoute]);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setIsDemoCoords(true);
      setUserCoords(DEMO_ORIGIN);
      showToast(
        lang === 'fa'
          ? 'GPS در دسترس نیست — مسیر آزمایشی نمایش داده شد'
          : 'GPS unavailable — showing demo route'
      );
      return;
    }

    setLoadingRoute(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsDemoCoords(false);
        setUserCoords([pos.coords.latitude, pos.coords.longitude]);
        showToast(lang === 'fa' ? 'مسیر زنده GPS ترسیم شد' : 'Live GPS route mapped');
      },
      () => {
        setIsDemoCoords(true);
        setUserCoords(DEMO_ORIGIN);
        showToast(
          lang === 'fa'
            ? 'دسترسی GPS بسته بود — مسیر آزمایشی رسم شد'
            : 'GPS blocked — showing demo route'
        );
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  };

  const handleDemoLocation = () => {
    setIsDemoCoords(true);
    setUserCoords(DEMO_ORIGIN);
    showToast(lang === 'fa' ? 'مسیر آزمایشی تا کافه رسم شد' : 'Demo route mapped');
  };

  const warmCroissant = MENU_ITEMS[0];
  const originQuery = userCoords ? `&origin=${userCoords[0]},${userCoords[1]}` : '';
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CAFE_LOCATION.lat},${CAFE_LOCATION.lng}${originQuery}&travelmode=${
    travelMode === 'foot' ? 'walking' : 'driving'
  }`;
  const appleMapsUrl = `https://maps.apple.com/?daddr=${CAFE_LOCATION.lat},${CAFE_LOCATION.lng}&dirflg=${
    travelMode === 'foot' ? 'w' : 'd'
  }`;

  return (
    <div className="animate-view-enter space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs text-[var(--accent)]">{CAFE_LOCATION.address[lang]}</p>
            <OwnerHintButton hintId="route-sync" />
          </div>
          <h1 className="font-serif mt-1 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            {lang === 'fa' ? 'مسیریابی زنده تا آتلیه لِوَن' : 'Navigate to Atelier Levain'}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-muted)]">
            {lang === 'fa'
              ? 'مسیر پیاده یا خودرو را روی نقشه ببینید و زمان رسیدن خود را با خروج نان داغ از تنور هماهنگ کنید.'
              : 'Get live walking or driving directions synced directly with our warm oven batch timer.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={loadingRoute}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            <LocateFixed className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>
              {loadingRoute
                ? lang === 'fa'
                  ? 'در حال مسیریابی...'
                  : 'Routing…'
                : lang === 'fa'
                ? 'موقعیت فعلی من (GPS)'
                : 'Use My GPS Location'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDemoLocation}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Navigation className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
            <span>{lang === 'fa' ? 'تست مسیر آزمایشی' : 'Demo Route'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-1">
              <button
                type="button"
                onClick={() => setTravelMode('foot')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  travelMode === 'foot'
                    ? 'bg-[var(--ink)] text-[var(--canvas)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'fa' ? 'پیاده' : 'Walk'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTravelMode('driving')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  travelMode === 'driving'
                    ? 'bg-[var(--ink)] text-[var(--canvas)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Car className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'fa' ? 'خودرو' : 'Drive'}</span>
              </button>
            </div>

            {metrics && (
              <p className="font-mono text-xs tabular-nums text-[var(--ink)]">
                {metrics.distanceKm.toFixed(2)} km · ~{metrics.etaMinutes}{' '}
                {lang === 'fa' ? 'دقیقه' : 'min'} ({metrics.sourceLabel})
              </p>
            )}
          </div>

          <div
            ref={mapContainerRef}
            className="h-[340px] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-muted)] sm:h-[420px]"
          />
        </div>

        <aside className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 lg:col-span-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {lang === 'fa' ? 'همگام‌سازی مسیر و فر' : 'Catch It Warm Sync'}
                </p>
                <h2 className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
                  {lang === 'fa' ? `پخت بعدی تا ${ovenMmSs}` : `Batch #05 in ${ovenMmSs}`}
                </h2>
              </div>
              <Flame className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {metrics
                ? lang === 'fa'
                  ? `زمان رسیدن شما (~${metrics.etaMinutes} دقیقه) دقیقاً با خروج کروسان‌های داغ هل سبز در ${ovenMinutes} دقیقه آینده هماهنگ است.`
                  : `Your ~${metrics.etaMinutes}-min arrival lines up with warm Cardamom Croissants leaving the oven in ${ovenMinutes} mins.`
                : lang === 'fa'
                ? `سینی بعدی کروسان کره و هل تا ${ovenMinutes} دقیقه دیگر از فر خارج می‌شود.`
                : `Next tray of Cardamom Croissants leaves the hearth in ${ovenMinutes} mins.`}
            </p>

            <div className="flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2.5 text-xs text-[var(--ink-muted)]">
              <Train className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span>{CAFE_LOCATION.metroNote[lang]}</span>
            </div>

            <button
              type="button"
              onClick={() => addToCart(warmCroissant)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--canvas)] hover:opacity-90"
            >
              {lang === 'fa'
                ? `رزرو کروسان داغ (${warmCroissant.priceToman.toLocaleString('fa-IR')} تومان)`
                : `Pre-Reserve Warm Croissant (${warmCroissant.priceToman.toLocaleString('en-US')} T)`}
            </button>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-4">
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              {lang === 'fa' ? 'باز کردن مسیریابی نقطه‌به‌نقطه:' : 'Open turn-by-turn navigation:'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <span>Apple Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
