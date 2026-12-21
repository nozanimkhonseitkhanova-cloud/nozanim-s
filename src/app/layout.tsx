import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { splashScreens } from "@/lib/splash-screens";
import ServiceWorker from "@/components/ServiceWorker";
import { isActivityBookSite, siteName } from "@/lib/app-mode";
import "./globals.css";

// Fonts are bundled with the app instead of loaded from Google at start-up.
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: isActivityBookSite ? "Activity Book — Speakout, Academy Stars & Project" : "SpeakLevel — English Speaking Assessment",
  description: isActivityBookSite
    ? "Speaking activities and printable worksheets for every unit of Speakout, Academy Stars and Project."
    : "AI-powered English speaking assessment platform for language schools. Placement tests and speaking evaluation based on Speakout 3rd Edition.",
  applicationName: siteName,
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "black",
    startupImage: splashScreens,
  },
  icons: {
    icon: [{ url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#060a13",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Inline dark background so the very first frame is never white.
    <html lang="en" className={`${inter.variable} ${mono.variable}`} style={{ background: "#060a13" }}>
      <body style={{ background: "#060a13" }}>
        <div className="app-container">
          {children}
        </div>
        <ServiceWorker />
      </body>
    </html>
  );
}
