import type { Metadata } from "next";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { DrawLine, FadeIn, PageTransition } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { PageHeader } from "@/components/section";
import { projectCategories, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from web apps, e-commerce, AI and dashboard projects by Furqan Arshad.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Work"
        title="Work, from first sketch to launch"
        intro="Every project here is a short case study: the problem, what I built, and what changed afterwards. Filter by type, or open any card to read more."
        ribbon={["Dashboards", "Storefronts", "Real-time apps", "AI assistants", "Booking systems"]}
      />
      <section className="relative">
        <DrawLine className="absolute inset-x-0 top-0" />
        <Container className="py-20 sm:py-28">
          <FadeIn>
            <ProjectFilter
              categories={projectCategories}
              items={projects.map((project) => ({
                key: project.slug,
                category: project.category,
                node: <ProjectCard project={project} />,
              }))}
            />
          </FadeIn>
        </Container>
      </section>
      <CtaBand title="Have something similar in mind?" />
    </PageTransition>
  );
}
