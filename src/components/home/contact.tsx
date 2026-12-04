import { Clock } from "lucide-react";
import { ContactForm } from "@/components/home/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { FadeIn } from "@/components/motion";
import { Eyebrow } from "@/components/section";
import { SocialList } from "@/components/social-links";
import { Container } from "@/components/container";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t">
      <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-5">
          <Eyebrow index="07">Contact</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl sm:leading-[1.05]">
            Have a project in mind? Let&apos;s talk.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
            Tell me what you&apos;re building and where you&apos;re stuck. I&apos;ll reply with honest next steps, even if
            I&apos;m not the right fit.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="text-xl font-medium tracking-tight underline decoration-border decoration-1 underline-offset-[6px] transition-colors hover:decoration-foreground sm:text-2xl"
            >
              {profile.email}
            </a>
            <CopyEmailButton variant="ghost" size="icon-lg" iconOnly />
          </div>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" />
            {profile.responseTime}
          </p>

          <SocialList className="mt-10 max-w-md" />
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </FadeIn>
      </Container>
    </section>
  );
}
