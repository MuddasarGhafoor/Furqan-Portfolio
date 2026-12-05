import { FactsCard } from "@/components/facts-card";
import { Stagger, StaggerItem } from "@/components/motion";
import { Polaroid } from "@/components/polaroid";
import { Section } from "@/components/section";
import { about } from "@/content/profile";

export function Story() {
  return (
    <Section title="The longer story">
      <div className="grid gap-14 md:grid-cols-[minmax(0,19rem)_1fr] lg:gap-24">
        <div className="md:sticky md:top-28 md:self-start">
          <Polaroid priority />
        </div>
        <div>
          <Stagger className="max-w-2xl space-y-6 text-lg leading-relaxed text-pretty text-muted-foreground">
            {about.paragraphs.map((paragraph) => (
              <StaggerItem key={paragraph.slice(0, 24)}>
                <p>{paragraph}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <FactsCard className="mt-12" />
        </div>
      </div>
    </Section>
  );
}
