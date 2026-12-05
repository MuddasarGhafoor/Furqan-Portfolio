import { RotateCw } from "lucide-react";
import { FlipCard } from "@/components/flip-card";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { processSteps } from "@/content/services";

/** The four steps of a project, as cards that turn over to show the details. */
export function Process() {
  return (
    <Section title="From first call to launch" intro="A simple, predictable rhythm, so you always know what happens next. Turn a card over for the details.">
      <Stagger as="ol" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s) => (
          <StaggerItem as="li" variant="flip" key={s.step}>
            <FlipCard
              label={`Step ${s.step}: ${s.title}`}
              className="h-full"
              front={
                <div className="stitch relative flex h-full min-h-72 flex-col rounded-2xl border bg-card p-7">
                  <span className="font-display text-6xl leading-none font-semibold tracking-tighter text-brand">{s.step}</span>
                  <p className="mt-auto font-display text-3xl font-semibold tracking-tight">{s.title}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <RotateCw className="size-3.5" aria-hidden="true" />
                    Turn over
                  </p>
                </div>
              }
              back={
                <div className="stitch relative flex h-full min-h-72 flex-col rounded-2xl bg-primary p-7 text-primary-foreground">
                  <p className="text-sm opacity-70">
                    Step {s.step} · {s.title}
                  </p>
                  <p className="mt-auto text-lg leading-relaxed text-pretty">{s.text}</p>
                </div>
              }
            />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
