import { BackToTop } from "@/components/back-to-top";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { LocalTime } from "@/components/local-time";
import { Logo } from "@/components/logo";
import { DrawLine, RevealText, Stagger, StaggerItem } from "@/components/motion";
import { SocialIcons } from "@/components/social-links";
import { navigation, profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      <DrawLine className="absolute inset-x-0 top-0" />
      <Container className="pt-16 pb-8 sm:pt-20">
        <Stagger className="grid gap-10 md:grid-cols-12">
          <StaggerItem className="md:col-span-6">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.role} in {profile.location}, building fast, dependable web products with React and Next.js.
            </p>
            <SocialIcons className="mt-6" />
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <nav aria-label="Footer">
              <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Sitemap</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[{ label: "Home", href: "/" }, ...navigation].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-sweep">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="link-sweep">
                  {profile.email}
                </a>
              </li>
              <li className="text-muted-foreground">{profile.location}</li>
              <li className="text-muted-foreground">
                <LocalTime /> {profile.timeZoneLabel}
              </li>
            </ul>
          </StaggerItem>
        </Stagger>

        {/* The name, set huge, rising letter by letter as the page ends. */}
        <RevealText
          as="p"
          by="char"
          stagger={0.035}
          className="mt-20 text-[clamp(3rem,12.4vw,9.75rem)] leading-[0.9] font-semibold tracking-[-0.06em] whitespace-nowrap text-foreground select-none sm:mt-24"
        >
          {profile.name}
        </RevealText>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
