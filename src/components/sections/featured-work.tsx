import { ArrowRight } from "lucide-react";
import { Link } from "@/components/link";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/section";
import { projects } from "@/content/projects";

export function FeaturedWork() {
  const featured = projects.filter((p) => p.featured);
  return (
    <Section
      title="Selected work"
      intro="A few recent projects, each with the problem, what I built and what changed. Push a card around with your cursor."
      action={
        <Link href="/work" className="stitch-link inline-flex items-center gap-1.5 font-medium">
          All projects
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="grid items-start gap-x-10 gap-y-12 md:grid-cols-2">
        {featured.map((project, i) => (
          // The right column sits lower, so the grid reads like pinned-up prints, not a spreadsheet.
          <li key={project.slug} className={i % 2 === 1 ? "md:mt-24" : undefined}>
            <ProjectCard project={project} delay={(i % 2) * 0.08} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
