import { Award, GraduationCap, School } from "lucide-react";
import { AnimatedIcon, type IconMotion } from "@/components/animated-icon";
import { ClothCard } from "@/components/cloth";
import { Section } from "@/components/section";
import { education } from "@/content/experience";

const icons = [GraduationCap, School, Award];
const motions: IconMotion[] = ["lift", "tilt", "swing"];

export function Education() {
  return (
    <Section title="Education and certificates">
      <ul className="grid gap-5 md:grid-cols-3">
        {education.map((item, i) => (
          <li key={item.title}>
            <ClothCard className="h-full" material="paper" delay={i * 0.06}>
              <article className="stitch relative flex h-full flex-col rounded-2xl border bg-card p-7 transition-colors duration-200 group-hover:border-foreground/25">
                <div className="flex items-start justify-between">
                  <AnimatedIcon icon={icons[i % icons.length]} motion={motions[i % motions.length]} delay={i * 0.08} className="size-9 text-brand" />
                  <span className="text-sm text-muted-foreground tabular-nums">{item.period}</span>
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm">{item.place}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
              </article>
            </ClothCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
