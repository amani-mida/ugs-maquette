"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/m3/site";
import { ThemeToggle } from "./theme-toggle";
import { Button, Emblem } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const { scrollY } = useScroll();
  const isActive = (href: string) => (href === "/maquette-3" ? pathname === "/maquette-3" : pathname.startsWith(href));

  useMotionValueEvent(scrollY, "change", (position) => {
    setIsAtTop(position < 40);
    setIsHidden(position > 200 && position > (scrollY.getPrevious() ?? 0));
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const close = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [isOpen]);

  const links = nav.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setIsOpen(false)}
      aria-current={isActive(href) ? "page" : undefined}
      className={`link-line hover:text-accent ${isActive(href) ? "font-medium text-accent" : ""}`}
    >
      {label}
    </Link>
  ));

  /** Sur ces pages, le menu est posé directement sur la vidéo ou la photo tant qu'on est en haut. */
  const isOverVideo = ["/maquette-3", "/maquette-3/contact", "/maquette-3/nuit-de-garde"].includes(pathname) && isAtTop && !isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color] duration-500 focus-within:translate-y-0 ${
        isOverVideo ? "on-dark border-transparent bg-transparent" : "border-line bg-panel"
      } ${isHidden && !isOpen ? "-translate-y-full" : ""}`}
    >
      <div className="shell flex h-[74px] items-center justify-between lg:grid lg:h-[86px] lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <Link href="/maquette-3" aria-label={`${site.name}${site.suffix}, accueil`} onClick={() => setIsOpen(false)} className="justify-self-start">
          <Emblem className="h-[58px] lg:h-[68px]" />
        </Link>
        <nav aria-label="Navigation principale" className="hidden gap-5 whitespace-nowrap lg:flex xl:gap-[30px]">
          {links}
        </nav>
        <div className="flex items-center gap-2 justify-self-end lg:gap-5">
          <span className="eyebrow hidden whitespace-nowrap min-[1600px]:block">{site.badge}</span>
          <ThemeToggle />
          <Button href="/maquette-3/contact" className="whitespace-nowrap max-sm:hidden">
            Demander un devis
          </Button>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setIsOpen(!isOpen)}
            className="grid size-11 cursor-pointer place-content-center gap-1.5 rounded-full bg-signal lg:hidden"
          >
            <span className={`h-0.5 w-5 bg-onsignal transition-transform ${isOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-onsignal transition-transform ${isOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="display flex h-[calc(100dvh-74px)] flex-col gap-5 overflow-y-auto bg-ink px-5 py-10 text-[42px] text-heading lg:hidden"
        >
          {links}
          <a href={site.phoneHref} className="mt-auto font-sans text-lg normal-case text-mute">
            {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
