import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/m3/footer";
import { Header } from "@/components/m3/header";
import { WhatsAppButton } from "@/components/m3/whatsapp-button";

/** Une seule police pour les titres et les textes. */
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const metadata: Metadata = { robots: { index: false } };

/** Maquette 3 : copie de la maquette 1, à faire évoluer sans toucher à l'original. Fond bleu nuit #070d22 et orange. */
export default function M3Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${hanken.variable} m3 font-sans`}>
      <Header />
      {children}
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
