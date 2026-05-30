import type { Metadata } from "next";
import { Chivo, Public_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const chivo = Chivo({
  subsets: ["latin"],
  variable: "--font-chivo",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "The Shop",
  description:
    "A raw and authentic barbershop built with craft, culture, and community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${chivo.variable} ${publicSans.variable} ${spaceMono.variable} bg-background text-on-surface antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
