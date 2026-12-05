import { ArrowRight } from "lucide-react";
import { Link } from "@/components/link";
import { Section } from "@/components/section";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/content/services";

export function ServicesOverview() {
  return (
    <Section
      title="What I can do for you"
      intro="From a single landing page to a full product. Every build is fast, accessible and easy for your team to own."
      action={
        <Link href="/services" className="stitch-link inline-flex items-center gap-1.5 font-medium">
          Services and process
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <li key={service.title}>
            <ServiceCard service={service} index={i} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
