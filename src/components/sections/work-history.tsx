import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/content/experience";

/** Experience page: roles, newest first. */
export function WorkHistory({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Work history"
      title="Teams I've built with"
      intro="What I did at each place, and what changed because of it."
    >
      <Stagger as="ol" className="border-t">
        {experience.map((job) => (
          <StaggerItem
            as="li"
            key={`${job.company}-${job.role}`}
            className="grid gap-5 border-b py-12 sm:py-14 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-3">
              <p className="font-mono text-sm text-muted-foreground">{job.period}</p>
              <p className="mt-2 text-sm text-muted-foreground">{job.location}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-xl font-semibold tracking-tight">
                {job.role} <span className="font-normal text-muted-foreground">at</span> {job.company}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-pretty text-muted-foreground">{job.summary}</p>
              <ul className="mt-6 space-y-3">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <span className="mt-[0.75em] h-px w-3 shrink-0 bg-brand" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Tech used">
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
    </Section>
  );
}
