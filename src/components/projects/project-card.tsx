import { ArrowUpRight } from "lucide-react";
import { ClothCard } from "@/components/cloth";
import { Link } from "@/components/link";
import { ProjectPreview } from "@/components/projects/project-preview";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/** A project as a cloth card: it bends under the pointer and lands softly when it scrolls in. */
export function ProjectCard({ project, className, delay = 0 }: { project: Project; className?: string; delay?: number }) {
  return (
    <ClothCard className={cn("h-full", className)} strips={10} depth={24} tilt={6} delay={delay}>
      <article className="stitch relative flex h-full flex-col rounded-[1.6rem] border bg-card p-3 transition-colors duration-200 group-hover:border-foreground/25">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[1.1rem] border">
          <ProjectPreview project={project} />
        </div>
        <div className="flex flex-1 items-start gap-5 px-3 pt-5 pb-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted-foreground">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em]">
              <Link
                href={`/work/${project.slug}`}
                className="outline-none after:absolute after:inset-0 after:rounded-[1.6rem] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
              >
                {project.name}
              </Link>
            </h3>
            <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight className="size-4.5" aria-hidden="true" />
          </span>
        </div>
      </article>
    </ClothCard>
  );
}
