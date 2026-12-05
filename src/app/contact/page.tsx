import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LocalTime } from "@/components/local-time";
import { FadeIn, PageTransition, Stagger, StaggerItem } from "@/components/motion";
import { PageHeader } from "@/components/section";
import { ContactForm } from "@/components/sections/contact-form";
import { SocialList } from "@/components/social-links";
import { StitchRail } from "@/components/stitch-rail";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Furqan Arshad about a project, a role or a collaboration.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { title: "I reply within a day", text: "With any questions, and a few time slots for a short call." },
  { title: "We talk it through", text: "Twenty minutes on goals, users, timeline and budget." },
  { title: "You get a clear plan", text: "Scope, milestones and a fixed estimate, in writing." },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader
        crumb="Contact · Furqan Arshad"
        title="Have a project in mind? Let's talk."
        intro="Tell me what you're building and where you're stuck. I'll reply with honest next steps, even if I'm not the right fit."
        tag={{ title: "Say hello", lines: [profile.responseTime, profile.location, "Freelance and full-time"] }}
      />

      <section className="pb-16 sm:pb-24">
        <Container className="grid gap-14 border-t border-dashed border-thread pt-12 lg:grid-cols-12 lg:gap-16">
          <Stagger stagger={0.06} className="lg:col-span-5">
            <StaggerItem variant="left">
              <p className="text-sm text-muted-foreground">Email</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a href={`mailto:${profile.email}`} className="stitch-link font-display text-2xl font-medium tracking-tight sm:text-3xl">
                  {profile.email}
                </a>
                <CopyEmailButton variant="ghost" size="icon-lg" iconOnly />
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Clock className="size-4" aria-hidden="true" />
                  {profile.responseTime}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden="true" />
                  {profile.location} · <LocalTime /> {profile.timeZoneLabel}
                </li>
              </ul>
            </StaggerItem>

            <StaggerItem variant="left">
              <p className="mt-14 text-sm text-muted-foreground">Elsewhere</p>
              <SocialList className="mt-3 border-dashed border-thread [&>li]:border-dashed [&>li]:border-thread" />
            </StaggerItem>

            <StaggerItem variant="left">
              <p className="mt-14 text-sm text-muted-foreground">What happens next</p>
              {/* The steps hang off a seam that sews itself down as you scroll. */}
              <ol className="relative mt-6 space-y-7">
                <StitchRail className="top-4 bottom-4 left-[15px]" />
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-brand bg-background font-display text-xs font-semibold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </StaggerItem>
          </Stagger>

          <FadeIn delay={0.08} y={24} className="lg:col-span-7">
            <ContactForm />
          </FadeIn>
        </Container>
      </section>
    </PageTransition>
  );
}
