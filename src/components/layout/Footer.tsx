import Link from "next/link";
import Icon from "@/components/Icon";
import ContactForm from "@/components/layout/ContactForm";

const quickLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/rules", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
];

const branches = ["Downtown", "Riverside", "Midtown", "Lakeview"];

// TODO: آدرس واقعی شبکه‌های اجتماعی را جایگزین "#" کنید.
const socials = [
  { href: "#", label: "Telegram", icon: "telegram" },
  { href: "#", label: "Instagram", icon: "instagram" },
  { href: "#", label: "Twitter", icon: "twitter" },
];

const linkClass = "text-body-sm text-gray-3 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative isolate mt-16 bg-shade-7 bg-[url(/footer-bg.jpg)] bg-cover bg-center text-white">
      {/* لایه‌ی تیره برای خوانا ماندن متن روی عکس */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-shade-7/40" />
      <div className="mx-auto grid max-w-site grid-cols-2 gap-6 px-4 py-8 lg:grid-cols-[1fr_1fr_1.8fr] lg:gap-10 lg:px-4 lg:py-10">
        <section>
          <h2 className="mb-4 text-h6">Quick Links</h2>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-4">
            {socials.map((social) => (
              <a key={social.icon} href={social.href} aria-label={social.label} className="text-gray-3 transition-colors hover:text-white">
                <Icon name={social.icon} size={24} />
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-h6">Our Locations</h2>
          <ul className="flex flex-col gap-3">
            {branches.map((name) => (
              <li key={name}>
                <Link href="/branches" className={linkClass}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="hidden lg:block">
          <h2 className="mb-4 text-h6">Send Us a Message</h2>
          <ContactForm />
        </section>
      </div>
    </footer>
  );
}
