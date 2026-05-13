import type { Metadata } from "next";
import { Inter, Playfair_Display, Newsreader, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "STUCO FRCRCE | Students' Council 2025-26",
  description: "Official Student Council website for Fr. Conceicao Rodrigues College of Engineering (FRCRCE), Bandra. Empowering student voice and building tomorrow's leaders.",
  keywords: ["FRCRCE", "Student Council", "STUCO", "Bandra", "Engineering College", "Mumbai", "CRMD", "Crescendo", "Euphoria"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${newsreader.variable} ${jetbrains.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
