import Link from "next/link";
import type { ReactNode } from "react";

// آیکن‌های ساده‌ی خطی؛ بعداً با آیکن‌های فیگما عوض می‌شوند
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-8 lg:size-10",
} as const;

const features: { label: string; icon: ReactNode }[] = [
  {
    label: "High-Quality Food",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    label: "Skilled, Professional Staff",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    label: "Varied Menu",
    icon: (
      <svg {...iconProps}>
        <path d="M9 3h6v3H9z" />
        <path d="M15 4.5h2a2 2 0 012 2V19a2 2 0 01-2 2H7a2 2 0 01-2-2V6.5a2 2 0 012-2h2" />
        <path d="M8.5 11h7M8.5 15h7" />
      </svg>
    ),
  },
  {
    label: "Warm, Relaxing Atmosphere",
    icon: (
      <svg {...iconProps}>
        <path d="M3 11l9-8 9 8v9a1 1 0 01-1 1H4a1 1 0 01-1-1z" />
        <path d="M9.5 17a3.5 3.5 0 015 0M8 14.5a6 6 0 018 0" />
      </svg>
    ),
  },
];

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      // تمام‌عرض: از کادر max-w-6xl والد بیرون می‌زند
      className="relative isolate mx-[calc(50%-50vw)] bg-shade-7 bg-[url(/home/about-bg.jpg)] bg-cover bg-center text-white"
    >
      {/* لایه‌ی تیره برای خوانا ماندن متن روی عکس */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-shade-7/60" />

      <div className="mx-auto grid max-w-site gap-6 px-4 py-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-16">
        <div className="flex flex-col items-start gap-3 lg:gap-6">
          <h2 id="about-title" className="text-body-lg font-bold lg:text-h5">
            Olive &amp; Hearth Restaurants
          </h2>
          <p className="text-caption-md lg:text-body-lg">
            Hospitality is at the heart of everything we do. At Olive &amp; Hearth, we serve fresh, healthy, plant-based dishes in a warm, modern setting inspired by nature.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded border border-white px-6 py-1 text-button-sm transition-colors hover:bg-white hover:text-shade-7 lg:text-button-lg"
          >
            Learn More
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:gap-y-10">
          {features.map((item) => (
            <li key={item.label} className="flex flex-col items-center gap-2 text-center">
              {item.icon}
              <span className="text-caption-md lg:text-body-md">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
