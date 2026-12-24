import { Button, Title } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-content-center justify-items-center gap-8 px-5 text-center">
      <Title as="h1" size="hero" lines={[{ text: "404" }, { text: "Accès refusé", style: "outline" }]} />
      <p className="text-lg">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Button href="/">Retour à l&apos;accueil</Button>
    </section>
  );
}
