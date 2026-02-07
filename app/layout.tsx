import React from "react"
import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Mono } from "next/font/google";

import "./globals.css";

const _dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const _spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "StudyFlow - Student Productivity",
  description:
    "Plan your study sessions based on energy levels, deadlines, and focus. A fresh productivity tool built for students.",
};

export const viewport: Viewport = {
  themeColor: "#5e9e7e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
