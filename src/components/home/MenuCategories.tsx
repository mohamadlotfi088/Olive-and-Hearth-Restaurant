import Image from "next/image";
import Link from "next/link";

// عکس‌ها (PNG بدون پس‌زمینه) را در public/home بگذارید
const categories = [
  { label: "Main Courses", image: "/home/menu-main.png" },
  { label: "Appetizers", image: "/home/menu-appetizer.png" },
  { label: "Desserts", image: "/home/menu-dessert.png" },
  { label: "Drinks", image: "/home/menu-drink.png" },
];

export default function MenuCategories() {
  return (
    <section className="py-8 lg:py-12">
      {/* <h2 className="mb-6 text-center text-h6 lg:mb-10 lg:text-h4">Menu</h2> */}

      <ul className="mx-auto grid max-w-xs grid-cols-2 gap-x-4 gap-y-6 lg:max-w-none lg:grid-cols-4 lg:gap-x-6">
        {categories.map((item) => (
          <li key={item.label}>
            <Link
              href="/menu"
              className="group flex flex-col items-center gap-3 rounded-2xl border border-accent bg-white px-3 py-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none lg:gap-4 lg:py-8"
            >
              <span className="relative block aspect-square w-full max-w-48">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 192px, 40vw"
                  className="object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
              </span>
              <span className="whitespace-nowrap text-body-md font-semibold text-gray-8 group-hover:text-primary lg:text-body-xl">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
