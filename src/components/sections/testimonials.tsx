import { FadeIn } from "@/components/motion";
import { Section } from "@/components/section";
import { TestimonialSlider } from "@/components/sections/testimonial-slider";
import { testimonials } from "@/content/testimonials";

export function Testimonials({ index }: { index?: string }) {
  return (
    <Section index={index} label="Kind words" title="What people say about working with me">
      <FadeIn y={60}>
        <TestimonialSlider items={testimonials} />
      </FadeIn>
    </Section>
  );
}
