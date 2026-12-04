import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { ServiceTile } from "@/components/sections/services-overview";
import { principles } from "@/content/services";

/** About page: how Furqan works. */
export function Principles({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="How I work"
      title="Three things every project gets"
      intro="Whatever the size of the job, these don't change."
    >
      <Stagger stagger={0.16} className="grid gap-5 md:grid-cols-3">
        {principles.map(({ icon, title, text }, i) => (
          <StaggerItem key={title} variant="flip">
            <ServiceTile icon={icon} title={title} text={text} number={i + 1} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
