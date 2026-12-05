import { ClothCard } from "@/components/cloth";
import { about } from "@/content/profile";

/** Quick facts (location, focus, languages...) on a stitched cloth card. */
export function FactsCard({ className, limit }: { className?: string; limit?: number }) {
  const facts = limit ? about.facts.slice(0, limit) : about.facts;
  return (
    <ClothCard className={className} material="pillow" strength={0.8}>
      <dl className="stitch relative grid gap-x-10 gap-y-6 rounded-2xl border bg-card p-7 sm:grid-cols-2 sm:p-9">
        {facts.map((fact) => (
          <div key={fact.label} className="border-b border-dashed border-thread pb-4">
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="mt-1 font-display text-lg font-medium tracking-tight">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </ClothCard>
  );
}
