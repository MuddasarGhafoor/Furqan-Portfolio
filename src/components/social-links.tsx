import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/brand-icons";
import { socials, type SocialLink } from "@/content/profile";
import { cn } from "@/lib/utils";

const icons: Record<SocialLink["icon"], (props: React.SVGProps<SVGSVGElement>) => React.ReactNode> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
};

/** Round icon buttons for each social profile. */
export function SocialIcons({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
              className="grid size-9 place-items-center rounded-full border bg-card text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** A list of social profiles with their handles, for the contact section. */
export function SocialList({ className }: { className?: string }) {
  return (
    <ul className={cn("divide-y border-y", className)}>
      {socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 py-3.5 text-sm transition-colors"
            >
              <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              <span className="font-medium">{s.label}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                {s.handle}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
