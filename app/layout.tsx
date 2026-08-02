import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "The Praise Board — Tip Ifeoma On-Chain",
  description:
    "A transparent tip jar on Ethereum. Connect your wallet, send a tip with a note, and watch your support appear on the live wall of supporters. No middleman, no fees.",
  openGraph: {
    title: "The Praise Board — Tip Ifeoma On-Chain",
    description:
      "A transparent tip jar on Ethereum. Send a tip and see it on the live wall of supporters.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Praise Board — Tip Ifeoma On-Chain",
    description:
      "A transparent tip jar on Ethereum. No middleman, no fees.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
