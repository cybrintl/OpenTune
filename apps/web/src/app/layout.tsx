import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "OpenTune - one web app for every audio device", template: "%s | OpenTune" },
  description:
    "Battery, ANC, EQ and touch controls for earbuds, headphones, DACs and MIDI gear - straight from the browser. Open source, no accounts, nothing uploaded.",
  manifest: "/manifest.webmanifest",
  applicationName: "OpenTune",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
