import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Container } from "@/components/container";
import { LocalTime } from "@/components/local-time";
import { Logo } from "@/components/logo";
import { SocialIcons } from "@/components/social-links";
import { navigation, profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.role} in {profile.location}, building fast, dependable web products with React and Next.js.
            </p>
            <SocialIcons className="mt-6" />
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Sitemap</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="transition-colors hover:text-muted-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/projects" className="transition-colors hover:text-muted-foreground">
                  All projects
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-muted-foreground">
                  {profile.email}
                </a>
              </li>
              <li className="text-muted-foreground">{profile.location}</li>
              <li className="text-muted-foreground">
                <LocalTime /> {profile.timeZoneLabel}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <a href="#main" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            Back to top
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
