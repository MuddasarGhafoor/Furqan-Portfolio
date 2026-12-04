import { Container } from "@/components/container";
import { FadeIn } from "@/components/motion";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
} & Partial<SectionHeaderProps>;

/** A home page section: the same width, spacing and heading style everywhere. */
export function Section({ id, index, label, title, intro, action, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-16 border-t", className)}>
      <Container className="py-20 sm:py-28">
        {title && label && <SectionHeader index={index} label={label} title={title} intro={intro} action={action} />}
        <div className={cn(title && "mt-12 sm:mt-16")}>{children}</div>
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
    <FadeIn className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <Eyebrow index={index}>{label}</Eyebrow>
        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.1]">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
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
