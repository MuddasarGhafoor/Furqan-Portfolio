import { ArrowUpRight } from "lucide-react";
import { BackToTop } from "@/components/back-to-top";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { LocalTime } from "@/components/local-time";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { SocialIcons } from "@/components/social-links";
import { navigation, profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12">
      <Container>
        <Stagger className="grid gap-12 border-t border-dashed border-thread pt-14 pb-4 md:grid-cols-12">
          <StaggerItem className="md:col-span-6">
            <p className="font-display text-3xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              Building something? I&apos;d like to hear about it.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="stitch-link mt-6 inline-flex items-center gap-2 text-lg font-medium"
            >
              {profile.email}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <SocialIcons className="mt-7" />
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <nav aria-label="Footer">
              <p className="text-sm text-muted-foreground">Pages</p>
              <ul className="mt-4 space-y-2.5">
                {[{ label: "Home", href: "/" }, ...navigation].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="stitch-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <p className="text-sm text-muted-foreground">Where and when</p>
            <ul className="mt-4 space-y-2.5">
              <li>{profile.location}</li>
              <li>
                <LocalTime /> <span className="text-muted-foreground">{profile.timeZoneLabel}</span>
              </li>
              <li className="text-muted-foreground">{profile.responseTime}</li>
            </ul>
          </StaggerItem>
        </Stagger>

        {/* The name, set huge; its letters ripple like a flag on hover. */}
        <FadeIn y={30}>
          <p
            aria-hidden="true"
            className="wave-letters mt-14 font-display text-[clamp(3rem,14.4vw,12.25rem)] leading-[0.82] font-extrabold tracking-[-0.06em] whitespace-nowrap select-none"
          >
            {Array.from(profile.name).map((char, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>
                {char === " " ? "\u00a0" : char}
              </span>
            ))}
          </p>
        </FadeIn>

        {/* The padding on the right keeps "Back to top" clear of the project notice button. */}
        <div className="flex flex-col gap-4 border-t border-dashed border-thread py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pr-10 xl:pr-0">
          <p>
            © {year} {profile.name}. Designed and built by hand.
          </p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
