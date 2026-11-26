import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Masterclass Acquisition Client — Club des Dirigeants",
  description:
    "Comment construire un système d’acquisition client durable pour votre entreprise ? Masterclass animée par Said Jabouri — CDD Tanger Victoire.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0078E8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preload" as="image" href="/images/said-jabouri.webp" />
        <link rel="preload" as="image" href="/images/cdd-logo.webp" />
        <link rel="preload" as="image" href="/images/magnet-scene.jpg" />
      </head>
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
