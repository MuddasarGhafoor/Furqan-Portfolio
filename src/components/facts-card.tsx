import { Stagger, StaggerItem } from "@/components/motion";
import { about } from "@/content/profile";
import { cn } from "@/lib/utils";

/** "At a glance" card: location, experience, focus and so on. Rows slide in one by one. */
export function FactsCard({ className, limit }: { className?: string; limit?: number }) {
  const facts = limit ? about.facts.slice(0, limit) : about.facts;
  return (
    <div className={cn("rounded-2xl border bg-card", className)}>
      <p className="flex items-center justify-between border-b px-6 py-4 text-sm font-semibold">
        At a glance
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
          <span className="relative size-2 rounded-full bg-brand" />
        </span>
      </p>
      <Stagger as="dl" stagger={0.08} delay={0.2} className="divide-y px-6">
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4 text-sm">
            <StaggerItem as="dt" variant="left" className="shrink-0 text-muted-foreground">
              {fact.label}
            </StaggerItem>
            <StaggerItem as="dd" variant="right" className="text-right font-medium">
              {fact.value}
            </StaggerItem>
          </div>
        ))}
      </Stagger>
    </div>
  );
}
