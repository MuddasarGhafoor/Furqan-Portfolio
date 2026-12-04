import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { FadeIn } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";

/** Closing call to action used at the bottom of the projects and case study pages. */
export function CtaBand() {
  return (
    <section className="border-t">
      <Container className="py-20 sm:py-24">
        <FadeIn className="flex flex-col gap-8 rounded-3xl border bg-card p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              Have something similar in mind?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              I&apos;m taking on a small number of new projects. Tell me about yours and I&apos;ll reply within a day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className={buttonVariants({ size: "xl" })}>
              Start a conversation
              <ArrowRight data-icon="inline-end" />
            </Link>
            <CopyEmailButton />
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
