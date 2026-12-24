"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/m3/ui";
import { NightScene } from "./night-scene";

/** `at` : moment du défilement (0 à 1) où la ligne s'écrit. `minutes` : temps écoulé depuis 18 h. */
const entries = [
  { at: 0.1, minutes: 0, time: "18:00", text: "Prise de poste, consigne lue", headline: "Le poste est pris." },
  { at: 0.25, minutes: 280, time: "22:40", text: "Ronde extérieure, rien à signaler", headline: "Tout est calme." },
  { at: 0.44, minutes: 494, time: "02:14", text: "Portail ouvert, levée de doute", headline: "Le portail s'ouvre.", isAlert: true },
  { at: 0.6, minutes: 503, time: "02:23", text: "Site sécurisé, client prévenu", headline: "Neuf minutes plus tard, c'est réglé." },
  { at: 0.88, minutes: 720, time: "06:00", text: "Relève, rapport envoyé", headline: "Vous avez dormi. Nous avons tout noté." },
];

const formatClock = (minutes: number) => {
  const total = (18 * 60 + Math.round(minutes)) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

/** Une nuit de 18 h à 6 h : le défilement fait avancer l'horloge, le ciel et la main courante. */
export function NightWatch() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [written, setWritten] = useState(0);
  const clock = useTransform(() =>
    formatClock(interpolate(scrollYProgress.get())),
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setWritten(entries.filter((entry) => progress >= entry.at).length);
  });

  const isOver = written === entries.length;

  return (
    <section ref={ref} className="on-dark relative h-[560svh] bg-black">
      <div className="sticky top-0 h-svh overflow-hidden text-white">
        <NightScene progress={scrollYProgress} />

        <div className="shell relative flex h-full flex-col pt-[96px] lg:grid lg:grid-cols-[1fr_360px] lg:items-start lg:gap-12 lg:pt-[13svh]">
          <div>
            <motion.p aria-hidden="true" className="display text-[clamp(5rem,27vw,8rem)] leading-[.95] tabular-nums lg:text-[clamp(8rem,min(17vw,30svh),17rem)]">
              {clock}
            </motion.p>
            <div className="relative mt-3 min-h-[108px] lg:mt-5">
              <div className={`transition-[opacity,transform] duration-500 ${written === 0 ? "" : "-translate-y-3 opacity-0"}`}>
                <h1 className="display text-[clamp(1.75rem,7vw,2.75rem)] leading-[1.12] lg:text-[clamp(2.25rem,3.6vw,3.5rem)]">Une nuit de garde</h1>
                <p className="mt-2 text-lg">Faites défiler pour la vivre, de 18 h à 6 h.</p>
              </div>
              {entries.map((entry, index) => (
                <div
                  key={entry.time}
                  aria-hidden={written !== index + 1}
                  inert={written !== index + 1}
                  className={`absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 ${
                    written === index + 1 ? "delay-150" : written > index + 1 ? "-translate-y-3 opacity-0" : "translate-y-3 opacity-0"
                  }`}
                >
                  <p className="display max-w-[15em] text-[clamp(1.75rem,7vw,2.75rem)] leading-[1.12] lg:text-[clamp(2.25rem,3.6vw,3.5rem)]">{entry.headline}</p>
                  {index === entries.length - 1 && (
                    <Button href="/maquette-3/contact" className="mt-5">Confier mon site</Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={`mt-4 rounded-[20px] border border-white/15 bg-[#070d22]/85 p-5 transition-opacity duration-500 lg:mt-3 lg:p-7 ${written ? "" : "opacity-0"} ${isOver ? "max-lg:mt-16" : ""}`}>
            <p className="eyebrow text-[#b9c0d6]">Main courante</p>
            <ol className="mt-3 lg:mt-4">
              {entries.map((entry, index) => (
                <li
                  key={entry.time}
                  className={`gap-4 border-t border-white/12 py-3 lg:grid lg:grid-cols-[58px_1fr] lg:py-4 ${index === written - 1 ? "grid grid-cols-[58px_1fr]" : "hidden"} transition-[opacity,transform] duration-700 ${
                    index < written ? "" : "translate-y-2 opacity-0"
                  }`}
                >
                  <span className={`font-semibold tabular-nums ${entry.isAlert ? "text-[#ff7a1f]" : "text-[#8d9cc8]"}`}>{entry.time}</span>
                  <span className="leading-[1.3]">{entry.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Minutes écoulées selon le défilement : le temps ralentit entre l'alerte et sa résolution. */
function interpolate(progress: number) {
  const next = entries.findIndex((entry) => progress < entry.at);
  if (next === 0) return 0;
  if (next === -1) return entries[entries.length - 1].minutes;
  const from = entries[next - 1];
  const to = entries[next];
  return from.minutes + ((progress - from.at) / (to.at - from.at)) * (to.minutes - from.minutes);
}
