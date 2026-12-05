import { ClothCard } from "@/components/cloth/cloth-card";
import { cn } from "@/lib/utils";

/**
 * A fabric tag hanging from a loop of thread, like the label on a new shirt. It swings when the
 * page scrolls or the pointer brushes it. Used at the top of each page; purely decorative.
 */
export function HangingTag({ title, lines, className }: { title: string; lines: string[]; className?: string }) {
  return (
    <div className={cn("relative w-52 pt-11", className)} aria-hidden="true">
      <svg viewBox="0 0 40 48" className="absolute top-0 left-1/2 h-12 w-10 -translate-x-1/2 text-thread" fill="none">
        <path d="M20 0C20 18 9 30 20 46C31 30 20 18 20 0Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <ClothCard axis="y" pinned strips={9} tilt={12} depth={16} lift={8} sway={1.4} delay={0.15}>
        <div className="stitch relative rounded-xl border bg-card px-5 pt-9 pb-6">
          <span className="absolute top-3.5 left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-thread bg-background" />
          <p className="font-display text-2xl leading-tight font-semibold tracking-tight">{title}</p>
          <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted-foreground">
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </ClothCard>
    </div>
  );
}
