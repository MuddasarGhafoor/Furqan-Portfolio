import { Asterisk } from "lucide-react";
import { Container } from "@/components/container";
import { DrawLine, FadeIn, Marquee, Parallax, RevealText } from "@/components/motion";
import { RotatingBadge } from "@/components/rotating-badge";
import { cn } from "@/lib/utils";

/*
 * Page structure, used the same way on every page:
 *
 *   <PageHeader>   the page's title block (h1), once at the top, with a moving ribbon under it
 *   <Section>      a numbered part of the page with its own heading (h2), divided by a line
 *
 * Every piece animates in like a slide building: the divider draws across, the label slides in,
 * the heading rises word by word, then the content follows.
 *
 * Spacing scale: sections get 96–160px of vertical padding, and a section's heading sits
 * 56–80px above its content.
 */

type PageHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Words for the moving ribbon under the header. */
  ribbon?: string[];
  children?: React.ReactNode;
};

/** The title block at the top of an inner page. */
export function PageHeader({ eyebrow, title, intro, ribbon, children }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden">
      <Container className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        {/* As the visitor scrolls on, the title block sinks and fades behind the content. */}
        <Parallax range="exit" y={[0, 140]} opacity={[1, 0]} className="max-w-3xl">
          <FadeIn immediate x={-24} y={0} delay={0.05}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </FadeIn>
          <RevealText
            as="h1"
            immediate
            delay={0.15}
            className="mt-5 text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl sm:leading-[1.03] lg:text-7xl lg:leading-[1.02]"
          >
            {title}
          </RevealText>
          {intro && (
            <FadeIn immediate blur delay={0.55}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
                {intro}
              </p>
            </FadeIn>
          )}
          {children && (
            <FadeIn immediate delay={0.7} className="mt-10 sm:mt-12">
              {children}
            </FadeIn>
          )}
        </Parallax>

        <FadeIn immediate delay={0.8} y={0} className="absolute top-1/2 right-5 hidden -translate-y-1/2 sm:right-8 lg:block">
          <RotatingBadge />
        </FadeIn>
      </Container>

      {ribbon && <Ribbon words={ribbon} />}
    </header>
  );
}

/** Big words drifting sideways, alternating solid and outlined, with spinning separators. */
export function Ribbon({ words, className }: { words: string[]; className?: string }) {
  return (
    <div className={cn("relative py-6 sm:py-8", className)}>
      <DrawLine className="absolute inset-x-0 top-0" immediate delay={0.4} />
      <FadeIn immediate delay={0.6} y={0}>
        <Marquee itemClassName="gap-8 pr-8 sm:gap-12 sm:pr-12">
          {words.map((word, i) => (
            <span key={word} className="flex items-center gap-8 sm:gap-12">
              <span
                className={cn(
                  "text-4xl font-semibold tracking-[-0.04em] whitespace-nowrap sm:text-6xl",
                  i % 2 === 1 && "text-outline",
                )}
              >
                {word}
              </span>
              <Asterisk className="size-7 animate-spin-slow text-brand sm:size-9" aria-hidden="true" />
            </span>
          ))}
        </Marquee>
      </FadeIn>
    </div>
  );
}

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
} & Partial<SectionHeaderProps>;

/** A numbered part of a page: the same width, spacing and heading style everywhere. */
export function Section({ id, index, label, title, intro, action, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("relative scroll-mt-16", className)}>
      <DrawLine className="absolute inset-x-0 top-0" />
      <Container className="py-24 sm:py-32 lg:py-40">
        {title && label && <SectionHeader index={index} label={label} title={title} intro={intro} action={action} />}
        <div className={cn(title && "mt-14 sm:mt-20")}>{children}</div>
      </Container>
    </section>
  );
}

type SectionHeaderProps = {
  /** Two-digit section number, e.g. "01". */
  index?: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Optional link or button aligned to the right on wide screens. */
  action?: React.ReactNode;
};

export function SectionHeader({ index, label, title, intro, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <FadeIn x={-24} y={0}>
          <Eyebrow index={index}>{label}</Eyebrow>
        </FadeIn>
        <RevealText
          as="h2"
          delay={0.1}
          className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.1]"
        >
          {title}
        </RevealText>
        {intro && (
          <FadeIn blur delay={0.35}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {intro}
            </p>
          </FadeIn>
        )}
      </div>
      {action && (
        <FadeIn delay={0.45} className="shrink-0">
          {action}
        </FadeIn>
      )}
    </div>
  );
}

/** Small monospace label above headings: "01 / Selected work". */
export function Eyebrow({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase", className)}>
      {index && (
        <>
          <span className="text-brand">{index}</span>
          <span className="mx-2 opacity-50">/</span>
        </>
      )}
      {children}
    </p>
  );
}
