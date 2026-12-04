import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { FadeIn } from "@/components/motion";
import { ProjectPreview } from "@/components/projects/project-preview";
import { GitHubIcon } from "@/components/brand-icons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getNextProject, getProject, projects } from "@/content/projects";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.name, description: project.tagline, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);

  const meta = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
  ];

  return (
    <article>
      <Container className="pt-10 sm:pt-14">
        <FadeIn immediate>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            All projects
          </Link>
        </FadeIn>

        <FadeIn immediate delay={0.05} className="mt-10 max-w-4xl">
          <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
            <span className="text-brand">Case study</span>
            <span className="mx-2 opacity-50">/</span>
            {project.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl">{project.name}</h1>
          <p className="mt-5 text-xl leading-relaxed text-pretty text-muted-foreground sm:text-2xl sm:leading-snug">
            {project.tagline}
          </p>
          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className={buttonVariants({ size: "xl" })}>
                  Visit live site
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "outline", size: "xl" })}
                >
                  <GitHubIcon data-icon="inline-start" className="size-4" />
                  View code
                </a>
              )}
            </div>
          )}
        </FadeIn>

        <FadeIn immediate delay={0.1}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="bg-background p-5">
                <dt className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">{m.label}</dt>
                <dd className="mt-2 text-sm font-medium">{m.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <FadeIn immediate delay={0.15} y={28}>
          <div className="mt-6 aspect-[4/3] overflow-hidden rounded-2xl border sm:aspect-[16/9]">
            <ProjectPreview project={project} />
          </div>
        </FadeIn>

        <FadeIn>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col gap-2 bg-background p-6 sm:p-8">
                <dt className="order-2 text-sm text-muted-foreground">{m.label}</dt>
                <dd className="order-1 text-4xl font-semibold tracking-tight sm:text-5xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <div className="mt-20 sm:mt-24">
          <StorySection title="Overview">
            <p>{project.overview}</p>
          </StorySection>
          <StorySection title="The challenge">
            <p>{project.challenge}</p>
          </StorySection>
          <StorySection title="My approach">
            <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {project.approach.map((step, i) => (
                <li key={step.title}>
                  <p className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem]">{step.text}</p>
                </li>
              ))}
            </ol>
          </StorySection>
          <StorySection title="The outcome">
            <ul className="space-y-3">
              {project.outcome.map((o) => (
                <li key={o} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <span className="text-foreground">{o}</span>
                </li>
              ))}
            </ul>
          </StorySection>
          <StorySection title="Built with">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge variant="outline" className="h-7 px-3 text-sm font-normal">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </StorySection>
        </div>
      </Container>

      {/* Next project */}
      <Container className="pt-8 pb-20 sm:pb-24">
        <FadeIn>
          <Link
            href={`/projects/${next.slug}`}
            className="group grid items-center gap-6 rounded-3xl border bg-card p-6 transition-colors hover:border-foreground/20 sm:grid-cols-[1fr_auto] sm:p-8 md:grid-cols-[1fr_280px]"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Next project</p>
              <p className="mt-3 flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                {next.name}
                <ArrowRight className="size-6 transition-transform duration-300 group-hover:translate-x-1" />
              </p>
              <p className="mt-2 text-muted-foreground">{next.tagline}</p>
            </div>
            <div className={cn("hidden aspect-[16/10] overflow-hidden rounded-xl border md:block")}>
              <ProjectPreview project={next} windowClassName="transition-transform duration-500 group-hover:-translate-y-1.5" />
            </div>
          </Link>
        </FadeIn>
      </Container>

      <CtaBand />
    </article>
  );
}

function StorySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <FadeIn>
      <section className="grid gap-4 border-t py-10 md:grid-cols-12 md:gap-8 md:py-12">
        <h2 className="text-lg font-semibold tracking-tight md:col-span-4">{title}</h2>
        <div className="text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-8">{children}</div>
      </section>
    </FadeIn>
  );
}
