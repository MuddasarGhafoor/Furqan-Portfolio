import { ArrowRight } from "lucide-react";
import { Link } from "@/components/link";
import { StackedCards } from "@/components/motion/stacked-cards";
import { ProjectSlide } from "@/components/projects/project-slide";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { featuredProjects, projects } from "@/content/projects";

/** Home page: the featured projects as a deck of slides that stack while scrolling. */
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
      <StackedCards>
        {featuredProjects.map((project, i) => (
          <ProjectSlide key={project.slug} project={project} index={i} />
        ))}
      </StackedCards>
    </Section>
  );
}
