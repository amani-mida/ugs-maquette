"use client";

import { MotionConfig, animate, motion, useInView } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const tags = { div: motion.div, span: motion.span, p: motion.p, li: motion.li };

export function Reveal({
  children,
  as = "div",
  delay = 0,
  className,
}: {
  children: ReactNode;
  as?: keyof typeof tags;
  delay?: number;
  className?: string;
}) {
  const Tag = tags[as];

  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Compteur : la valeur finale est rendue côté serveur, puis animée à l'entrée dans l'écran. */
export function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (value) => {
        node.textContent = `${prefix}${Math.round(value)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [isInView, to, prefix, suffix]);

  return <span ref={ref} className="tabular-nums">{`${prefix}${to}${suffix}`}</span>;
}
