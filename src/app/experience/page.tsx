import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/section";
import { Education } from "@/components/sections/education";
import { WorkHistory } from "@/components/sections/work-history";

export const metadata: Metadata = {
  title: "Experience",
  description: "Furqan Arshad's work history, education and certifications.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Where I've been building"
        intro="Product teams, AI start-ups and client work over the last three years, alongside a degree in software engineering."
      />
      <WorkHistory index="01" />
      <Education index="02" />
      <CtaBand title="Looking for someone like this on your team?" />
    </>
  );
}
