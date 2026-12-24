"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/content";

const DURATION = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = testimonials[index];

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setTimeout(() => setIndex((index + 1) % testimonials.length), DURATION);
    return () => clearTimeout(timer);
  }, [index, isPaused]);

  return (
    <section
      aria-label="Témoignages"
      className="bg-ink pb-[90px] lg:pb-[80px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="shell">
        <p className="eyebrow mb-6 text-accent">Paroles de clients</p>
        <div className="grid gap-8 lg:grid-cols-[367px_1fr_272px] lg:gap-[50px]">
          <div className="relative h-[338px] overflow-hidden rounded-[15px] bg-panel">
            <AnimatePresence initial={false}>
              <motion.div key={current.image} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                <Image src={current.image} alt="" fill sizes="(min-width: 1024px) 367px, 100vw" className="object-cover object-top brightness-90" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <motion.figure key={index} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="min-h-[230px]">
              <blockquote className="max-w-[640px] text-2xl leading-[1.25] text-paper lg:text-[30px]">« {current.quote} »</blockquote>
              <figcaption className="mt-7 text-lg">
                <span className="display block text-[20px] text-accent">{current.name}</span>
                {current.role}
              </figcaption>
            </motion.figure>
            <div className="-ml-2 flex">
              {testimonials.map((item, position) => (
                <button key={item.name} type="button" onClick={() => setIndex(position)} aria-label={`Témoignage ${position + 1}`} aria-current={position === index} className="cursor-pointer p-2">
                  <span className={`block h-2 rounded-full transition-all duration-500 ${position === index ? "w-8 bg-mark" : "w-2 bg-mute/40"}`} />
                </button>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 border-line max-lg:border-t max-lg:pt-8 lg:grid-cols-1 lg:divide-y lg:divide-line lg:border-l lg:pl-[50px]">
            {current.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-center gap-2 pr-4">
                <dt className="leading-[1.25]">{stat.label}</dt>
                <dd className="display text-[31px] text-heading">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
