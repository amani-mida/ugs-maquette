import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/m3/content";

export function ServiceCard({ service, sizes }: { service: Service; sizes: string }) {
  return (
    <Link
      href={`/maquette-3/services/${service.slug}`}
      className="on-dark group relative flex h-[440px] items-end overflow-hidden rounded-[20px] border border-line bg-ink p-6 text-center lg:h-[465px]"
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes={sizes}
        style={{ objectPosition: service.position }}
        className="object-cover brightness-75 saturate-[.8] transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-linear-to-t from-black via-black/60 via-35% to-transparent" />
      <span className="relative w-full">
        <span className="display block text-[24px] lg:text-[17px] xl:text-[24px] leading-[1.15] text-heading">{service.title}</span>
        <span className="mx-auto mt-3 block max-w-[270px] leading-[1.25] text-paper">{service.summary}</span>
        <span className="grid grid-rows-[1fr] text-accent transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
          <span className="overflow-hidden">
            <span className="block pt-4 underline underline-offset-4">Voir le service</span>
          </span>
        </span>
      </span>
    </Link>
  );
}
