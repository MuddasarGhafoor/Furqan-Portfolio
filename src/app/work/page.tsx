import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageTransition } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { PageHeader, Section } from "@/components/section";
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
        crumb="Work · Furqan Arshad"
        title="Work, from first sketch to launch"
        intro="Every project here is a short case study: the problem, what I built, and what changed afterwards. Filter by type, or open any card to read more."
        tag={{ title: "Work", lines: [`${projects.length} case studies`, `${projectCategories.length} kinds of product`, "2024 to now"] }}
      />
      <Section>
        <div className="border-t border-dashed border-thread pt-10">
          <ProjectFilter
            categories={projectCategories}
            items={projects.map((project) => ({
              key: project.slug,
              category: project.category,
              node: <ProjectCard project={project} />,
            }))}
          />
        </div>
      </Section>
      <CtaBand title="Have something similar in mind?" />
    </PageTransition>
  );
}
