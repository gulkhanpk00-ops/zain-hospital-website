import type { Metadata } from "next";
import { Geist, Noto_Sans_Arabic } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zainhospital.com"),
  title: "Zain General And Surgical Hospital Battagram",
  description:
    "Professional general and surgical hospital care in Battagram with consultations, diagnostics, urgent support, and appointment assistance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${notoArabic.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
