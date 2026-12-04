import Image from "next/image";
import { FactsCard } from "@/components/facts-card";
import { FadeIn } from "@/components/motion";
import { Section } from "@/components/section";
import { about, profile } from "@/content/profile";

/** About page: portrait, background and quick facts. */
export function Story({ index }: { index?: string }) {
  return (
    <Section index={index} label="My story" title="From small-shop websites to complete products">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <FadeIn className="lg:col-span-5">
          <figure className="mx-auto max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-surface">
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
                className="object-contain object-bottom"
              />
            </div>
            <figcaption className="mt-4 text-sm text-muted-foreground">
              {profile.name}, {profile.location}
            </figcaption>
          </figure>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-7">
          <div className="space-y-6 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <FactsCard className="mt-14" />
        </FadeIn>
      </div>
    </Section>
  );
}
