import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Load fonts via next/font — self-hosted, no @import needed
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Assistant — Ask Anything",
  description: "A clean AI assistant starter app built with Next.js.",
  icons: {
    icon: "/ca-logo.png",
    apple: "/ca-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      {/* antialiased makes text render crisply on all screens */}
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
