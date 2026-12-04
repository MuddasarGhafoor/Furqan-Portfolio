import { Asterisk } from "lucide-react";
import { FadeIn, Marquee, Stagger, StaggerItem } from "@/components/motion";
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
      <Stagger stagger={0.14} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map(({ icon: Icon, title, text, items }) => (
          <StaggerItem
            key={title}
            variant="flip"
            className="group flex flex-col rounded-2xl border bg-card transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-foreground/20 hover:shadow-sm"
          >
            <div className="flex items-center gap-3 border-b px-6 py-5">
              <Icon
                className="size-[18px] text-muted-foreground transition-all duration-500 group-hover:rotate-12 group-hover:text-brand"
                aria-hidden="true"
              />
              <h3 className="font-semibold tracking-tight">{title}</h3>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              {/* The list ticks in item by item after its card lands. */}
              <Stagger as="ul" stagger={0.07} delay={0.4} className="mt-6 space-y-3 text-[0.9375rem]">
                {items.map((item) => (
                  <StaggerItem as="li" variant="left" key={item} className="flex items-center gap-2.5">
                    <span className="size-1.5 rounded-full bg-foreground/25 transition-colors group-hover:bg-brand" aria-hidden="true" />
                    {item}
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn className="mt-8 overflow-hidden rounded-2xl border border-dashed py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 px-6 text-sm font-semibold">Computer science fundamentals</p>
          <Marquee speed={-3} className="min-w-0 flex-1" itemClassName="gap-8 pr-8">
            {fundamentals.map((f) => (
              <span key={f} className="flex items-center gap-8 text-sm whitespace-nowrap text-muted-foreground">
                {f}
                <Asterisk className="size-3.5 text-brand" aria-hidden="true" />
              </span>
            ))}
          </Marquee>
        </div>
      </FadeIn>
    </Section>
  );
}
