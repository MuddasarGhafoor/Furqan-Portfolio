import { Hammer, PenTool, PhoneCall, Rocket } from "lucide-react";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import { Section } from "@/components/section";
import { processSteps } from "@/content/services";

const icons = [PhoneCall, PenTool, Hammer, Rocket];

/** Services page: the four steps of a project, as slides that move sideways while scrolling. */
export function Process({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Process"
      title="From first call to launch"
      intro="A simple, predictable rhythm, so you always know what's happening and what comes next. Keep scrolling to step through it."
      className="overflow-x-clip"
    >
      <HorizontalScroll>
        {processSteps.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <article
              key={s.step}
              className="relative flex h-[min(62svh,28rem)] w-[min(82vw,30rem)] shrink-0 flex-col overflow-hidden rounded-3xl border bg-card p-7 sm:p-10"
            >
              <span className="relative z-10 grid size-12 place-items-center self-start rounded-xl border bg-muted">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-auto font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
                Step <span className="text-brand">{s.step}</span> of {String(processSteps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{s.title}</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">{s.text}</p>
              {/* The step number, set huge and outlined, in the corner of each slide. */}
              <span
                className="text-outline pointer-events-none absolute -top-6 -right-3 text-[9rem] leading-none font-semibold tracking-[-0.06em] opacity-60 select-none sm:text-[11rem]"
                aria-hidden="true"
              >
                {s.step}
              </span>
            </article>
          );
        })}
      </HorizontalScroll>
    </Section>
  );
}
