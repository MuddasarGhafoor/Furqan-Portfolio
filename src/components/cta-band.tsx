import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { FadeIn } from "@/components/motion";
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
    <section className="border-t">
      <Container className="py-24 sm:py-32">
        <FadeIn className="flex flex-col gap-10 rounded-3xl border bg-card p-8 sm:p-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className={buttonVariants({ size: "xl" })}>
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
