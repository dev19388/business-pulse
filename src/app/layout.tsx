import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk, Sora } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const sora = Sora({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Business Pulse Prototype",
  description: "Cloud PC home screen for salon owners"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${sora.variable}`}>
      <body className="min-h-screen font-[var(--font-body)]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
