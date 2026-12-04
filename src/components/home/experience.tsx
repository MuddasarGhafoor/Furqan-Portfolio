import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow, Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { education, experience } from "@/content/experience";

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      label="Experience"
      title="Where I've been building"
      intro="Product teams, AI start-ups and client work, plus a degree in progress that keeps the fundamentals sharp."
    >
      <Stagger as="ol" className="border-t">
        {experience.map((job) => (
          <StaggerItem as="li" key={`${job.company}-${job.role}`} className="grid gap-4 border-b py-9 md:grid-cols-12 md:gap-8">
            <p className="font-mono text-sm text-muted-foreground md:col-span-3 md:pt-1">{job.period}</p>
            <div className="md:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.role} <span className="font-normal text-muted-foreground">at</span> {job.company}
                </h3>
                <p className="text-sm text-muted-foreground">{job.location}</p>
              </div>
              <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">{job.summary}</p>
              <ul className="mt-4 space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-brand" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech used">
                {job.stack.map((tech) => (
                  <li key={tech}>
                    <Badge variant="secondary" className="h-6 px-2.5 font-normal">
                      {tech}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn className="mt-16">
        <Eyebrow>Education and certification</Eyebrow>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {education.map((item) => (
            <div key={item.title} className="rounded-2xl border bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
              <h3 className="mt-3 font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-1 text-sm">{item.place}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
            </div>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
