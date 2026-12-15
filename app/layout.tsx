import type { Metadata, Viewport } from "next";
import { Anton, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NECTRA — Pressed fresh. Poured loud.",
  description: "Cold-pressed juices and smoothies, made your way.",
};

export const viewport: Viewport = {
  themeColor: "#2a4d2f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${anton.variable} ${instrument.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
