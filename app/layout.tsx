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
  title: {
    default: "La Maison — Fine Dining Restaurant",
    template: "%s | La Maison",
  },
  description:
    "Experience exquisite flavors crafted with passion at La Maison. View our menu, make reservations, and discover unforgettable dining.",
  keywords: [
    "restaurant",
    "fine dining",
    "reservations",
    "gourmet",
    "menu",
    "La Maison",
  ],
  openGraph: {
    title: "La Maison — Fine Dining Restaurant",
    description:
      "Experience exquisite flavors crafted with passion at La Maison.",
    type: "website",
    locale: "en_US",
    siteName: "La Maison",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Maison — Fine Dining Restaurant",
    description:
      "Experience exquisite flavors crafted with passion at La Maison.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
