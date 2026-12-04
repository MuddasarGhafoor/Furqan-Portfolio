import { Check } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow, Section } from "@/components/section";
import { processSteps, services } from "@/content/services";

export function Services() {
  return (
    <Section
      id="services"
      index="05"
      label="Services"
      title="How I can help"
      intro="Whether you need a full product or a sharper version of the one you have, I can take it from idea to launch."
    >
      <Stagger className="grid gap-4 md:grid-cols-2">
        {services.map(({ icon: Icon, title, text, deliverables }) => (
          <StaggerItem key={title} className="flex flex-col rounded-2xl border bg-card p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-muted">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{text}</p>
            <ul className="mt-6 grid gap-2.5 border-t pt-5 text-sm">
              {deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2.5">
                  <Check className="size-4 text-brand" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn className="mt-20">
        <Eyebrow>How we&apos;ll work together</Eyebrow>
      </FadeIn>
      <Stagger as="ol" className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s) => (
          <StaggerItem as="li" key={s.step} className="border-t pt-6">
            <p className="font-mono text-sm text-brand">{s.step}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
