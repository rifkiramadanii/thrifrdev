import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Montserrat,
  Playwrite_IT_Moderna,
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

const playwrite = Playwrite_IT_Moderna({
  weight: ["100", "200", "300", "400"],
  variable: "--font-playwrite",
});

export const metadata: Metadata = {
  title: "Tuti-Rifki | Ethereal Vows",
  description: "Cinematic Digital Wedding Invitation",
  icons: {
    icon: [{ url: "/thrifr.png", type: "image/png" }],
    shortcut: "/thrifr.png",
    apple: "/thrifr.png",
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
        className={`${cormorant.variable} ${montserrat.variable} ${playwrite.variable} font-sans bg-zinc-950 text-zinc-50 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}