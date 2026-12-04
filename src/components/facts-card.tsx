import { about } from "@/content/profile";
import { cn } from "@/lib/utils";

/** "At a glance" card: location, experience, focus and so on. */
export function FactsCard({ className, limit }: { className?: string; limit?: number }) {
  const facts = limit ? about.facts.slice(0, limit) : about.facts;
  return (
    <div className={cn("rounded-2xl border bg-card", className)}>
      <p className="border-b px-6 py-4 text-sm font-semibold">At a glance</p>
      <dl className="divide-y px-6">
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4 text-sm">
            <dt className="shrink-0 text-muted-foreground">{fact.label}</dt>
            <dd className="text-right font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
