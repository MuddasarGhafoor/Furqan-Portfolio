import { Check } from "lucide-react";
import { AnimatedIcon, type IconMotion } from "@/components/animated-icon";
import { ClothCard } from "@/components/cloth";
import type { Service } from "@/content/services";

type CardContent = Pick<Service, "icon" | "title" | "text"> & { deliverables?: string[] };

const motions: IconMotion[] = ["flip", "swing", "tilt", "spin", "lift", "pop"];

/** A service (or a principle) as a cloth card with an icon that draws itself in and moves on hover. */
export function ServiceCard({ service, index, detailed = false }: { service: CardContent; index: number; detailed?: boolean }) {
  return (
    <ClothCard className="h-full" material="paper" delay={(index % 4) * 0.06}>
      <article className="stitch relative flex h-full flex-col rounded-2xl border bg-card p-7 transition-colors duration-200 group-hover:border-foreground/25 sm:p-8">
        <div className="flex items-start justify-between">
          <AnimatedIcon icon={service.icon} motion={motions[index % motions.length]} delay={index * 0.08} className="size-10 text-brand" />
          <span className="font-display text-sm text-muted-foreground tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className={detailed ? "mt-10 text-2xl font-semibold tracking-tight" : "mt-14 text-xl font-semibold tracking-tight"}>
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground sm:text-[0.9375rem]">{service.text}</p>
        {detailed && service.deliverables && (
          <ul className="mt-6 space-y-2.5 border-t border-dashed border-thread pt-5 text-sm">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-2.5">
                <Check className="size-4 text-brand" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        )}
      </article>
    </ClothCard>
  );
}
