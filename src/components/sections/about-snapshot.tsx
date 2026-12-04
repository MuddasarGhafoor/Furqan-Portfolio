import { ArrowRight } from "lucide-react";
import { FactsCard } from "@/components/facts-card";
import { Link } from "@/components/link";
import { FadeIn, ScrollRevealText } from "@/components/motion";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { about } from "@/content/profile";

/** Home page: a short introduction that leads to the About and Experience pages. */
export function AboutSnapshot({ index }: { index?: string }) {
  return (
    <Section index={index} label="About" title="A developer who sweats the details">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          {/* Lights up word by word as you read down. */}
          <ScrollRevealText
            text={about.statement}
            className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[2rem] sm:leading-[1.25]"
          />
          <FadeIn blur delay={0.1}>
            <p className="mt-8 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {about.paragraphs[0]}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/about" className={buttonVariants({ size: "xl" })}>
                More about me
                <ArrowRight data-icon="inline-end" />
              </Link>
              <Link href="/experience" className={buttonVariants({ variant: "outline", size: "xl" })}>
                See my experience
              </Link>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.15} x={40} y={0} className="lg:col-span-5">
          <FactsCard limit={4} />
        </FadeIn>
      </div>
    </Section>
  );
}
