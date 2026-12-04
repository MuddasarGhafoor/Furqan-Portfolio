import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageTransition } from "@/components/motion";
import { PageHeader } from "@/components/section";
import { Process } from "@/components/sections/process";
import { ServicesList } from "@/components/sections/services-list";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web applications, marketing websites, design-to-code builds and performance audits by Furqan Arshad.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Services"
        title="How I can help"
        intro="Whether you need a full product or a sharper version of the one you have, I can take it from idea to launch, and stay around after."
        ribbon={["Product builds", "Design to code", "Performance audits", "Ongoing support"]}
      />
      <ServicesList index="01" />
      <Process index="02" />
      <CtaBand />
    </PageTransition>
  );
}
