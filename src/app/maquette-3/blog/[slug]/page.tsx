import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { QuoteSection } from "@/components/m3/footer";
import { PostCard } from "@/components/m3/post-card";
import { Reveal } from "@/components/reveal";
import { Title } from "@/components/m3/ui";
import { posts } from "@/lib/m3/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return { title: post?.title, description: post?.lead };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="bg-ink pt-[74px] lg:pt-[86px]">
        <div className="shell section-y pt-14! lg:pt-20!">
          <header className="text-center">
            <p className="flex items-center justify-center gap-5">
              <span className="rounded-full bg-mark px-4 py-1.5 text-onmark">{post.category}</span>
              {post.date}
            </p>
            <Title as="h1" lines={[{ text: post.title }]} className="mx-auto mt-6 max-w-[1100px]" />
          </header>
          <Reveal className="relative mt-12 h-[340px] overflow-hidden rounded-[20px] lg:h-[620px]">
            <Image src={post.image} alt="" fill preload sizes="100vw" className="object-cover brightness-75 saturate-[.8]" />
          </Reveal>
          <div className="mx-auto mt-14 max-w-[760px]">
            <p className="text-2xl leading-[1.35] text-paper">{post.lead}</p>
            {post.sections.map((section) => (
              <section key={section.title} className="mt-12">
                <h2 className="display text-[22px] text-heading">{section.title}</h2>
                <p className="mt-4 text-lg leading-[1.6]">{section.text}</p>
              </section>
            ))}
          </div>
          <h2 className="display mt-16 mb-8 text-[24px] text-heading lg:text-[34px]">À lire ensuite</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
            {posts.filter((item) => item.slug !== slug).slice(0, 3).map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </div>
      </article>
      <QuoteSection />
    </>
  );
}
