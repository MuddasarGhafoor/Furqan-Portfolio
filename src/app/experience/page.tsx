import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageTransition } from "@/components/motion";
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
    <PageTransition>
      <PageHeader
        crumb="Experience · Furqan Arshad"
        title="Where I've been building"
        intro="Product teams, AI start-ups and client work over the last three years, alongside a degree in software engineering."
        tag={{ title: "Experience", lines: ["3 companies", "2024 to now", "Remote and on-site"] }}
      />
      <WorkHistory />
      <Education />
      <CtaBand title="Looking for someone like this on your team?" />
    </PageTransition>
  );
}
