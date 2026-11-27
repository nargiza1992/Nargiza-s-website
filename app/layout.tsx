import type { Metadata, Viewport } from "next";
import { Unbounded, Manrope, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Nav from "@/components/ui/Nav";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { profile } from "@/lib/content";

const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--font-unbounded", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"], weight: ["400", "500"], style: ["italic", "normal"], variable: "--font-cormorant", display: "swap",
});
const jetbrains = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-jetbrains", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Наргиза Иманалиева — преподаватель английского, тренер для учителей, AI-креатор";
const description =
  "Портфолио Иманалиевой Наргизы Артуровны: 8 лет преподавания английского (ОФИО «Лингва», школа-гимназия № 67), тренинги по методике для учителей со всего Кыргызстана, сайты и AI-контент для соцсетей.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Наргиза Иманалиева" },
  description,
  keywords: [
    "преподаватель английского Бишкек", "английский для детей и взрослых", "тренинги для учителей",
    "методика преподавания английского", "AI контент", "создание сайтов", "Наргиза Иманалиева",
  ],
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "ru_RU", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#07060b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.latin,
  jobTitle: "English Teacher, Teacher Trainer, AI Content Creator",
  telephone: "+996702534275",
  address: { "@type": "PostalAddress", addressLocality: "Бишкек", addressCountry: "KG" },
  worksFor: [{ "@type": "Organization", name: "ОФИО «Лингва»" }, { "@type": "Organization", name: "Школа-гимназия № 67" }],
  knowsAbout: ["English teaching methodology", "Teacher training", "Artificial intelligence", "Web development", "Content creation"],
  url: siteUrl,
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      data-theme="dark"
      suppressHydrationWarning
      className={`${unbounded.variable} ${manrope.variable} ${cormorant.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Перейти к содержимому</a>
        <SmoothScroll>
          <ScrollProgress />
          <Nav />
          <main id="main">{children}</main>
        </SmoothScroll>
        <Cursor />
        <div className="grain" aria-hidden />
        <Toaster position="bottom-center" theme="dark" richColors />
      </body>
    </html>
  );
}
