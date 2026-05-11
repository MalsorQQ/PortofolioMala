import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";

import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Malsor Qelaj | Frontend Developer & UI Engineer",
  description:
    "Recruiter-facing frontend portfolio for Malsor Qelaj, focused on premium UI systems, case studies, and production-ready interfaces.",
  metadataBase: new URL("https://malsor-qelaj.dev"),
  openGraph: {
    title: "Malsor Qelaj | Frontend Developer & UI Engineer",
    description:
      "Premium portfolio showcasing frontend projects, case studies, technical depth, and contact details.",
    url: "https://malsor-qelaj.dev",
    siteName: "Malsor Qelaj Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Malsor Qelaj | Frontend Developer & UI Engineer",
    description:
      "Modern recruiter-facing frontend portfolio with premium project storytelling."
  }
};

export const viewport: Viewport = {
  themeColor: "#10182B",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
