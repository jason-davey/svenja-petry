import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Svenja Petry — Holistic Healthcare",
  description:
    "With over 20 years of experience as a Holistic Healthcare Practitioner, Svenja Petry supports women through the sacred cycles of life — from menstruation to menopause, pregnancy to postpartum. Based in Sydney and Mullumbimby.",
  keywords: [
    "holistic healthcare",
    "doula",
    "massage",
    "acupuncture",
    "women's health",
    "Sydney",
    "Mullumbimby",
    "pregnancy support",
    "postnatal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text-dark font-sans">
        {children}
      </body>
    </html>
  );
}
