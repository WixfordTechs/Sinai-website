import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-jakarta" });

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Sinai CargoWave | Across the Sea with Ease",
  description: "Vehicle sourcing, auto parts and shipping from the USA to Ghana, with online quotes, USD/GHS payments and live tracking.",
  openGraph: {
    type: "website",
    siteName: "Sinai CargoWave",
    title: "Sinai CargoWave | Across the Sea with Ease",
    description: "Vehicles, auto parts and shipping from the USA to Ghana – clear quotes, USD/GHS payments and live tracking.",
    images: [{ url: "/images/hero.jpg", alt: "Sinai CargoWave – USA to Ghana shipping" }],
  },

};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
