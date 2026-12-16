import type { Metadata } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "./globals.css";
import "./site.css";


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
    <html lang="en" >
      <body>{children}</body>
    </html>
  );
}
