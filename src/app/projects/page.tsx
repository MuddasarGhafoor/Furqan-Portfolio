import type { Metadata } from "next";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { FadeIn } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { Eyebrow } from "@/components/section";
import { projectCategories, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies from web apps, e-commerce, AI and dashboard projects by Furqan Arshad.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Container className="pt-14 pb-24 sm:pt-20">
        <FadeIn immediate className="max-w-3xl">
          <Eyebrow>Projects</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
            Work, from first sketch to launch
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">
            Every project here is a short case study: the problem, what I built, and what changed afterwards.
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.1} className="mt-12">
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
      <CtaBand />
    </>
  );
}
