import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { cookies } from "next/headers";
import Header from "@/components/layout/Header";
import HeroSlider from "@/components/layout/HeroSlider";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], display: "swap" });
const heading = Fraunces({ subsets: ["latin"], display: "swap", variable: "--font-heading" });

const themeScript = `(function(){var m;try{m=localStorage.getItem("theme")}catch(e){}var h=new Date().getHours();var d=m==="dark"||(m!=="light"&&(h>=19||h<7));document.documentElement.dataset.theme=d?"dark":"light"})()`;

export const metadata: Metadata = {
  title: "Olive & Hearth",
  description: "Order food online",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const isLoggedIn = (await cookies()).has("accessToken");

  return (
    <html lang="en" dir="ltr" className={heading.variable} suppressHydrationWarning>
      <head>
        {/* Sets the theme before the first paint to avoid a light flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${body.className} flex min-h-screen flex-col overflow-x-clip`}>
        <Header isLoggedIn={isLoggedIn} />
        <HeroSlider />
        <main className="mx-auto w-full max-w-site flex-1 p-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
