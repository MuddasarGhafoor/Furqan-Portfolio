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
      <FeaturedWork index="01" />
      <AboutSnapshot index="02" />
      <ServicesOverview index="03" />
      <Testimonials index="04" />
      <CtaBand />
    </PageTransition>
  );
}
