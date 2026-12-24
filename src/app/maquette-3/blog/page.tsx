import type { Metadata } from "next";
import { QuoteSection } from "@/components/m3/footer";
import { PostCard } from "@/components/m3/post-card";
import { Reveal } from "@/components/reveal";
import { Title } from "@/components/m3/ui";
import { posts } from "@/lib/m3/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Conseils de terrain pour protéger vos locaux, vos événements et votre domicile.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-ink pt-[74px] lg:pt-[86px]">
        <div className="shell pt-14 pb-10 text-center lg:pt-20 lg:pb-14">
          <Title as="h1" lines={[{ text: "Le blog" }]} />
          <div className="mt-12 grid gap-5 text-left sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-[30px]">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 0.1}>
                <PostCard post={post} isLatest={index === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <QuoteSection />
    </>
  );
}
