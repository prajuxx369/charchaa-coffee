import type { Metadata } from "next";
import { Cinzel, Inter, Rozha_One } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-playfair", // keep the variable name the same so we don't have to rewrite all tailwind classes
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const rozha = Rozha_One({
  weight: "400",
  variable: "--font-rozha",
  subsets: ["devanagari", "latin"],
});

export const metadata: Metadata = {
  title: "Charchaa Coffee - Where every cup starts a conversation",
  description: "A premium animated café experience offering handcrafted coffee, comfortable spaces, and relaxed moments.",
  icons: {
    icon: "/logo.jpg.png",
  },
};

import LenisProvider from "@/components/LenisProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} ${rozha.variable} antialiased`}>
      <body className="font-sans text-dark bg-cream overflow-x-hidden selection:bg-maroon selection:text-cream">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
