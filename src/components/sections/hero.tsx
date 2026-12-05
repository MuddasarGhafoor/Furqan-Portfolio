import { ArrowRight } from "lucide-react";
import { ClothBanner, type BannerPrint } from "@/components/cloth";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Link } from "@/components/link";
import { LocalTime } from "@/components/local-time";
import { FadeIn, Magnetic, RevealLines } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { profile, stats } from "@/content/profile";
import { cn } from "@/lib/utils";

const [first, ...rest] = profile.name.split(" ");

/** What's printed on the hero's cloth banner. */
const print: BannerPrint = {
  top: [profile.role, profile.locationShort],
  big: [first, rest.join(" ")],
  bottom: ["Websites and web apps", "React · Next.js · Node.js"],
  label: "Hand-built for the web. Fast, accessible, made to last.",
};

export function Hero() {
  return (
    <section className="relative overflow-x-clip pt-24 pb-14 sm:pt-28 lg:pb-20">
      <Container className="grid items-center gap-y-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-x-6">
        <div className="lg:pt-6">
          <FadeIn immediate y={8} duration={0.4}>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span>{profile.locationShort}</span>
              <span className="h-px w-5 bg-thread" aria-hidden="true" />
              <span>
                <LocalTime /> {profile.timeZoneLabel}
              </span>
              <span className="h-px w-5 bg-thread" aria-hidden="true" />
              <span className="text-foreground">{profile.availability}</span>
            </p>
          </FadeIn>

          <RevealLines
            delay={0.05}
            className="mt-6 text-[clamp(2.6rem,4.7vw,4.3rem)] leading-[0.95] font-semibold tracking-[-0.05em]"
            lines={[
              { text: "I design and build" },
              { text: "fast, dependable", className: "text-brand" },
              { text: "web products." },
            ]}
          />

          <FadeIn immediate delay={0.2} duration={0.45}>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">{profile.intro}</p>
          </FadeIn>

          <FadeIn immediate delay={0.28} duration={0.45}>
            <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Magnetic>
                <Link href="/work" className={cn(buttonVariants({ size: "xl" }), "w-full sm:w-auto")}>
                  See my work
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Magnetic>
              <CopyEmailButton className="w-full sm:w-auto" />
            </div>
          </FadeIn>

          <FadeIn immediate delay={0.36} duration={0.45}>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-dashed border-thread pt-6">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-3xl font-semibold tracking-tight">{s.value}</dd>
                  <dt className="mt-1 text-xs leading-snug text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        {/* The banner drops onto its line from above, then hangs there as cloth. */}
        <FadeIn immediate delay={0.08} y={-36} duration={0.55} className="lg:-mr-10 xl:-mr-24">
          <ClothBanner print={print} />
          <p className="-mt-2 hidden text-center text-xs text-muted-foreground md:block">
            Run your cursor through the cloth, or scroll fast.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
