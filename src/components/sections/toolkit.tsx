import { AnimatedIcon, type IconMotion } from "@/components/animated-icon";
import { ClothCard } from "@/components/cloth";
import { FadeIn } from "@/components/motion";
import { Section } from "@/components/section";
import { fundamentals, skillGroups } from "@/content/skills";

const motions: IconMotion[] = ["tilt", "lift", "flip", "spin"];

export function Toolkit() {
  return (
    <Section title="Toolkit" intro="What I reach for day to day. The right tool depends on the project, so this list keeps changing.">
      <ul className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <li key={group.title}>
            <ClothCard className="h-full" material="paper" delay={(i % 2) * 0.06}>
              <article className="stitch relative flex h-full flex-col rounded-2xl border bg-card p-7 transition-colors duration-200 group-hover:border-foreground/25 sm:p-8">
                <div className="flex items-center gap-4">
                  <AnimatedIcon icon={group.icon} motion={motions[i % motions.length]} delay={i * 0.08} className="size-9 text-brand" />
                  <h3 className="text-2xl font-semibold tracking-tight">{group.title}</h3>
                </div>
                <p className="mt-4 text-muted-foreground">{group.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-dashed border-thread px-3 py-1 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </ClothCard>
          </li>
        ))}
      </ul>
      <FadeIn className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
        <span>Fundamentals:</span>
        {fundamentals.map((item) => (
          <span key={item} className="text-foreground">
            {item}
          </span>
        ))}
      </FadeIn>
    </Section>
  );
}
