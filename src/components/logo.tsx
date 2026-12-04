import { Link } from "@/components/link";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/** The mark: a geometric "F" with a vermilion dot where the middle arm would be. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7 shrink-0", className)} aria-hidden="true">
      <rect x="6" y="4" width="7" height="24" rx="2.25" fill="currentColor" />
      <rect x="6" y="4" width="20" height="7" rx="2.25" fill="currentColor" />
      <circle cx="20.5" cy="18.5" r="3.75" fill="var(--brand)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5 rounded-md outline-offset-4", className)}
      aria-label={`${profile.name}, home`}
    >
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6" />
      <span className="text-[0.9375rem] font-semibold tracking-tight">{profile.name}</span>
    </Link>
  );
}
