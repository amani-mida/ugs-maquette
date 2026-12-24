import { Button, Marquee } from "./ui";
import { jobs } from "@/lib/m3/site";

export function HiringBar({ tone = "dark" }: { tone?: "dark" | "signal" }) {
  const isSignal = tone === "signal";

  return (
    <div
      className={`grid items-center gap-6 px-6 py-7 lg:grid-cols-[auto_minmax(0,390px)_auto] lg:justify-between lg:px-[30px] ${
        isSignal ? "bg-mark text-onmark" : "border-t border-line bg-ink"
      }`}
    >
      <p className={`text-xl ${isSignal ? "" : "text-paper"}`}>
        Nous <span className={isSignal ? "font-medium" : "text-accent"}>recrutons</span> dans nos 14 villes.
      </p>
      <Marquee
        className={`eyebrow ${isSignal ? "" : "text-accent"}`}
        items={jobs.map((job) => <span key={job} className="pr-4 text-xs">{job}<span className="pl-4">•</span></span>)}
      />
      <Button href="/maquette-3/contact" tone={isSignal ? "dark" : "signal"} className="justify-self-start">
        Voir les postes
      </Button>
    </div>
  );
}
