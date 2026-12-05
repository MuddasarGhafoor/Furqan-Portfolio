import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { FadeIn } from "@/components/motion";
import { Polaroid } from "@/components/polaroid";
import { about } from "@/content/profile";

export function AboutSnapshot() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-14 border-t border-dashed border-thread pt-12 md:grid-cols-[minmax(0,19rem)_1fr] lg:gap-24">
          <Polaroid />
          <div>
            <FadeIn>
              <p className="text-sm text-muted-foreground">About me</p>
            </FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="mt-4 text-3xl leading-[1.15] font-medium tracking-[-0.03em] text-balance sm:text-4xl lg:text-[2.6rem]">
                {about.statement}
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-6 max-w-xl leading-relaxed text-pretty text-muted-foreground">{about.paragraphs[0]}</p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <Link href="/about" className="stitch-link mt-8 inline-flex items-center gap-1.5 font-medium">
                More about me
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
