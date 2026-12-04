import { ArrowDown } from "lucide-react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/** A slowly turning ring of text with an arrow in the middle: "keep scrolling". Decorative. */
export function RotatingBadge({ className, text }: { className?: string; text?: string }) {
  const label = text ?? `${profile.availability} · ${profile.location} · `;
  return (
    <div className={cn("relative grid size-36 place-items-center", className)} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id="badge-ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-muted-foreground font-mono text-[7.4px] tracking-[0.18em] uppercase">
          <textPath href="#badge-ring" textLength="236">
            {label}
          </textPath>
        </text>
      </svg>
      <span className="grid size-14 place-items-center rounded-full border bg-card">
        <ArrowDown className="size-5 animate-float" />
      </span>
    </div>
  );
}
