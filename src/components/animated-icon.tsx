import type { LucideIcon } from "lucide-react";
import { IconInView } from "@/components/icon-in-view";

export type IconMotion = "lift" | "swing" | "spin" | "flip" | "pop" | "tilt";

/**
 * A lucide icon that draws its strokes in when it first appears, then does its own small move
 * (lift, swing, spin, a 3D flip...) whenever the card around it (`.group`) is hovered or focused.
 * The motion is CSS in globals.css. Works in server and client components alike.
 */
export function AnimatedIcon({
  icon: Icon,
  motion = "pop",
  draw = true,
  delay = 0,
  className,
}: {
  icon: LucideIcon;
  motion?: IconMotion;
  draw?: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <IconInView motion={motion} draw={draw} delay={delay} className={className}>
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-full" />
    </IconInView>
  );
}
