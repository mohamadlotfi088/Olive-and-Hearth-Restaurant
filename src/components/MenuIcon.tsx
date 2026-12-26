const icons = {
  profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  orders: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M15 10h6v4h-6z" /></>,
  favorites: <path d="M12 20s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.500-8 11-8 11z" />,
  addresses: <><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  logout: <><path d="M14 4h5v16h-5" /><path d="M3 12h11M10 8l4 4-4 4" /></>,
};

export type MenuIconName = keyof typeof icons;

// آیکن‌های خطی منوی حساب کاربری (هم در منوی هدر، هم در سایدبار پروفایل)
export default function MenuIcon({ name, size = 20 }: { name: MenuIconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
