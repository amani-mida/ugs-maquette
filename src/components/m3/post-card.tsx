import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/m3/content";

export function PostCard({ post, isLatest = false }: { post: Post; isLatest?: boolean }) {
  return (
    <Link href={`/maquette-3/blog/${post.slug}`} className="group block h-full overflow-hidden rounded-[20px] border border-line bg-panel">
      <span className="relative block h-[280px] overflow-hidden lg:h-[350px]">
        <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover brightness-75 saturate-[.7] transition-transform duration-700 group-hover:scale-105" />
        {isLatest && <span className="absolute top-6 left-6 rounded-full bg-mark px-5 py-2 text-onmark">À la une</span>}
      </span>
      <span className="block p-[30px]">
        <span className="flex justify-between gap-4"><span>{post.category}</span><span>{post.date}</span></span>
        <span className="display mt-5 block text-[24px] leading-[1.15] text-heading transition-colors group-hover:text-accent">{post.title}</span>
      </span>
    </Link>
  );
}
