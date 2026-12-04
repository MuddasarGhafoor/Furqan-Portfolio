import Image from "next/image";
import { ArrowRight, Briefcase, Gauge, MapPin, Rocket } from "lucide-react";
import { Container } from "@/components/container";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Link } from "@/components/link";
import { LocalTime } from "@/components/local-time";
import {
  ClipReveal,
  CountUp,
  FadeIn,
  Magnetic,
  Marquee,
  Parallax,
  RevealText,
  RotatingWords,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { profile, stats, toolbelt } from "@/content/profile";
import { cn } from "@/lib/utils";

/** The middle line of the headline cycles through these. Keep each one short enough for one line. */
const qualities = ["fast, dependable", "clean, scalable", "AI-powered", "accessible"];

const headlineSize =
  "text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.045em] sm:text-6xl sm:leading-[1.02] lg:text-[4.4rem]";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid gap-16 pt-14 pb-20 sm:pt-20 lg:grid-cols-12 lg:gap-14 lg:pt-24 lg:pb-28">
        {/* Text column: builds in line by line, then sinks and fades as the page scrolls on. */}
        <Parallax range="exit" y={[0, 160]} opacity={[1, 0.15]} className="flex flex-col justify-center lg:col-span-7">
          <FadeIn immediate y={-14}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border bg-card py-1 pr-3 pl-2.5 text-[13px] font-medium shadow-xs">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success" />
                  <span className="relative size-2 rounded-full bg-success" />
                </span>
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

          <h1 id="hero-title" className={cn("mt-8", headlineSize)}>
            <span className="sr-only">{profile.headline}</span>
            <span aria-hidden="true">
              <RevealText as="span" immediate delay={0.15} className="block">
                I design and build
              </RevealText>
              <RotatingWords words={qualities} delay={0.4} className="text-muted-foreground" />
              <RevealText as="span" immediate delay={0.55} className="block">
                web products.
              </RevealText>
            </span>
          </h1>

          <FadeIn immediate blur delay={0.8}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{profile.intro}</p>
          </FadeIn>

          <FadeIn immediate delay={0.95}>
            <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Magnetic>
                <Link href="/work" className={cn(buttonVariants({ size: "xl" }), "w-full sm:w-auto")}>
                  View my work
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Magnetic>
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
        </Parallax>

        {/* Portrait: wipes up into view, drifts the other way on scroll, with floating notes. */}
        <Parallax range="exit" y={[0, -70]} className="lg:col-span-5">
          <figure className="relative mx-auto max-w-sm lg:max-w-none">
            <ClipReveal immediate delay={0.3} className="rounded-2xl border bg-surface">
              <div className="relative aspect-[4/5]">
                {/* Graph paper that slowly slides behind the portrait. */}
                <div
                  className="absolute inset-0 animate-grid-drift opacity-60 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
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
            </ClipReveal>

            <FadeIn immediate delay={1.2} y={24} className="absolute right-4 bottom-4 left-4">
              <figcaption className="flex items-center justify-between gap-3 rounded-xl border bg-card/90 px-4 py-3 shadow-sm backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{profile.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{profile.role}</p>
                </div>
                <span className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  {stats[0].value} yrs
                </span>
              </figcaption>
            </FadeIn>

            <FadeIn immediate delay={1.4} x={-20} y={0} className="absolute top-8 left-3 sm:-left-8">
              <FloatingNote icon={Rocket} value={stats[1].value} label="projects shipped" />
            </FadeIn>
            <FadeIn immediate delay={1.55} x={20} y={0} className="absolute top-[38%] right-3 sm:-right-8">
              <FloatingNote icon={Gauge} value={stats[3].value} label="Lighthouse score" className="[animation-delay:-3s]" />
            </FadeIn>
          </figure>
        </Parallax>
      </Container>

      <Container className="pb-24 sm:pb-32">
        <Stagger as="dl" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 bg-background p-5 sm:p-7">
              <StaggerItem as="dt" className="order-2 text-sm text-muted-foreground">
                {s.label}
              </StaggerItem>
              <StaggerItem as="dd" className="order-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                <CountUp value={s.value} />
              </StaggerItem>
            </div>
          ))}
        </Stagger>

        <FadeIn delay={0.1}>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Daily toolkit</p>
            <Marquee
              speed={-4}
              className="min-w-0 flex-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
            >
              {toolbelt.map((tool) => (
                <span key={tool} className="flex items-center gap-12 text-[0.9375rem] font-medium text-foreground/70">
                  {tool}
                  <span className="size-1 rounded-full bg-brand" aria-hidden="true" />
                </span>
              ))}
            </Marquee>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

function FloatingNote({
  icon: Icon,
  value,
  label,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex animate-float items-center gap-2.5 rounded-xl border bg-card/90 py-2 pr-3.5 pl-2 shadow-sm backdrop-blur-md",
        className,
      )}
      aria-hidden="true"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-brand/12 text-brand">
        <Icon className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold">{value}</span>
        <span className="block text-[11px] text-muted-foreground">{label}</span>
      </span>
    </div>
  );
}
