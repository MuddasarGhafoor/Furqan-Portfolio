import { ClothCard } from "@/components/cloth";
import { FadeIn } from "@/components/motion";
import { Section } from "@/components/section";
import { StitchRail } from "@/components/stitch-rail";
import { experience } from "@/content/experience";

export function WorkHistory() {
  return (
    <Section title="Work history" intro="Most recent first. Each role shaped how I plan, build and hand over work.">
      <ol className="relative space-y-12">
        <StitchRail className="top-2 bottom-2 left-[7px] md:left-[calc(12rem+1.5rem)]" />
        {experience.map((role) => (
          <li key={`${role.company}-${role.role}`} className="relative grid gap-5 pl-10 md:grid-cols-[12rem_1fr] md:gap-12 md:pl-0">
            <span
              aria-hidden="true"
              className="absolute top-2 left-0 size-4 rounded-full border-2 border-brand bg-background md:left-[calc(12rem+1.5rem-7px)]"
            />
            <FadeIn x={-12} y={0} className="md:sticky md:top-28 md:self-start md:pr-6 md:text-right">
              <p className="font-display font-semibold tabular-nums">{role.period}</p>
              <p className="mt-1 text-sm text-muted-foreground">{role.location}</p>
            </FadeIn>
            <ClothCard strips={10} depth={18}>
              <article className="stitch relative rounded-2xl border bg-card p-7 transition-colors duration-200 group-hover:border-foreground/25 sm:p-9">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {role.role} <span className="text-muted-foreground">at</span> <span className="text-brand">{role.company}</span>
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{role.summary}</p>
                <ul className="mt-6 space-y-2.5">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-brand" />
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-dashed border-thread pt-5">
                  {role.stack.map((s) => (
                    <li key={s} className="rounded-full border border-dashed border-thread px-3 py-1 text-xs">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </ClothCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}
