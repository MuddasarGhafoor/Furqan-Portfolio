import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { FadeIn, RevealText } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70dvh] flex-col items-start justify-center py-24">
      <RevealText as="p" immediate by="char" stagger={0.08} className="font-mono text-sm text-brand">
        404
      </RevealText>
      <RevealText
        as="h1"
        immediate
        delay={0.15}
        className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl"
      >
        This page wandered off.
      </RevealText>
      <FadeIn immediate blur delay={0.45}>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          The link may be old or mistyped. Everything else is right where you left it.
        </p>
      </FadeIn>
      <FadeIn immediate delay={0.6} className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className={buttonVariants({ size: "xl" })}>
          <ArrowLeft data-icon="inline-start" />
          Back home
        </Link>
        <Link href="/work" className={buttonVariants({ variant: "outline", size: "xl" })}>
          See my work
        </Link>
      </FadeIn>
    </Container>
  );
}
