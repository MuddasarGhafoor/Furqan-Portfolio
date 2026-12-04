import { Check } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { services } from "@/content/services";

/** Services page: each service with what's included. */
export function ServicesList({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="What I offer"
      title="Four ways to work together"
      intro="Pick one, or combine them. Every engagement starts with a short call to agree on scope."
    >
      <Stagger className="grid gap-5 md:grid-cols-2">
        {services.map(({ icon: Icon, title, text, deliverables }) => (
          <StaggerItem key={title} className="flex flex-col rounded-2xl border bg-card p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-muted">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{text}</p>
            <div className="mt-8 border-t pt-6">
              <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">What&apos;s included</p>
              <ul className="mt-4 grid gap-3 text-sm">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5">
                    <Check className="size-4 text-brand" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
