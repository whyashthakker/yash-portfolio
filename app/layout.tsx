import type { Metadata } from "next";
import { Press_Start_2P, Geist } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Yash Thakker | AI Instructor & Product Leader",
  description: "Yash Thakker is a distinguished expert in Generative AI with 12+ years of experience building AI products & teaching 120K+ students worldwide.",
  keywords: ["AI", "Generative AI", "Product Strategy", "SaaS Development", "AI Consulting", "Technical Leadership", "Educational Design"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${pressStart.variable} ${geist.variable} antialiased bg-black text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
