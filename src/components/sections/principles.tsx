import { Section } from "@/components/section";
import { ServiceCard } from "@/components/sections/service-card";
import { principles } from "@/content/services";

export function Principles() {
  return (
    <Section title="How I work" intro="Three habits that shape every project, whatever its size.">
      <ul className="grid gap-5 md:grid-cols-3">
        {principles.map((principle, i) => (
          <li key={principle.title}>
            <ServiceCard service={principle} index={i + 3} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
