import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

// Heading font — used for titles, buttons, and display text
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

// Body font — used for paragraphs and general UI text
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MineVerse | Exclusive Minecraft Resources",
  description:
    "Access exclusive Minecraft maps, texture packs, skins, mods and more.",
  keywords: [
    "Minecraft",
    "Minecraft mods",
    "Minecraft texture packs",
    "Minecraft shaders",
    "Minecraft maps",
    "Minecraft skins",
  ],
  openGraph: {
    title: "MineVerse | Exclusive Minecraft Resources",
    description:
      "Access exclusive Minecraft maps, texture packs, skins, mods and more.",
    type: "website",
    siteName: "MineVerse",
  },
  twitter: {
    card: "summary_large_image",
    title: "MineVerse | Exclusive Minecraft Resources",
    description:
      "Access exclusive Minecraft maps, texture packs, skins, mods and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-background font-body text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
