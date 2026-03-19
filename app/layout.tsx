import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megadent Estetik Stomatoloji Klinika | PhD. Sahib Bilalzade",
  description:
    "Megadent — Bakıda peşəkar estetik stomatoloji klinika. Cərrahiyyə, ortodontiya, implantologiya, ağardma və daha çox xidmət. PhD. Sahib Bilalzade.",
  keywords:
    "megadent, stomatoloji, diş klinikası, estetik stomatoloji, implant, ortodontiya, Bakı, Xətai, Yasamal",
  openGraph: {
    title: "Megadent Estetik Stomatoloji Klinika",
    description: "Bakıda peşəkar estetik stomatoloji klinika. PhD. Sahib Bilalzade.",
    locale: "az_AZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="az"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-navy">{children}</body>
    </html>
  );
}
