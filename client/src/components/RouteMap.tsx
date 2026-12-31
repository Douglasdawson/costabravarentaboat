import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { BoatRoute } from "@shared/routesData";
import { BLANES_PORT } from "@shared/routesData";
import { useLanguage } from "@/hooks/use-language";
import { reducedMotion } from "@/lib/clickEffects";

// Fix default marker icon issue with webpack/vite
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

interface RouteMapProps {
  routes: BoatRoute[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

const BOAT = L.divIcon({
  className: "",
  iconSize: [36, 36],
  html: '<svg viewBox="-18 -18 36 36" width="36" height="36" aria-hidden="true"><path d="M15 0C9 -7 0 -8 -12 -7L-12 7C0 8 9 7 15 0Z" fill="#fff" stroke="hsl(240 53% 11%)" stroke-width="2"/><path d="M2 -4 7 0 2 4Z" fill="hsl(240 53% 11%)"/></svg>',
});

/** Frames the chosen route, then a boat leaves the port and draws it as it goes. */
function DrawRoute({ route, onArrive }: { route: BoatRoute | null; onArrive: (id: string | null) => void }) {
  const map = useMap();

  useEffect(() => {
    const animate = !reducedMotion();
    if (!route) {
      map.setView([BLANES_PORT.lat, BLANES_PORT.lng], 12, { animate });
      return;
    }
    const points = route.coordinates.map(c => L.latLng(c.lat, c.lng));
    const line = L.polyline([], { color: route.color, weight: 5, interactive: false }).addTo(map);
    const along = [0];
    for (let i = 1; i < points.length; i++)
      along.push(along[i - 1] + points[i].distanceTo(points[i - 1]));
    const total = along[along.length - 1];
    let frame = 0;
    let wait = 0;
    let boat: L.Marker | null = null;

    const arrive = () => {
      line.setLatLngs(points);
      boat?.remove();
      onArrive(route.id);
    };
    const sail = () => {
      window.clearTimeout(wait);
      map.off("moveend", sail);
      if (!animate) return arrive();
      const ms = Math.min(2800, 900 + total / 8);
      const start = performance.now();
      boat = L.marker(points[0], { icon: BOAT, interactive: false, keyboard: false }).addTo(map);
      const svg = boat.getElement()?.querySelector("svg");
      let i = 1;
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / ms));
        const done = total * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
        while (i < points.length - 1 && along[i] < done) i++;
        const [from, to] = [points[i - 1], points[i]];
        const k = (done - along[i - 1]) / (along[i] - along[i - 1]);
        const here = L.latLng(
          from.lat + (to.lat - from.lat) * k,
          from.lng + (to.lng - from.lng) * k
        );
        line.setLatLngs([...points.slice(0, i), here]);
        boat?.setLatLng(here);
        const [p, q] = [map.latLngToLayerPoint(from), map.latLngToLayerPoint(to)];
        if (svg) svg.style.rotate = `${Math.atan2(q.y - p.y, q.x - p.x)}rad`;
        if (t < 1) frame = requestAnimationFrame(step);
        else arrive();
      };
      frame = requestAnimationFrame(step);
    };

    map.once("moveend", sail);
    // The map stays silent when the route is already in frame.
    wait = window.setTimeout(sail, 700);
    map.fitBounds(L.latLngBounds(points), { padding: [50, 50], animate });

    return () => {
      map.off("moveend", sail);
      window.clearTimeout(wait);
      cancelAnimationFrame(frame);
      boat?.remove();
      line.remove();
      onArrive(null);
    };
  }, [route, map, onArrive]);

  return null;
}

export default function RouteMap({ routes, selectedRouteId, onRouteSelect }: RouteMapProps) {
  const { language } = useLanguage();
  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || null;
  const [arrivedId, setArrivedId] = useState<string | null>(null);

  return (
    <MapContainer
      center={[BLANES_PORT.lat, BLANES_PORT.lng]}
      zoom={12}
      className="w-full h-[400px] sm:h-[500px] rounded-lg z-0"
      scrollWheelZoom={false}
      // One finger scrolls the page, not the map: two fingers still zoom it.
      dragging={!L.Browser.mobile}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <DrawRoute route={selectedRoute} onArrive={setArrivedId} />

      {/* Port marker */}
      <Marker position={[BLANES_PORT.lat, BLANES_PORT.lng]}>
        <Popup>
          <strong>Puerto de Blanes</strong>
          <br />
          Punto de salida
        </Popup>
      </Marker>

      {/* Route polylines */}
      {routes.map((route) => {
        const isSelected = route.id === selectedRouteId;
        const desc = route.descriptions[language] || route.descriptions.es;
        const positions = route.coordinates.map(
          (c) => [c.lat, c.lng] as [number, number]
        );

        return (
          <Polyline
            key={route.id}
            positions={positions}
            pathOptions={{
              color: route.color,
              weight: isSelected ? 5 : 3,
              // The chosen one is drawn by DrawRoute; this copy stays as a faint course to follow.
              opacity: isSelected ? 0.2 : selectedRouteId ? 0.3 : 0.7,
            }}
            eventHandlers={{
              click: () => onRouteSelect(route.id),
            }}
          >
            <Popup>
              <strong>{desc.name}</strong>
              <br />
              {route.distance} - {route.estimatedTime}
            </Popup>
          </Polyline>
        );
      })}

      {/* End point marker for selected route */}
      {selectedRoute && arrivedId === selectedRoute.id && selectedRoute.id !== "costa-brava-tour" && (
        <Marker
          position={[
            selectedRoute.coordinates[selectedRoute.coordinates.length - 1].lat,
            selectedRoute.coordinates[selectedRoute.coordinates.length - 1].lng,
          ]}
        >
          <Popup>
            <strong>
              {(selectedRoute.descriptions[language] || selectedRoute.descriptions.es).name}
            </strong>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
