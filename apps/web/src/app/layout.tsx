import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// GitHub Pages project sites are served under a path prefix. Next prefixes
// <Link> and _next assets automatically, but metadata URLs must be built with
// the prefix explicitly.
const basePath = process.env.NEXT_STATIC_EXPORT === "1" ? "/OpenTune" : "";

export const metadata: Metadata = {
  title: { default: "OpenTune - one web app for every audio device", template: "%s | OpenTune" },
  description:
    "Battery, ANC, EQ and touch controls for earbuds, headphones, DACs and MIDI gear - straight from the browser. Open source, no accounts, nothing uploaded.",
  manifest: `${basePath}/manifest.webmanifest`,
  applicationName: "OpenTune",
  icons: { icon: `${basePath}/icon.svg` },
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
