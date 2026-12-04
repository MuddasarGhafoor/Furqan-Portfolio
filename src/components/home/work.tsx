import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { featuredProjects, projects } from "@/content/projects";

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="Products I've helped ship"
      intro="A few recent projects, each one live, used every day and improved after launch. Every card opens the full case study."
      action={
        <Link href="/projects" className={buttonVariants({ variant: "outline", size: "lg" })}>
          All {projects.length} projects
          <ArrowRight data-icon="inline-end" />
        </Link>
      }
    >
      <Stagger className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
