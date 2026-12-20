import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const display = localFont({
  src: "../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2",
  variable: "--font-bebas",
  weight: "400",
});

const body = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm",
  weight: "100 1000",
});

const title = "Yehtoh — Vincent Ivan Resare, Video Editor & Colorist";
const description =
  "Selected work by Vincent Ivan Resare, also known as Yehtoh. Explore stills from his editing and color grading work and get in touch.";
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = productionDomain
  ? new URL(`https://${productionDomain}`)
  : new URL("http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: base,
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Yehtoh",
    url: "/",
    title,
    description,
    images: [
      {
        url: new URL("/images/share.jpg", base),
        width: 1200,
        height: 630,
        alt: "Vincent Ivan Resare outdoors among palm trees and city buildings",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#202020" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
