import { Section } from "@/components/section";
import { TestimonialDeck } from "@/components/sections/testimonial-deck";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  return (
    <Section
      title="What clients say"
      intro="A few words from people I've built with. Throw a card aside to read the next one."
    >
      <div className="max-w-3xl md:ml-auto">
        <TestimonialDeck items={testimonials} />
      </div>
    </Section>
  );
}
