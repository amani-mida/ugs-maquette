"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** En-tête, pied de page et palettes de la maquette 1 : masqués sur les maquettes 2 et 3, qui ont les leurs. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return /^\/maquette-[23](\/|$)/.test(usePathname()) ? null : children;
}
