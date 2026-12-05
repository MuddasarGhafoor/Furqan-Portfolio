import { ArrowLeft } from "lucide-react";
import { HangingTag } from "@/components/cloth";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { FadeIn, RevealLines } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="grid min-h-[78dvh] items-center gap-12 pt-28 pb-16 lg:grid-cols-[1fr_auto]">
      <div>
        <FadeIn immediate y={8} duration={0.35}>
          <p className="text-sm text-brand">404 · Page not found</p>
        </FadeIn>
        <RevealLines
          lines={[{ text: "This page wandered off." }]}
          delay={0.05}
          className="mt-4 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance"
        />
        <FadeIn immediate delay={0.15} duration={0.45}>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            The link may be old or mistyped. Everything else is right where you left it.
          </p>
        </FadeIn>
        <FadeIn immediate delay={0.22} className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants({ size: "xl" })}>
            <ArrowLeft data-icon="inline-start" />
            Back home
          </Link>
          <Link href="/work" className={buttonVariants({ variant: "outline", size: "xl" })}>
            See my work
          </Link>
        </FadeIn>
      </div>
      <HangingTag title="Lost tag" lines={["Size: 404", "Return to: home"]} className="mx-auto lg:mr-10" />
    </Container>
  );
}
