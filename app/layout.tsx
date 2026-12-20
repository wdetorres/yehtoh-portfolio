import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { profile } from "./profile";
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

const title = `Yehtoh — ${profile.name}, ${profile.role}`;
const description = profile.description;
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
        url: new URL(profile.shareImage, base),
        alt: profile.name,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#161614" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
