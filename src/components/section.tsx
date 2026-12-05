import { HangingTag } from "@/components/cloth";
import { Container } from "@/components/container";
import { FadeIn, RevealLines } from "@/components/motion";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  /** Small line above the title, e.g. "About · Furqan Arshad". */
  crumb: string;
  title: string;
  intro?: React.ReactNode;
  /** The fabric tag that hangs beside the title on large screens. */
  tag?: { title: string; lines: string[] };
  children?: React.ReactNode;
};

/** The top of every inner page: a big title that slides up, a short intro, and a swinging tag. */
export function PageHeader({ crumb, title, intro, tag, children }: PageHeaderProps) {
  return (
    <header className="pt-32 pb-14 sm:pt-40 sm:pb-20">
      <Container className="grid items-end gap-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <FadeIn immediate y={8} duration={0.4}>
            <p className="text-sm text-muted-foreground">{crumb}</p>
          </FadeIn>
          <RevealLines
            lines={[{ text: title }]}
            delay={0.05}
            className="mt-5 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance"
          />
          {intro && (
            <FadeIn immediate delay={0.15} duration={0.45}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{intro}</p>
            </FadeIn>
          )}
          {children}
        </div>
        {tag && <HangingTag title={tag.title} lines={tag.lines} className="mr-6 hidden lg:block" />}
      </Container>
    </header>
  );
}

type SectionProps = {
  id?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** A page section on the shared container, opened by a stitched seam and its title. */
export function Section({ id, title, intro, action, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <Container>
        {title && <SectionTitle title={title} intro={intro} action={action} />}
        {children}
      </Container>
    </section>
  );
}

export function SectionTitle({ title, intro, action }: { title: React.ReactNode; intro?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-12 grid gap-6 border-t border-dashed border-thread pt-8 sm:mb-16 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end md:gap-12">
      <FadeIn>
        <h2 className="text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">{title}</h2>
      </FadeIn>
      {(intro || action) && (
        <FadeIn delay={0.06}>
          {intro && <p className="leading-relaxed text-pretty text-muted-foreground">{intro}</p>}
          {action && <div className={cn(intro && "mt-5")}>{action}</div>}
        </FadeIn>
      )}
    </div>
  );
}
