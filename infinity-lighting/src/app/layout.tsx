import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Infinity Lighting | Christmas & Permanent Soffit Lights in Edmonton",
    template: "%s | Infinity Lighting",
  },
  description:
    "Infinity Lighting provides professional Christmas light installation and permanent soffit lighting services for homes and businesses in Edmonton, Alberta.",
  keywords: [
    "Infinity Lighting",
    "Christmas light installation Edmonton",
    "Christmas lights Edmonton",
    "permanent soffit lighting Edmonton",
    "holiday lighting Edmonton",
    "residential Christmas lights Edmonton",
    "commercial Christmas lights Edmonton",
    "soffit lighting Edmonton",
    "outdoor lighting Edmonton",
  ],
  authors: [{ name: "Infinity Lighting" }],
  creator: "Infinity Lighting",
  openGraph: {
    title: "Infinity Lighting | Christmas & Permanent Soffit Lights in Edmonton",
    description:
      "Professional Christmas light installation and permanent soffit lighting services for homes and businesses in Edmonton, Alberta.",
    siteName: "Infinity Lighting",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        {children}

        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9575986551329349"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}