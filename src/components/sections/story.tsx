import Image from "next/image";
import { FactsCard } from "@/components/facts-card";
import { ClipReveal, FadeIn, Parallax, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { about, profile } from "@/content/profile";

/** About page: portrait, background and quick facts. */
export function Story({ index }: { index?: string }) {
  return (
    <Section index={index} label="My story" title="From small-shop websites to complete products">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-none">
            <ClipReveal direction="right" className="rounded-2xl border bg-surface">
              <div className="relative aspect-[4/5] overflow-hidden">
                <div
                  className="absolute inset-0 animate-grid-drift opacity-50 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:32px_32px]"
                  aria-hidden="true"
                />
                {/* The portrait drifts inside its frame while the page scrolls. */}
                <Parallax className="absolute inset-0" y={[30, -30]} scale={[1.08, 1.08]}>
                  <Image
                    src={profile.portrait}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
                    className="object-contain object-bottom"
                  />
                </Parallax>
              </div>
            </ClipReveal>
            <FadeIn delay={0.6} y={12}>
              <figcaption className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-px w-6 bg-brand" aria-hidden="true" />
                {profile.name}, {profile.location}
              </figcaption>
            </FadeIn>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <Stagger stagger={0.18} className="space-y-6 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {about.paragraphs.map((p) => (
              <StaggerItem key={p.slice(0, 24)}>
                <p>{p}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn delay={0.2} y={50}>
            <FactsCard className="mt-14" />
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
