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
      <Stagger stagger={0.15} className="grid gap-5 md:grid-cols-2">
        {services.map(({ icon: Icon, title, text, deliverables }, i) => (
          <StaggerItem key={title} variant={i % 2 === 0 ? "left" : "right"}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-7 transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-foreground/20 hover:shadow-sm sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border bg-muted transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{text}</p>
              <div className="mt-8 border-t pt-6">
                <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">What&apos;s included</p>
                {/* Each item ticks in after the card lands, like a checklist being filled. */}
                <Stagger as="ul" stagger={0.09} delay={0.35} className="mt-4 grid gap-3 text-sm">
                  {deliverables.map((d) => (
                    <StaggerItem as="li" variant="left" key={d} className="flex items-center gap-2.5">
                      <span className="grid size-5 place-items-center rounded-full bg-brand/12 text-brand">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {d}
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
              <span
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
