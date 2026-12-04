import { Container } from "@/components/container";
import { FadeIn } from "@/components/motion";
import { cn } from "@/lib/utils";

/*
 * Page structure, used the same way on every page:
 *
 *   <PageHeader>   the page's title block (h1), once at the top
 *   <Section>      a numbered part of the page with its own heading (h2), divided by a line
 *
 * Spacing scale: sections get 96–160px of vertical padding, and a section's heading sits
 * 56–80px above its content.
 */

type PageHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
};

/** The title block at the top of an inner page. */
export function PageHeader({ eyebrow, title, intro, children }: PageHeaderProps) {
  return (
    <header>
      <Container className="pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        <FadeIn immediate className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl sm:leading-[1.03]">
            {title}
          </h1>
          {intro && (
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
              {intro}
            </p>
          )}
        </FadeIn>
        {children && (
          <FadeIn immediate delay={0.1} className="mt-10 sm:mt-12">
            {children}
          </FadeIn>
        )}
      </Container>
    </header>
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
    <section id={id} className={cn("scroll-mt-16 border-t", className)}>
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
    <FadeIn className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <Eyebrow index={index}>{label}</Eyebrow>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.1]">
          {title}
        </h2>
        {intro && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </FadeIn>
  );
}

/** Small monospace label above headings: "01 / Selected work". */
export function Eyebrow({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase", className)}>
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
