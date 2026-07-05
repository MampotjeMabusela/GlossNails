import { Playfair_Display, Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUSINESS } from "@/lib/constants/business";
import { SITE_IMAGES } from "@/lib/constants/images";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${BUSINESS.name} | Nail Salon at Pebble Rock`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `${BUSINESS.tagline} Visit us at ${BUSINESS.address.full}.`,
  openGraph: {
    siteName: BUSINESS.name,
    locale: "en_ZA",
    type: "website",
      images: [{ url: SITE_IMAGES.hero.src, width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
