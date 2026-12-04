import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { fundamentals, skillGroups } from "@/content/skills";

/** About page: the tools Furqan works with, grouped. */
export function Toolkit({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Toolkit"
      title="The stack I reach for"
      intro="Tools chosen for the job, not the hype. These are the ones I use every week and can go deep on."
    >
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map(({ icon: Icon, title, text, items }) => (
          <StaggerItem key={title} className="flex flex-col rounded-2xl border bg-card">
            <div className="flex items-center gap-3 border-b px-6 py-5">
              <Icon className="size-[18px] text-muted-foreground" aria-hidden="true" />
              <h3 className="font-semibold tracking-tight">{title}</h3>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              <ul className="mt-6 space-y-3 text-[0.9375rem]">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="size-1.5 rounded-full bg-foreground/25" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn className="mt-8 flex flex-col gap-3 rounded-2xl border border-dashed px-6 py-5 sm:flex-row sm:items-center sm:gap-8">
        <p className="shrink-0 text-sm font-semibold">Computer science fundamentals</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {fundamentals.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
}
