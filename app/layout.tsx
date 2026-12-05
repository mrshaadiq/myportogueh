import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `Portfolio ${profile.name}, ${profile.role}. ${profile.tagline}`,
};
export const viewport: Viewport = { themeColor: "#050915" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={mono.variable}>
      <body>{children}</body>
    </html>
  );
}
