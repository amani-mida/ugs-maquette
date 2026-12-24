import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Title } from "@/components/m3/ui";

const documents: Record<string, string> = {
  confidentialite: "Confidentialité",
  conditions: "Conditions d'utilisation",
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(documents).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: documents[(await params).slug] };
}

export default async function LegalPage({ params }: Props) {
  const title = documents[(await params).slug];
  if (!title) {
    notFound();
  }

  return (
    <article className="min-h-[70vh] bg-ink pt-[74px] lg:pt-[86px]">
      <div className="shell py-14 lg:py-20">
        <Title as="h1" lines={[{ text: title }]} />
        <p className="mt-8 max-w-[700px] text-lg leading-[1.6]">Texte à compléter avec vos informations légales avant la mise en ligne.</p>
      </div>
    </article>
  );
}
