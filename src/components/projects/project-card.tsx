import { ArrowUpRight } from "lucide-react";
import { Link } from "@/components/link";
import { ClipReveal, FadeIn } from "@/components/motion";
import { ProjectPreview } from "@/components/projects/project-preview";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

/** A project card: the preview wipes in and plays, then the meta, title and stack follow. */
export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link href={`/work/${project.slug}`} className={cn("group block rounded-2xl outline-offset-4", className)}>
      <ClipReveal className="aspect-[16/10] rounded-2xl border">
        <ProjectPreview
          project={project}
          parallax
          windowClassName="transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-[1.02]"
        />
      </ClipReveal>
      <FadeIn delay={0.25} y={20}>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
              {project.category}
              <span className="mx-2 opacity-50">·</span>
              {project.year}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.name}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>
          </div>
          <span
            className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border bg-card transition-all duration-500 group-hover:scale-110 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background"
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech}>
              <Badge variant="outline" className="h-6 px-2.5 font-normal text-muted-foreground">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Link>
  );
}
