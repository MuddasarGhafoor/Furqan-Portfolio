import { GraduationCap } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { education } from "@/content/experience";

/** Experience page: degrees and certificates. */
export function Education({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Education"
      title="Learning, formally and on the job"
      intro="A degree in progress keeps the fundamentals sharp while client work keeps them practical."
    >
      <Stagger className="grid gap-5 md:grid-cols-3">
        {education.map((item) => (
          <StaggerItem key={item.title} className="flex flex-col rounded-2xl border bg-card p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-lg border bg-muted">
                <GraduationCap className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
            </div>
            <h3 className="mt-7 text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-1.5 text-sm">{item.place}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
