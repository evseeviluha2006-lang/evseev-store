import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/_components/Header";
import Footer from "@/_components/Footer";
import JsonLd from "@/_components/JsonLd";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const evseevGlav = localFont({
  src: "./fonts/EVSEEVGLAV.ttf",
  variable: "--font-evseev-glav",
  display: "swap",
});

const BRAND_TITLE = "EVSEEV — Streetwear из Калининграда | Бренд одежды и капсульные дропы";
const BRAND_DESCRIPTION =
  "Официальный магазин бренда EVSEEV из Калининграда: стритвир, лимитированные капсулы, коллекция COUTURE, архивные вещи и обучение шитью. Доставка по России.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.evseev.store"),
  title: {
    default: BRAND_TITLE,
    template: "%s — EVSEEV",
  },
  description: BRAND_DESCRIPTION,
  keywords: [
    "EVSEEV",
    "Евсеев бренд одежды",
    "EVSEEV streetwear",
    "стритвир Калининград",
    "одежда EVSEEV",
    "капсульные коллекции",
    "COUTURE EVSEEV",
    "обучение шитью Калининград",
  ],
  alternates: { canonical: "/" },
  verification: {
    google: "google87a63e479c0d0bd3.html",
    yandex: "13c0c5cca08da670",
  },
  openGraph: {
    title: BRAND_TITLE,
    description: BRAND_DESCRIPTION,
    url: "/",
    siteName: "EVSEEV",
    type: "website",
    locale: "ru_RU",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "EVSEEV — streetwear из Калининграда",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_TITLE,
    description: BRAND_DESCRIPTION,
    images: ["/og.jpg"],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": "https://www.evseev.store/#organization",
      name: "EVSEEV",
      alternateName: "Евсеев",
      url: "https://www.evseev.store",
      logo: "https://www.evseev.store/logo.png",
      image: "https://www.evseev.store/og.jpg",
      description: BRAND_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Каштановая аллея, 1А",
        postalCode: "236010",
        addressLocality: "Калининград",
        addressCountry: "RU",
      },
      sameAs: [
        "https://t.me/evseevdizain",
        "https://www.instagram.com/evseev_design",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.evseev.store/#website",
      url: "https://www.evseev.store",
      name: "EVSEEV",
      inLanguage: "ru-RU",
      publisher: { "@id": "https://www.evseev.store/#organization" },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#f2f1ec",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${spaceGrotesk.variable} ${evseevGlav.variable} font-sans antialiased`}
      >
        <JsonLd data={siteJsonLd} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
