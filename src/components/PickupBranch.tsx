"use client";

import { useState } from "react";

// Sample data: replace with the real branches
const branches = [
  { name: "Downtown", address: "100 Sample Street, Downtown", phone: "(212) 555-0101", lat: 40.7075, lng: -74.009 },
  { name: "Riverside", address: "200 Sample Avenue, Riverside", phone: "(212) 555-0102", lat: 40.801, lng: -73.972 },
  { name: "Midtown", address: "300 Sample Boulevard, Midtown", phone: "(212) 555-0103", lat: 40.7549, lng: -73.984 },
  { name: "Lakeview", address: "400 Sample Road, Lakeview", phone: "(212) 555-0104", lat: 40.774, lng: -73.965 },
];

export default function PickupBranch() {
  const [index, setIndex] = useState(0);
  const { name, address, phone, lat, lng } = branches[index];
  const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.008},${lat - 0.005},${lng + 0.008},${lat + 0.005}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <section className="grid gap-4 rounded-lg border border-gray-3 bg-white p-4 text-body-sm sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <h2 className="text-body-md">Pickup location</h2>
        <select
          aria-label="Choose a branch"
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="rounded border border-gray-4 bg-white px-3 py-2"
        >
          {branches.map((b, i) => (
            <option key={b.name} value={i}>{b.name} branch</option>
          ))}
        </select>
        <p>{address}</p>
        <p className="text-gray-7">Phone: {phone}</p>
        <p className="text-gray-7">Open daily, 12 PM – 11 PM (closed on holidays)</p>
        <a
          href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`}
          target="_blank"
          rel="noreferrer"
          className="mt-1 rounded border border-primary py-2 text-center text-primary hover:bg-tint-1"
        >
          View on map
        </a>
      </div>
      <iframe title={`Map of the ${name} branch`} src={embed} loading="lazy" className="h-48 w-full rounded border border-gray-3 sm:h-full" />
    </section>
  );
}
