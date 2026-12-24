import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PaletteSwitcher } from "@/components/palette-switcher";
import { MotionProvider } from "@/components/reveal";
import { SiteChrome } from "@/components/site-chrome";
import { fullName, site } from "@/lib/site";

/** Archivo en graisse 800 : au plus près des lettres du logo UGS. */
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

/** Applique le thème choisi avant le premier affichage. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t;var p=localStorage.getItem("palette");if(p)document.documentElement.dataset.palette=p}catch(e){}`;

export const metadata: Metadata = {
  title: { default: `${fullName} | Gardiennage et assistance`, template: `%s | ${fullName}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-palette="a" data-scroll-behavior="smooth" className={archivo.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <a href="#contenu" className="sr-only z-[60] rounded-full bg-signal px-5 py-3 text-onsignal focus:not-sr-only focus:fixed focus:left-5 focus:top-5">
          Aller au contenu
        </a>
        <MotionProvider>
          <SiteChrome><Header /></SiteChrome>
          <main id="contenu">{children}</main>
          <SiteChrome><Footer /></SiteChrome>
          <SiteChrome><PaletteSwitcher /></SiteChrome>
        </MotionProvider>
      </body>
    </html>
  );
}
