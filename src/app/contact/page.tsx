import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LocalTime } from "@/components/local-time";
import { DrawLine, FadeIn, PageTransition, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow, PageHeader } from "@/components/section";
import { ContactForm } from "@/components/sections/contact-form";
import { SocialList } from "@/components/social-links";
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
        eyebrow="Contact"
        title="Have a project in mind? Let's talk."
        intro="Tell me what you're building and where you're stuck. I'll reply with honest next steps, even if I'm not the right fit."
        ribbon={["Say hello", "Start a project", "Ask a question", "Let's talk"]}
      />

      <section className="relative">
        <DrawLine className="absolute inset-x-0 top-0" />
        <Container className="grid gap-16 py-24 sm:py-32 lg:grid-cols-12 lg:gap-20">
          <Stagger stagger={0.12} className="lg:col-span-5">
            <StaggerItem variant="left">
              <Eyebrow>Email</Eyebrow>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-2xl font-medium tracking-tight underline decoration-border decoration-1 underline-offset-[6px] transition-colors hover:decoration-foreground"
                >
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
              <Eyebrow className="mt-16">Elsewhere</Eyebrow>
              <SocialList className="mt-4" />
            </StaggerItem>

            <StaggerItem variant="left">
              <Eyebrow className="mt-16">What happens next</Eyebrow>
              {/* The steps hang off a line that draws itself down. */}
              <div className="relative mt-6">
                <DrawLine axis="y" duration={1.6} delay={0.3} className="absolute top-4 bottom-4 left-4" />
                <Stagger as="ol" stagger={0.2} delay={0.4} className="relative space-y-7">
                  {nextSteps.map((step, i) => (
                    <StaggerItem as="li" variant="left" key={step.title} className="flex gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border bg-background font-mono text-xs text-muted-foreground">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-medium">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </StaggerItem>
          </Stagger>

          <FadeIn delay={0.2} y={60} className="lg:col-span-7">
            <ContactForm />
          </FadeIn>
        </Container>
      </section>
    </PageTransition>
  );
}
