import { Section } from "@/components/section";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/content/services";

export function ServicesList() {
  return (
    <Section title="What I offer" intro="Four ways to work together. Each one can be a one-off project or ongoing support.">
      <ul className="grid gap-5 md:grid-cols-2">
        {services.map((service, i) => (
          <li key={service.title}>
            <ServiceCard service={service} index={i} detailed />
          </li>
        ))}
      </ul>
    </Section>
  );
}
