import { ArrowRight } from "lucide-react";
import { Link } from "@/components/link";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/content/services";

/** Home page: the four services in brief, with a link to the Services page. */
export function ServicesOverview({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Services"
      title="How I can help"
      intro="From a brand-new product to a faster version of the one you have."
      action={
        <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Explore services
          <ArrowRight data-icon="inline-end" />
        </Link>
      }
    >
      <Stagger stagger={0.14} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, text }, i) => (
          <StaggerItem key={title} variant="flip">
            <ServiceTile icon={Icon} title={title} text={text} number={i + 1} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/** A service card that lifts on hover while its icon tile flips to the brand color. */
export function ServiceTile({
  icon: Icon,
  title,
  text,
  number,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
  number: number;
}) {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-foreground/20 hover:shadow-sm sm:p-7">
      <div className="flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-lg border bg-muted transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-brand group-hover:bg-brand group-hover:text-white">
          <Icon className="size-[18px]" aria-hidden="true" />
        </span>
        <span className="font-mono text-xs text-muted-foreground">{String(number).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-6 font-semibold tracking-tight">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
      {/* A brand line that sweeps along the bottom edge on hover. */}
      <span
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </div>
  );
}
