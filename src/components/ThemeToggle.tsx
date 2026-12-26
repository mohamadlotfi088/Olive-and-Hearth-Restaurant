"use client";

import { useEffect, useState } from "react";

type Mode = "auto" | "light" | "dark";

const nextMode: Record<Mode, Mode> = { auto: "light", light: "dark", dark: "auto" };
const labels: Record<Mode, string> = { auto: "Auto", light: "Light", dark: "Dark" };
const icons: Record<Mode, string> = {
  auto: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  light: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4",
  dark: "M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z",
};

// Auto: dark from 7 pm to 7 am on the device clock
function apply(mode: Mode) {
  const hour = new Date().getHours();
  const dark = mode === "dark" || (mode === "auto" && (hour >= 19 || hour < 7));
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    setMode(saved === "light" || saved === "dark" ? saved : "auto");
  }, []);

  useEffect(() => {
    if (!mode) return;
    apply(mode);
    // Re-check the clock every minute
    const timer = setInterval(() => apply(mode), 60_000);
    return () => clearInterval(timer);
  }, [mode]);

  if (!mode) return null;

  const toggle = () => {
    const next = nextMode[mode];
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Theme: ${labels[mode]}. Change theme`}
      title={`Theme: ${labels[mode]}`}
      className="flex size-8 shrink-0 items-center justify-center rounded bg-tint-1 text-primary transition-opacity hover:opacity-80 lg:size-9"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
        <path d={icons[mode]} />
      </svg>
    </button>
  );
}
