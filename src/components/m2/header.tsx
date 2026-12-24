"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Emblem } from "@/components/ui";
import { contactHref, m2Nav, root } from "@/lib/m2";
import { Cta } from "./ui";

export function M2Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md" onKeyDown={(event) => event.key === "Escape" && close()}>
      <div className="shell flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <Link href={root} onClick={close} className="flex items-center gap-3 text-lg font-semibold whitespace-nowrap text-paper" aria-label="UGS Sécurité, accueil">
          <Emblem className="h-14 lg:h-16" />
          UGS Sécurité
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {m2Nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="border-b-2 border-transparent py-1 text-paper transition-colors hover:text-accent aria-[current=page]:border-accent"
            >
              {item.short}
            </Link>
          ))}
        </nav>
        <Cta href={contactHref} className="max-lg:hidden">Demander un devis</Cta>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="m2-menu"
          className="min-h-11 cursor-pointer rounded-full border border-white/25 px-5 font-medium text-paper lg:hidden"
        >
          {isOpen ? "Fermer" : "Menu"}
        </button>
      </div>
      {isOpen && (
        <nav id="m2-menu" aria-label="Navigation mobile" className="shell flex h-[calc(100dvh-76px)] flex-col overflow-y-auto bg-ink pt-4 pb-10 lg:hidden">
          {m2Nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className="border-b border-line py-4 text-2xl font-medium tracking-tight text-paper aria-[current=page]:text-accent">
              {item.label}
            </Link>
          ))}
          <span onClick={close} className="mt-8 grid"><Cta href={contactHref}>Demander un devis</Cta></span>
        </nav>
      )}
    </header>
  );
}
