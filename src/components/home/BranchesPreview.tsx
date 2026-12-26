import Image from "next/image";
import Link from "next/link";

// عکس‌ها را در public/home بگذارید
const branches = [
  {
    name: "Downtown",
    address: "100 Sample Street, Downtown",
    image: "/home/branch-ekbatan.png",
  },
  {
    name: "Riverside",
    address: "200 Sample Avenue, Riverside",
    image: "/home/branch-chalus.png",
  },
  {
    name: "Midtown",
    address: "300 Sample Boulevard, Midtown",
    image: "/home/branch-aghdasieh.png",
  },
  {
    name: "Lakeview",
    address: "400 Sample Road, Lakeview",
    image: "/home/branch-vanak.png",
  },
];

export default function BranchesPreview() {
  return (
    <section className="py-8 lg:py-12">
      <h2 className="mb-6 text-center text-h6 lg:mb-10 lg:text-h4">Visit Us</h2>

      <ul className="grid gap-3 lg:grid-cols-4 lg:gap-6">
        {branches.map((branch) => (
          <li key={branch.name}>
            <Link
              href="/branches"
              className="group flex overflow-hidden rounded border border-gray-3 bg-white transition-colors hover:border-primary lg:h-full lg:flex-col"
            >
              {/* موبایل: عکس سمت چپ؛ دسکتاپ: عکس بالای کارت */}
              <div className="relative order-2 min-h-24 w-28 shrink-0 bg-gray-3 lg:order-1 lg:aspect-[5/4] lg:min-h-0 lg:w-full">
                <Image
                  src={branch.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, 112px"
                  className="object-cover"
                />
              </div>

              <div className="order-1 flex flex-1 flex-col justify-center gap-1 p-3 lg:order-2 lg:items-center lg:gap-2 lg:p-4 lg:text-center">
                <h3 className="text-caption-lg lg:text-h5">{branch.name}</h3>
                <p className="line-clamp-2 text-caption-md text-gray-7 lg:text-body-sm">{branch.address}</p>
                {/* دکمه فقط در دسکتاپ و با هاور دیده می‌شود (جای آن همیشه رزرو است) */}
                <span className="invisible mt-2 hidden rounded border border-primary px-6 py-1 text-button-sm text-primary group-hover:visible group-focus-visible:visible lg:inline-block lg:text-button-lg">
                  View Location
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
