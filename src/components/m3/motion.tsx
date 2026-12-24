"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Mouvements propres à la maquette 3. Tous s'arrêtent si le visiteur a demandé moins d'animations. */

const ease = [0.16, 1, 0.3, 1] as const;
const viewport = { once: true, margin: "0px 0px -10% 0px" } as const;

/** Ligne de titre qui monte de derrière un cache. La marge du cache laisse passer accents et jambages. */
export function MaskLine({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.span initial="hidden" whileInView="shown" viewport={viewport} className={`block [clip-path:inset(-.12em_-.1em_-.14em)] ${className}`}>
      <motion.span
        data-reveal=""
        className="block"
        variants={{ hidden: { y: "128%" }, shown: { y: 0, transition: { duration: 1.1, delay, ease } } }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Photo qui glisse légèrement dans son cadre pendant le défilement. `className` donne la taille du cadre. */
export function Parallax({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%] motion-reduce:transform-none!">
        {children}
      </motion.div>
    </div>
  );
}

/** Photo dévoilée de bas en haut, puis animée par `Parallax`. */
export function PhotoReveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={viewport} className={`relative overflow-hidden ${className}`}>
      <motion.div
        data-reveal=""
        className="absolute inset-0 motion-reduce:[clip-path:none]!"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 },
          shown: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 1.4, delay, ease } },
        }}
      >
        <Parallax className="absolute inset-0">{children}</Parallax>
      </motion.div>
    </motion.div>
  );
}

/** Filet horizontal qui se trace de gauche à droite. */
export function DrawnLine({ className = "" }: { className?: string }) {
  return (
    <motion.span aria-hidden="true" initial="hidden" whileInView="shown" viewport={viewport} className={className}>
      <motion.span
        data-reveal=""
        className="block size-full origin-left bg-accent"
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1.6, delay: 0.2, ease } } }}
      />
    </motion.span>
  );
}

/** Liste dont le filet orange avance avec la lecture. */
export function ProgressList({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className={`relative ${className}`}>
      <ol className="border-t border-line max-lg:pl-5">{children}</ol>
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute inset-y-0 left-0 w-[3px] origin-top rounded-full bg-signal motion-reduce:transform-none!"
      />
    </div>
  );
}

/** Contenu du bandeau d'accueil, qui s'efface doucement quand on quitte la vidéo. */
export function HeroContent({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 90]);
  const opacity = useTransform(scrollY, [180, 640], [1, 0]);

  return (
    <motion.div style={{ y, opacity }} className={`motion-reduce:transform-none! motion-reduce:opacity-100! ${className}`}>
      {children}
    </motion.div>
  );
}
