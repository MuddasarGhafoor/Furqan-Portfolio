import Image from "next/image";
import { ClothCard } from "@/components/cloth";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/** The portrait as a print hanging from a binder clip: it swings and ripples like paper on a line. */
export function Polaroid({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[19rem] pt-7", className)}>
      <svg viewBox="0 0 56 44" className="absolute top-0 left-1/2 z-10 h-11 w-14 -translate-x-1/2 text-foreground" aria-hidden="true">
        <path d="M15 24 28 5l13 19" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="8" y="20" width="40" height="22" rx="3" fill="currentColor" />
      </svg>
      <ClothCard axis="y" pinned strips={10} tilt={10} depth={18} sway={1.2} lift={8}>
        <figure className="rounded-md border bg-card p-3 pb-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted">
            <Image
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              fill
              priority={priority}
              sizes="(min-width: 768px) 19rem, 80vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 flex justify-between text-xs text-muted-foreground">
            <span>{profile.name}</span>
            <span>{profile.locationShort}</span>
          </figcaption>
        </figure>
      </ClothCard>
    </div>
  );
}
