import { FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion";
import { TimelineDot, TimelineRail } from "@/components/motion/timeline";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/content/experience";

/*
 * Experience page: roles as a timeline, newest first.
 * The rail sits at left-2 on phones and in the middle of the 4rem gap after the 13rem date
 * column on wider screens (13rem + 2rem = 15rem).
 */
const rail = "left-2 md:left-[15rem]";

export function WorkHistory({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Work history"
      title="Teams I've built with"
      intro="What I did at each place, and what changed because of it."
    >
      <TimelineRail railClassName={rail}>
        <ol>
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              className="relative grid gap-4 pb-16 pl-10 last:pb-0 sm:pb-20 md:grid-cols-[13rem_1fr] md:gap-16 md:pl-0"
            >
              <TimelineDot className={rail} />

              <FadeIn x={-30} y={0} className="md:sticky md:top-28 md:self-start">
                <p className="font-mono text-sm text-foreground">{job.period}</p>
                <p className="mt-2 text-sm text-muted-foreground">{job.location}</p>
              </FadeIn>

              <div>
                <RevealText as="h3" className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {[job.role, <span key="at" className="font-normal text-muted-foreground">at</span>, job.company]}
                </RevealText>
                <FadeIn blur delay={0.2}>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-pretty text-muted-foreground">{job.summary}</p>
                </FadeIn>
                <Stagger as="ul" stagger={0.12} delay={0.3} className="mt-6 space-y-3">
                  {job.highlights.map((h) => (
                    <StaggerItem as="li" variant="left" key={h} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.75em] h-px w-3 shrink-0 bg-brand" aria-hidden="true" />
                      {h}
                    </StaggerItem>
                  ))}
                </Stagger>
                <Stagger as="ul" stagger={0.06} delay={0.5} className="mt-7 flex flex-wrap gap-1.5" aria-label="Tech used">
                  {job.stack.map((tech) => (
                    <StaggerItem as="li" variant="scale" key={tech}>
                      <Badge variant="secondary" className="h-6 px-2.5 font-normal">
                        {tech}
                      </Badge>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </li>
          ))}
        </ol>
      </TimelineRail>
    </Section>
  );
}
