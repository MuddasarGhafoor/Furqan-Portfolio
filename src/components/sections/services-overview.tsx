import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, text }) => (
          <StaggerItem key={title} className="rounded-2xl border bg-card p-6 sm:p-7">
            <span className="grid size-10 place-items-center rounded-lg border bg-muted">
              <Icon className="size-[18px]" aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-semibold tracking-tight">{title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
