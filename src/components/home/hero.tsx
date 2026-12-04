import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Briefcase, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LocalTime } from "@/components/local-time";
import { FadeIn } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { profile, stats, toolbelt } from "@/content/profile";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid gap-14 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-20">
        <div className="flex flex-col justify-center lg:col-span-7">
          <FadeIn immediate>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border bg-card py-1 pr-3 pl-2.5 text-[13px] font-medium shadow-xs">
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.locationShort}
                <span className="opacity-50">·</span>
                <LocalTime /> {profile.timeZoneLabel}
              </span>
            </div>
          </FadeIn>

          <FadeIn immediate delay={0.08}>
            <h1
              id="hero-title"
              className="mt-8 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-6xl sm:leading-[1.02] lg:text-[4.1rem]"
            >
              I design and build <span className="text-muted-foreground">fast, dependable</span> web products.
            </h1>
          </FadeIn>

          <FadeIn immediate delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {profile.intro}
            </p>
          </FadeIn>

          <FadeIn immediate delay={0.24}>
            <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link href="/#work" className={buttonVariants({ size: "xl" })}>
                View selected work
                <ArrowDown data-icon="inline-end" />
              </Link>
              <CopyEmailButton />
            </div>
            <p className="mt-8 flex items-start gap-2 text-sm text-muted-foreground">
              <Briefcase className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Currently {profile.current.role} at{" "}
                <span className="font-medium text-foreground">{profile.current.company}</span>
              </span>
            </p>
          </FadeIn>
        </div>

        <FadeIn immediate delay={0.2} y={24} className="lg:col-span-5">
          <figure className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-surface">
              {/* Faint grid, like a sheet of graph paper behind the portrait. */}
              <div
                className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
                aria-hidden="true"
              />
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
                className="object-contain object-bottom"
              />
            </div>
            <figcaption className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-xl border bg-card/90 px-4 py-3 shadow-sm backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{profile.name}</p>
                <p className="truncate text-xs text-muted-foreground">{profile.role}</p>
              </div>
              <span className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                {stats[0].value} yrs
              </span>
            </figcaption>
          </figure>
        </FadeIn>
      </Container>

      <Container className="pb-20 sm:pb-24">
        <FadeIn>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2 bg-background p-5 sm:p-7">
                <dt className="order-2 text-sm text-muted-foreground">{s.label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
        <FadeIn delay={0.05}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
              Daily toolkit
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {toolbelt.map((tool) => (
                <li key={tool} className="text-[0.9375rem] font-medium text-foreground/70">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
