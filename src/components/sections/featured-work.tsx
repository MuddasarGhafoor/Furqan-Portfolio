import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { featuredProjects, projects } from "@/content/projects";

/** Home page: the featured projects, with a link to the Work page. */
export function FeaturedWork({ index }: { index?: string }) {
  return (
    <Section
      index={index}
      label="Selected work"
      title="Products I've helped ship"
      intro="A few recent projects, each one live, used every day and improved after launch. Every card opens the full case study."
      action={
        <Link href="/work" className={buttonVariants({ variant: "outline", size: "lg" })}>
          View all {projects.length} projects
          <ArrowRight data-icon="inline-end" />
        </Link>
      }
    >
      <Stagger className="grid gap-x-10 gap-y-16 md:grid-cols-2 sm:gap-y-20">
        {featuredProjects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
