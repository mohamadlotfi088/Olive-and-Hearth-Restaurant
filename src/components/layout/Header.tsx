"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import HeaderIcon from "@/components/HeaderIcon";
import ThemeToggle from "@/components/ThemeToggle";
import CartSync from "@/components/CartSync";
import LoginModal from "@/components/auth/LoginModal";
import UserMenu from "@/components/auth/UserMenu";
import NavDropdown, { type NavItem } from "@/components/layout/NavDropdown";

const branchItems: NavItem[] = [
  { href: "/branches/downtown", label: "Downtown" },
  { href: "/branches/riverside", label: "Riverside" },
  { href: "/branches/midtown", label: "Midtown" },
  { href: "/branches/lakeview", label: "Lakeview" },
];

const menuItems: NavItem[] = [
  { href: "/menu?category=main", label: "Main Courses" },
  { href: "/menu?category=appetizer", label: "Appetizers" },
  { href: "/menu?category=dessert", label: "Desserts" },
  { href: "/menu?category=drink", label: "Drinks" },
];

const navLinks: { href: string; label: string; items?: NavItem[] }[] = [
  { href: "/", label: "Home" },
  { href: "/branches", label: "Locations", items: branchItems },
  { href: "/menu", label: "Menu", items: menuItems },
  { href: "/franchise", label: "Franchise" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const actions = [
  { href: "/profile", label: "Account", icon: "user" },
  { href: "/cart", label: "Cart", icon: "shopping-cart" },
  { href: "/search", label: "Search", icon: "search-normal", desktopOnly: true },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Header({ isLoggedIn }: { isLoggedIn: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  // Other pages (the cart) can ask for the login dialog
  useEffect(() => {
    const openLogin = () => setLoginOpen(true);
    window.addEventListener("open-login", openLogin);
    return () => window.removeEventListener("open-login", openLogin);
  }, []);

  return (
    <header className="relative border-b border-gray-2 bg-white">
      <div className="mx-auto grid max-w-site grid-cols-[1fr_auto_1fr] items-center px-4 py-3 lg:flex lg:justify-between lg:px-4 lg:py-4">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="justify-self-start rounded p-1 text-gray-8 lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>

        <Link href="/" aria-label="Olive & Hearth" className="block">
          <Image src="/Olive and Hearth Restaurant Emblem.png" alt="Olive & Hearth" width={96} height={96} priority className="size-14 lg:size-20" />
        </Link>

        <nav aria-label="Main menu" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            if (link.items) {
              return <NavDropdown key={link.href} href={link.href} label={link.label} active={active} items={link.items} />;
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-1 whitespace-nowrap border-b-2 pb-1 text-body-sm font-medium ${
                  active ? "border-primary text-primary" : "border-transparent text-gray-8 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          {actions.map((action) =>
            action.icon === "user" && isLoggedIn ? (
              <UserMenu key={action.icon} onOpen={() => setOpen(false)} />
            ) : action.icon === "user" ? (
              <button
                key={action.icon}
                type="button"
                aria-label="Log in / Sign up"
                aria-haspopup="dialog"
                onClick={() => {
                  setOpen(false);
                  setLoginOpen(true);
                }}
                className="shrink-0 transition-opacity hover:opacity-80"
              >
                <HeaderIcon name="user" />
              </button>
            ) : (
              <Link
                key={action.href}
                href={action.href}
                aria-label={action.label}
                className={`shrink-0 transition-opacity hover:opacity-80 ${
                  action.desktopOnly ? "hidden lg:block" : "block"
                }`}
              >
                <HeaderIcon name={action.icon} />
              </Link>
            ),
          )}
          <ThemeToggle />
        </div>
      </div>

      {open && (
        <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/50 lg:hidden" />
      )}
      <nav
        id="mobile-menu"
        aria-label="Mobile menu"
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto bg-white shadow-xl transition-all duration-300 ease-out lg:hidden ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex justify-end px-4 pt-3">
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="p-1 text-2xl leading-none text-gray-8">
            &times;
          </button>
        </div>
        <ul className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            const expanded = subOpen === link.href;
            return (
              <li key={link.href}>
                <div className={`flex items-center rounded-lg transition-colors ${active ? "bg-tint-1 text-primary" : "text-gray-8 hover:bg-gray-1"}`}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="block flex-1 px-3 py-3 text-body-md"
                  >
                    {link.label}
                  </Link>
                  {link.items && (
                    <button
                      type="button"
                      aria-label={`${link.label} submenu`}
                      aria-expanded={expanded}
                      onClick={() => setSubOpen(expanded ? null : link.href)}
                      className="px-3 py-3"
                    >
                      <Icon name="arrow-down" size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {link.items && expanded && (
                  <ul className="ml-3 mt-1 flex flex-col border-l border-gray-3 pl-2">
                    {link.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-body-sm text-gray-8 hover:bg-gray-1"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {loginOpen && !isLoggedIn && <LoginModal onClose={() => setLoginOpen(false)} />}
      <CartSync isLoggedIn={isLoggedIn} />
    </header>
  );
}
