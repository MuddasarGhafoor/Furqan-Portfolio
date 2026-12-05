import { ArrowRight } from "lucide-react";
import { ClothCard } from "@/components/cloth";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/** The closing call to action: a big slab of dark cloth that bends under the pointer. */
export function CtaBand({
  title = "Tell me what you're building.",
  text = "I'm taking on a small number of new projects. Send a few lines about yours and I'll reply within a day.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <ClothCard strips={12} depth={18} tilt={3} sway={0.7}>
          <div className="stitch relative rounded-[2rem] bg-primary px-7 py-14 text-primary-foreground sm:px-14 sm:py-20">
            <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h2 className="max-w-2xl text-4xl leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-6xl">{title}</h2>
                <p className="mt-5 max-w-lg leading-relaxed text-pretty opacity-70">{text}</p>
              </div>
              <div className="flex flex-col items-start gap-4">
                <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "secondary" }))}>
                  Start a project
                  <ArrowRight data-icon="inline-end" />
                </Link>
                <a href={`mailto:${profile.email}`} className="stitch-link text-sm opacity-80 hover:opacity-100">
                  {profile.email}
                </a>
              </div>
            </div>
          </div>
        </ClothCard>
      </Container>
    </section>
  );
}
