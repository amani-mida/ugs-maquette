"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { milestones } from "@/lib/m3/content";

/** Hauteur de départ de chaque colonne, en arche. */
const offsets = ["lg:mt-[110px]", "lg:mt-[55px]", "lg:mt-0", "lg:mt-[55px]", "lg:mt-[110px]"];

/** Frise épinglée : le défilement de la page fait avancer les années. */
export function Timeline({ heading }: { heading: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActive(Math.min(milestones.length - 1, Math.max(0, Math.floor(progress * milestones.length))));
  });

  const goTo = (index: number) => {
    const section = ref.current;
    if (!section) {
      return;
    }
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: section.offsetTop + (travel * (index + 0.5)) / milestones.length });
  };
  const current = milestones[active];

  return (
    <section ref={ref} className="relative h-[400vh] bg-ink">
      <div className="sticky top-0 flex h-svh flex-col pt-[90px] lg:pt-[104px]">
        <div className="shell flex min-h-0 grow flex-col pb-5">
          <div className="relative flex min-h-0 grow flex-col overflow-hidden rounded-[20px] border border-line bg-black pt-10 text-center lg:pt-12">
            {heading}
            <ol className="relative mx-auto mt-8 grid w-full max-w-[1150px] grow grid-cols-5">
              {milestones.map((milestone, index) => {
                const isActive = index === active;
                return (
                  <li key={milestone.year} className={`flex flex-col items-center ${offsets[index]}`}>
                    <button type="button" onClick={() => goTo(index)} aria-current={isActive ? "step" : undefined} className={`flex cursor-pointer flex-col items-center gap-3 transition-colors duration-500 lg:text-lg ${isActive ? "text-accent" : ""}`}>
                      {milestone.year}
                      <span className={`grid size-10 place-items-center rounded-full border transition-colors duration-500 lg:size-[60px] ${isActive ? "border-accent" : "border-line"}`}>
                        <span className={`star size-5 transition-colors duration-500 ${isActive ? "bg-tint" : "bg-line"}`} />
                      </span>
                    </button>
                    <span aria-hidden="true" className={`w-px grow transition-colors duration-500 ${isActive ? "bg-tint" : "bg-line"}`} />
                  </li>
                );
              })}
            </ol>
            <div aria-live="polite" className="absolute inset-x-0 bottom-8 mx-auto w-[270px] overflow-hidden rounded-[20px] border border-line bg-panel">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={current.year} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                  <p className="display bg-mark py-3 text-[26px] text-onmark">{current.year}</p>
                  <div className="min-h-[150px] px-6 py-6">
                    <h3 className="display text-[21px] text-heading">{current.title}</h3>
                    <p className="mt-2 leading-[1.25]">{current.text}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
