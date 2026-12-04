import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { processSteps } from "@/content/services";

/** Services page: the four steps of a project. */
export function Process({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Process"
      title="From first call to launch"
      intro="A simple, predictable rhythm, so you always know what's happening and what comes next."
    >
      <Stagger as="ol" className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s) => (
          <StaggerItem as="li" key={s.step} className="border-t pt-8">
            <p className="font-mono text-sm text-brand">{s.step}</p>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
