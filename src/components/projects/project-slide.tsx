import { ArrowUpRight } from "lucide-react";
import { Link } from "@/components/link";
import { CountUp } from "@/components/motion";
import { ProjectPreview } from "@/components/projects/project-preview";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/content/projects";

/** A project as one wide "slide": the playing preview on the left, the story in brief on the right. */
export function ProjectSlide({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid overflow-hidden rounded-3xl border bg-card outline-offset-4 shadow-sm md:h-[min(560px,calc(100vh-10rem))] md:grid-cols-[1.3fr_1fr]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b md:aspect-auto md:h-full md:border-r md:border-b-0">
        <ProjectPreview
          project={project}
          parallax
          align="left"
          windowClassName="origin-top-left transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-10">
        <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
          <span className="text-brand">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-2 opacity-50">/</span>
          {project.category}
          <span className="mx-2 opacity-50">·</span>
          {project.year}
        </p>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{project.name}</h3>
        <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t pt-6">
          {project.metrics.slice(0, 2).map((m) => (
            <div key={m.label} className="flex flex-col gap-1">
              <dt className="order-2 text-sm leading-snug text-muted-foreground">{m.label}</dt>
              <dd className="order-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                <CountUp value={m.value} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-end justify-between gap-6 pt-8">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.slice(0, 3).map((tech) => (
              <li key={tech}>
                <Badge variant="outline" className="h-6 px-2.5 font-normal text-muted-foreground">
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>
          <span
            className="grid size-12 shrink-0 place-items-center rounded-full border bg-background transition-all duration-500 group-hover:scale-110 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background"
            aria-hidden="true"
          >
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </Link>
  );
}
