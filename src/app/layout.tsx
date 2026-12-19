import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--nf-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--nf-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--nf-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Reflex — AI Agent & Muse AI Study Companion | Free Skydive Alternative",
  description:
    "Reflex is powered by Muse AI. Switch between Working Mode (Ironman Mode) and Muse Mode, get 4-panel instant outputs, live tough study Q&A, built-in Privacy Mode, and hyper-local internet research.",
  applicationName: "Reflex",
  keywords: [
    "Reflex",
    "Muse AI",
    "Ironman Mode",
    "Muse Mode",
    "OpenAI Skydive alternative",
    "AI study companion",
    "Privacy Mode",
    "4 panel AI output",
  ],
  openGraph: {
    title: "Reflex — AI Agent & Muse AI Study Companion",
    description:
      "Same power as Skydive, bound with Muse AI. Working Mode (Ironman Mode), Muse Mode, 4-panel instant output, built-in Privacy Mode, and deep internet research.",
    type: "website",
    siteName: "Reflex",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
