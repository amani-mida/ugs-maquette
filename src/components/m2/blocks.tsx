import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/content";
import { roles, root, serviceIcons } from "@/lib/m2";
import { Arrow, Photo, ToFill } from "./ui";

export function ServiceIcon({ slug, className = "size-11" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={serviceIcons[slug]} />
    </svg>
  );
}

export function ServiceGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <Reveal key={service.slug} delay={(index % 3) * 0.08}>
          <Link href={`${root}/services#${service.slug}`} className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-transparent bg-panel p-7 transition-colors hover:border-accent">
            <ServiceIcon slug={service.slug} className="size-11 text-paper transition-colors group-hover:text-accent" />
            <h3 className="mt-auto pt-10 text-[1.375rem] font-medium tracking-tight text-paper">{service.title}</h3>
            <p className="mt-2 leading-[1.5]">{service.summary}</p>
            <span className="mt-5 flex items-center gap-2 font-medium text-paper transition-colors group-hover:text-accent">
              Voir le détail <Arrow />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function RoleGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {roles.map((role, index) => (
        <Reveal key={role.title} delay={index * 0.08}>
          <Photo src={role.image} alt="" position={role.position} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="flex h-full min-h-[440px] items-end">
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/80 via-35% to-transparent to-80%" />
            <div className="relative p-6">
              <h3 className="text-[1.375rem] font-medium tracking-tight text-paper">{role.title}</h3>
              <p className="mt-2 leading-[1.5] text-paper/85">{role.text}</p>
            </div>
          </Photo>
        </Reveal>
      ))}
    </div>
  );
}

/** Emplacements de logos, à remplacer par ceux des clients qui ont donné leur accord. */
export function LogoSlots({ count = 5 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="grid h-28 place-items-center rounded-2xl bg-panel"><ToFill>Logo client</ToFill></li>
      ))}
    </ul>
  );
}
