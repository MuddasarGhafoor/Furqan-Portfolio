import { CtaBand } from "@/components/cta-band";
import { PageTransition } from "@/components/motion";
import { AboutSnapshot } from "@/components/sections/about-snapshot";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import { ServicesOverview } from "@/components/sections/services-overview";
import { Testimonials } from "@/components/sections/testimonials";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <FeaturedWork />
      <AboutSnapshot />
      <ServicesOverview />
      <Testimonials />
      <CtaBand />
    </PageTransition>
  );
}
