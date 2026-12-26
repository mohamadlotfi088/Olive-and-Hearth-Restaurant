// آیکن‌های هدر به‌صورت SVG تا رنگشان از پالت سایت گرفته شود
const paths: Record<string, string> = {
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-6 8-6s8 2 8 6",
  "shopping-cart": "M3 4h2l2.5 11h10L20 7H6M9 20h.01M17 20h.01",
  "search-normal": "M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l4 4",
};

export default function HeaderIcon({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="flex size-8 items-center justify-center rounded bg-tint-1 text-primary lg:size-9">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d={paths[name]} />
      </svg>
    </span>
  );
}
