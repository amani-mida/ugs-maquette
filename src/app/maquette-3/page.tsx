import { QuoteSection } from "@/components/m3/footer";
import { Hero } from "@/components/m3/home/hero";
import { Company, Coverage, Numbers, Officers, Response, Sectors, Services, Steps } from "@/components/m3/home/sections";
import { Testimonials } from "@/components/m3/home/testimonials";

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
