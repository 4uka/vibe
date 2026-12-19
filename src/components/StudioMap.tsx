import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

const STUDIO_COORDS: [number, number] = [51.5014557, 45.9520776];

export function StudioMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: STUDIO_COORDS,
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OSM</a>',
    }).addTo(map);

    const vibePin = L.divIcon({
      className: 'vibe-map-pin-wrapper',
      html: `
        <div class="vibe-map-pin">
          <span class="vibe-pin-pulse" aria-hidden="true"></span>
          <div class="vibe-pin-body">
            <img src="./brand/flower-pink.svg" alt="Студия Вайб" />
          </div>
          <span class="vibe-pin-label">вайб</span>
        </div>
      `,
      iconSize: [58, 72],
      iconAnchor: [29, 64],
      popupAnchor: [0, -64],
    });

    const marker = L.marker(STUDIO_COORDS, { icon: vibePin }).addTo(map);

    marker.bindPopup(
      `
      <div class="vibe-map-popup">
        <div class="vibe-popup-brand">
          <img src="./brand/flower-pink.svg" alt="" />
          <span>вайб</span>
        </div>
        <div class="vibe-popup-addr">${STUDIO_INFO.addressShort}, 3 этаж</div>
        <div class="vibe-popup-hours">${STUDIO_INFO.hours}</div>
        <div class="vibe-popup-links">
          <a href="${STUDIO_INFO.yandexMapsUrl}" target="_blank" rel="noopener noreferrer">Яндекс Карты</a>
          <a href="${STUDIO_INFO.twoGisUrl}" target="_blank" rel="noopener noreferrer">2ГИС</a>
        </div>
      </div>
      `,
      { closeButton: true, offset: [0, 4] },
    );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="vibe-map-shell">
      <div
        ref={containerRef}
        className="vibe-map-canvas"
        aria-label="Интерактивная карта: студия лазерной эпиляции Вайб в Саратове"
      />
      <a
        href={STUDIO_INFO.yandexMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="vibe-map-floating-route"
      >
        <Navigation size={14} />
        <span>Проложить маршрут</span>
      </a>
    </div>
  );
}
