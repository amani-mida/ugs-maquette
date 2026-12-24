import { QuoteSection } from "@/components/footer";
import { Hero } from "@/components/home/hero";
import { Company, Coverage, Numbers, Officers, Response, Sectors, Services, Steps } from "@/components/home/sections";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Company />
      <Sectors />
      <Numbers />
      <Steps />
      <Officers />
      <Testimonials />
      <Response />
      <Coverage />
      <QuoteSection />
    </>
  );
}
