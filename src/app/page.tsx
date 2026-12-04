import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Skills } from "@/components/home/skills";
import { Testimonials } from "@/components/home/testimonials";
import { Work } from "@/components/home/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}
