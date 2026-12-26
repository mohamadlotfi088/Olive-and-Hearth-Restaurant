"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import FoodCard from "@/components/menu/FoodCard";
import type { MenuSection } from "@/data/menu";

type Sort = "popular" | "cheap";

const sortChips: { id: Sort; label: string }[] = [
  { id: "popular", label: "Most Popular" },
  { id: "cheap", label: "Best Value" },
];

const chipClass = (active: boolean) =>
  `shrink-0 rounded border px-3 py-1 text-caption-md transition-colors lg:px-4 lg:text-body-sm ${
    active ? "border-primary bg-primary text-white" : "border-gray-4 bg-white text-gray-8 hover:border-primary hover:text-primary"
  }`;

export default function MenuView({ sections }: { sections: MenuSection[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort | null>(null);
  const [stuck, setStuck] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  // The bar is stuck once the marker above it scrolls past the top of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    if (sentinel.current) observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sections
      .map((section) => {
        const dishes = section.dishes.filter((d) => !q || d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q));
        if (sort === "popular") dishes.sort((a, b) => b.rating - a.rating);
        if (sort === "cheap") dishes.sort((a, b) => a.price - b.price);
        return { ...section, dishes };
      })
      .filter((section) => section.dishes.length > 0);
  }, [sections, query, sort]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <div className="flex items-center gap-3">
        <label className="relative flex-1">
          <span className="sr-only">Search dishes</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-6"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full rounded border border-gray-4 bg-white py-2 pl-10 pr-3 text-caption-md placeholder:text-gray-5 focus:border-primary focus:outline-none lg:text-body-sm"
          />
        </label>
        <Link
          href="/cart"
          className="flex shrink-0 items-center gap-1 rounded border border-primary px-3 py-2 text-caption-md text-primary transition-colors hover:bg-tint-1 lg:px-4 lg:text-body-sm"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
            <path d="M3 4h2l2.4 11h10.2L20 7H6.2" />
            <circle cx="9" cy="19" r="1.2" />
            <circle cx="17" cy="19" r="1.2" />
          </svg>
          Checkout
        </Link>
      </div>

      <div ref={sentinel} aria-hidden="true" className="-mb-4 h-px lg:-mb-6" />
      <div
        className={`sticky top-0 z-30 -mx-4 flex gap-2 overflow-x-auto px-4 py-2 transition-colors duration-300 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-3 lg:py-3 ${
          stuck ? "animate-drop-in rounded-b-2xl bg-accent shadow-lg motion-reduce:animate-none" : "bg-tint-2 lg:rounded-xl"
        }`}
      >
        {sections.map((section) => (
          <button key={section.id} type="button" onClick={() => scrollTo(section.id)} className={chipClass(false)}>
            {section.title}
          </button>
        ))}
        {sortChips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            aria-pressed={sort === chip.id}
            onClick={() => setSort(sort === chip.id ? null : chip.id)}
            className={chipClass(sort === chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="py-12 text-center text-body-md text-gray-6">No dishes match your search.</p>
      ) : (
        visible.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-20">
            <h2 id={`${section.id}-title`} className="mb-3 text-h6 lg:mb-4 lg:text-h4">
              {section.title}
            </h2>
            <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
              {section.dishes.map((dish) => (
                <FoodCard key={dish.id} dish={dish} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
