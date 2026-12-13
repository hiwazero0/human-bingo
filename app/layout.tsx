import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { PartyBackground } from "@/components/PartyBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "Human Bingo",
  description:
    "Meet people, snap selfies and fill all 16 squares. An icebreaker game for events and teams.",
  appleWebApp: { capable: true, title: "Human Bingo" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFAF2",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-background font-sans text-slate-900 antialiased">
        <PartyBackground />
        {children}
      </body>
    </html>
  );
}
