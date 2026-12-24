import type { Metadata } from "next";
import { NightWatch } from "@/components/m3/night/night-watch";

export const metadata: Metadata = {
  title: "Une nuit de garde",
  description: "De 18 h à 6 h, une nuit de garde racontée par sa main courante.",
};

/** Essai de scène signature, hors menu. À intégrer à l'accueil si elle est retenue. */
export default function NightWatchPage() {
  return <NightWatch />;
}
