import type { Metadata } from "next";
import {
  Bebas_Neue,
  Cormorant_Garamond,
  Geist,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider, TouchProvider } from "@/components/providers";
import { NavBar } from "@/features/nav-bar/components";
import { DrawerAudioPlayer } from "@/features/audio-player/components/drawer-audio-player";
import { getBeats } from "@/features/beats/db/beats.queries";
import { siteConfig } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display: títulos grandes (hero, secciones)
const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

// Texto editorial en itálica
const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "IBRATT — Beats y producción musical",
    template: "%s | IBRATT",
  },
  description:
    "Beats, producción y composición de IBRATT. Escucha y licencia beats de trap, reggaetón, afrobeat y más.",
  openGraph: {
    siteName: "IBRATT",
    type: "website",
    locale: "es_CO",
    images: ["/assets/hero.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const beats = await getBeats();

  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${cormorantGaramond.variable} antialiased scroll-smooth`}
    >
      <body className="flex flex-col h-svh">
        <NavBar />
        <TouchProvider />
        <ThemeProvider>
          <main className="flex-1 pt-navbar pb-audioplayer w-full">
            {children}
            <footer className="relative w-full h-footer bg-black flex items-center justify-center text-sm text-muted-foreground">
              <a href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
            </footer>
          </main>
        </ThemeProvider>
        <DrawerAudioPlayer beats={beats} />
      </body>
    </html>
  );
}
