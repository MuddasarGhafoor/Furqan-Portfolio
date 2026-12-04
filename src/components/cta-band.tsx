import { ArrowRight, Asterisk } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Link } from "@/components/link";
import { DrawLine, FadeIn, Magnetic, Marquee, Parallax, RevealText } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";

type CtaBandProps = {
  title?: string;
  text?: string;
};

/** Closing call to action at the bottom of every page except Contact. */
export function CtaBand({
  title = "Have a project in mind?",
  text = "I'm taking on a small number of new projects. Tell me about yours and I'll reply within a day.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden">
      <DrawLine className="absolute inset-x-0 top-0" />

      {/* A huge line of type gliding past, faster while scrolling. */}
      <div className="pt-20 sm:pt-28" aria-hidden="true">
        <Marquee speed={-3} itemClassName="gap-10 pr-10 sm:gap-14 sm:pr-14" pauseOnHover={false}>
          {["Let's build something", "people love to use"].map((phrase, i) => (
            <span key={phrase} className="flex items-center gap-10 sm:gap-14">
              <span
                className={
                  i === 1
                    ? "text-outline text-6xl font-semibold tracking-[-0.05em] whitespace-nowrap sm:text-8xl lg:text-9xl"
                    : "text-6xl font-semibold tracking-[-0.05em] whitespace-nowrap sm:text-8xl lg:text-9xl"
                }
              >
                {phrase}
              </span>
              <Asterisk className="size-12 animate-spin-slow text-brand sm:size-20" />
            </span>
          ))}
        </Marquee>
      </div>

      <Container className="pt-14 pb-24 sm:pt-20 sm:pb-32">
        {/* The card grows to full size as it rises into view. */}
        <Parallax range="enter" scale={[0.88, 1]} y={[60, 0]}>
          <div className="flex flex-col gap-10 rounded-3xl border bg-card p-8 sm:p-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <RevealText as="h2" className="text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
                {title}
              </RevealText>
              <FadeIn blur delay={0.3}>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>
              </FadeIn>
            </div>
            <FadeIn delay={0.45} className="flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/contact" className={buttonVariants({ size: "xl" })}>
                  Start a conversation
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Magnetic>
              <CopyEmailButton />
            </FadeIn>
          </div>
        </Parallax>
      </Container>
    </section>
  );
}
