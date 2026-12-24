import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Montserrat,
  Pinyon_Script,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-montserrat",
});

// Menggunakan Pinyon Script untuk nuansa kaligrafi editorial yang elegan
const scriptFont = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-playwrite",
});

export const metadata: Metadata = {
  title: "Tuti-Rifki | Ethereal Vows",
  description: "Cinematic Digital Wedding Invitation",
  icons: {
    icon: [{ url: "/thrifr-v2.png", type: "image/png" }],
    shortcut: "/thrifr-v2.png",
    apple: "/thrifr-v2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${montserrat.variable} ${scriptFont.variable} font-sans bg-zinc-950 text-zinc-50 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}