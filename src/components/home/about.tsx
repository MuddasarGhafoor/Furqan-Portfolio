import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { about } from "@/content/profile";
import { principles } from "@/content/services";

export function About() {
  return (
    <Section id="about" index="02" label="About" title="A developer who sweats the details">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-7">
          <p className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[1.75rem]">
            {about.statement}
          </p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-5">
          <div className="rounded-2xl border bg-card">
            <p className="border-b px-6 py-4 text-sm font-semibold">At a glance</p>
            <dl className="divide-y px-6">
              {about.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
                  <dt className="shrink-0 text-muted-foreground">{fact.label}</dt>
                  <dd className="text-right font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>
      </div>

      <Stagger className="mt-16 grid gap-4 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, text }) => (
          <StaggerItem key={title} className="rounded-2xl border bg-card p-6">
            <span className="grid size-10 place-items-center rounded-lg border bg-muted">
              <Icon className="size-[18px]" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
