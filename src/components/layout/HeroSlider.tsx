"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type TouchEvent } from "react";

// نسخه‌ی 2x (720×352)؛ برای موبایل رتینا هم مناسب است
const slides = [1, 2, 3, 4, 5, 6].map((n) => `/slider/descSlider-${n}.png`);

// حداقل جابه‌جایی انگشت برای عوض شدن اسلاید
const SWIPE_DISTANCE = 40;

// فاصله‌ی عوض شدن خودکار اسلاید (میلی‌ثانیه)
const AUTOPLAY_DELAY = 5000;

export default function HeroSlider() {
  // صفحه‌ی اصلی متن و دکمه‌ی خودش را دارد؛ بقیه‌ی صفحه‌ها فقط شعار (طبق فیگما)
  const isHome = usePathname() === "/";
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  // با ماوس روی اسلایدر یا فوکوس کیبورد، چرخش متوقف می‌شود
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  // وابستگی به index یعنی بعد از هر کلیک، زمان از اول شمرده می‌شود
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), AUTOPLAY_DELAY);
    return () => clearTimeout(timer);
  }, [index, paused]);

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStart.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    // Swipe left = next slide
    if (Math.abs(delta) >= SWIPE_DISTANCE) go(index + (delta < 0 ? 1 : -1));
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Image slider"
      className="relative aspect-[360/176] overflow-hidden bg-black lg:aspect-[1440/336]"
      onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {slides.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="100vw"
          preload={i === 0}
          className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 pb-3 text-center lg:gap-8">
        {isHome ? (
          <>
            <h1 className="text-body-sm font-bold text-white lg:text-h2">Fresh, healthy, plant-based food at Olive &amp; Hearth</h1>
            <Link
              href="/menu"
              className="rounded bg-primary px-4 py-1 text-caption-md text-white transition-colors hover:bg-shade-1 lg:px-6 lg:py-2 lg:text-button-lg"
            >
              Order Online
            </Link>
          </>
        ) : (
          // عنوان h1 هر صفحه را خود صفحه می‌دهد؛ اینجا فقط شعار است
          <p className="text-body-sm font-bold text-white lg:text-h2">Enjoy healthy, plant-based food at Olive &amp; Hearth!</p>
        )}
      </div>

      {/* فلش‌ها فقط در دسکتاپ؛ در راست‌به‌چپ، فلش راست = قبلی */}
      {[
        { label: "Previous slide", step: -1, pos: "left-4", path: "M15 5l-7 7 7 7" },
        { label: "Next slide", step: 1, pos: "right-4", path: "M9 5l7 7-7 7" },
      ].map((arrow) => (
        <button
          key={arrow.label}
          type="button"
          aria-label={arrow.label}
          onClick={() => go(index + arrow.step)}
          className={`absolute top-1/2 hidden -translate-y-1/2 p-2 text-white hover:text-tint-4 lg:block ${arrow.pos}`}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={arrow.path} />
          </svg>
        </button>
      ))}

      {/* زبانه‌ی سفید پایین اسلایدر با نقطه‌ها */}
      <div className="absolute bottom-0 left-1/2 h-3 w-24 -translate-x-1/2 lg:h-6 lg:w-40">
        <svg className="absolute inset-0 size-full fill-white" viewBox="0 0 160 24" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 24C16 24 14 0 34 0H126C146 0 144 24 160 24Z" />
        </svg>
        <div className="relative flex h-full items-center justify-center">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className="flex h-full items-center px-0.5 lg:px-1"
            >
              <span
                className={`block rounded-full transition-all ${
                  i === index ? "size-1.5 bg-primary lg:size-3" : "size-1 bg-gray-4 lg:size-2"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
