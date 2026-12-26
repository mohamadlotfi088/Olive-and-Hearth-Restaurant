"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

const START: [number, number] = [40.7128, -74.006]; // New York

/** Click the map (or use your location) to fill in the address */
export default function MapPicker({ onPick }: { onPick: (address: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const select = useRef<(lat: number, lng: number) => void>(() => {});
  const pick = useRef(onPick);
  const lastRequest = useRef(0);
  const [status, setStatus] = useState("Click the map to choose your location.");

  useEffect(() => {
    pick.current = onPick;
  }, [onPick]);

  useEffect(() => {
    let cancelled = false;

    // Leaflet needs the browser, so it is loaded after mount
    import("leaflet").then((L) => {
      if (cancelled || !box.current) return;
      const instance = L.map(box.current).setView(START, 12);
      map.current = instance;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(instance);

      const marker = L.circleMarker(START, { radius: 9, color: "#550000", fillOpacity: 0.8 });

      select.current = async (lat, lng) => {
        marker.setLatLng([lat, lng]).addTo(instance);
        // Nominatim allows at most one request per second
        if (Date.now() - lastRequest.current < 1000) return;
        lastRequest.current = Date.now();
        setStatus("Looking up the address…");
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=en&lat=${lat}&lon=${lng}`);
          const data = await res.json();
          if (!data.display_name) throw new Error("No address");
          pick.current(data.display_name);
          setStatus("Address filled in. Check it and add the unit number.");
        } catch {
          setStatus("Could not find the address. Please type it below.");
        }
      };

      instance.on("click", (e) => select.current(e.latlng.lat, e.latlng.lng));
    });

    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
  }, []);

  function locate() {
    if (!navigator.geolocation) return setStatus("Location is not available in this browser.");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        map.current?.setView([coords.latitude, coords.longitude], 16);
        select.current(coords.latitude, coords.longitude);
      },
      () => setStatus("Location access was denied. Click the map instead."),
    );
  }

  return (
    <div className="shrink-0">
      <div ref={box} className="relative z-0 h-48 w-full rounded border border-gray-4" />
      <div className="mt-1 flex items-center justify-between gap-2 text-caption-md">
        <span aria-live="polite" className="text-gray-7">{status}</span>
        <button type="button" onClick={locate} className="shrink-0 text-primary">My location</button>
      </div>
    </div>
  );
}
