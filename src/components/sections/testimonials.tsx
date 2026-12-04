import { Quote } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { testimonials } from "@/content/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials({ index }: { index?: string }) {
  return (
    <Section index={index} label="Kind words" title="What people say about working with me">
      <Stagger className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((t) => (
          <StaggerItem as="figure" key={t.name} className="flex flex-col rounded-2xl border bg-card p-7 sm:p-8">
            <Quote className="size-5 text-brand" aria-hidden="true" />
            <blockquote className="mt-6 flex-1 leading-relaxed text-pretty">{t.quote}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3 border-t pt-6">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold"
                aria-hidden="true"
              >
                {initials(t.name)}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{t.name}</span>
                <span className="block truncate text-sm text-muted-foreground">{t.role}</span>
              </span>
            </figcaption>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
