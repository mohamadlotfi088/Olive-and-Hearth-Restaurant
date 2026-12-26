import type { Metadata } from "next";
import Link from "next/link";
import MenuView from "@/components/menu/MenuView";
import { menuCategories, menus, type MenuCategoryId } from "@/data/menu";

export const metadata: Metadata = { title: "Menu | Olive & Hearth" };

export default async function MenuPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const active: MenuCategoryId = menuCategories.find((c) => c.id === category)?.id ?? "main";
  const sections = menus[active];

  return (
    <>
      <h1 className="sr-only">Our Menu</h1>

      {/* نوار دسته‌ها؛ تمام‌عرض و چسبیده به اسلایدر */}
      <nav aria-label="Menu categories" className="-mt-4 mb-4 mx-[calc(50%-50vw)] bg-gray-3 lg:mb-6">
        <ul className="mx-auto flex max-w-site items-center justify-center gap-6 px-4 lg:gap-10">
          {menuCategories.map((c) => {
            const isActive = c.id === active;
            return (
              <li key={c.id}>
                <Link
                  href={`/menu?category=${c.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`block border-b-2 py-3 text-body-sm lg:py-4 lg:text-body-lg ${
                    isActive ? "border-primary font-bold text-primary" : "border-transparent text-gray-7 hover:text-primary"
                  }`}
                >
                  {c.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {sections ? (
        <MenuView sections={sections} />
      ) : (
        <p className="py-16 text-center text-body-md text-gray-6">This menu is coming soon.</p>
      )}
    </>
  );
}
