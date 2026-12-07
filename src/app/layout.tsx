import type { Metadata, Viewport } from "next";
import { Cormorant, Albert_Sans, Azeret_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE, SITE_URL, venueJsonLd } from "@/lib/site";

const cormorant = Cormorant({ subsets: ["latin"], variable: "--font-cormorant", weight: ["500", "600", "700"], style: ["normal", "italic"] });
const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert" });
const azeret = Azeret_Mono({ subsets: ["latin"], variable: "--font-azeret", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SITE.keywords,
  authors: [{ name: SITE.brand }],
  creator: SITE.brand,
  publisher: SITE.brand,
  category: "sports",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: { type: "website", siteName: SITE.brand, locale: SITE.locale, url: "/", title: SITE.title, description: SITE.description },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  other: { "geo.region": "IN-KA", "geo.placename": "Sarjapura", "geo.position": "12.79;77.78", ICBM: "12.79, 77.78" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2ebdd" },
    { media: "(prefers-color-scheme: dark)", color: "#13281f" },
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${albert.variable} ${azeret.variable}`}>
      <body>
        <JsonLd data={venueJsonLd()} />
        <Providers>
          <Nav />
          <main id="main" className="min-h-[100svh]">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
