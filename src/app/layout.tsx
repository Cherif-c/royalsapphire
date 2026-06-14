import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Royal Sapphire Canada — Rare Gemstones & Bespoke Jewellery",
  description:
    "For fifty years, Royal Sapphire Canada has sourced the world's most extraordinary gems — each one hand-selected, ethically traced, and set by master artisans.",
  keywords: [
    "gemstones",
    "jewellery",
    "sapphires",
    "emeralds",
    "diamonds",
    "bespoke",
    "Toronto",
    "Canada",
    "GIA certified",
  ],
  openGraph: {
    title: "Royal Sapphire Canada — Rare Gemstones & Bespoke Jewellery",
    description:
      "Light, captured in stone. Rare gemstones and bespoke jewellery since 1974.",
    type: "website",
    locale: "en_CA",
    siteName: "Royal Sapphire Canada",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-obsidian text-foreground">{children}</body>
    </html>
  );
}
