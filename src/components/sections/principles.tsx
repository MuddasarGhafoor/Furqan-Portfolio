import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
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
      <Stagger className="grid gap-5 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, text }, i) => (
          <StaggerItem key={title} className="flex flex-col rounded-2xl border bg-card p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-lg border bg-muted">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-7 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
