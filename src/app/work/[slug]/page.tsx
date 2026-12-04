import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { Link } from "@/components/link";
import {
  ClipReveal,
  CountUp,
  DrawLine,
  FadeIn,
  PageTransition,
  Parallax,
  RevealText,
  Stagger,
  StaggerItem,
} from "@/components/motion";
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

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.name, description: project.tagline, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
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
    <PageTransition>
      <article>
        <Container className="pt-12 sm:pt-16">
          <FadeIn immediate x={-20} y={0}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              All work
            </Link>
          </FadeIn>

          <div className="mt-12 max-w-4xl sm:mt-14">
            <FadeIn immediate x={-24} y={0} delay={0.05}>
              <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
                <span className="text-brand">Case study</span>
                <span className="mx-2 opacity-50">/</span>
                {project.category}
              </p>
            </FadeIn>
            <RevealText
              as="h1"
              immediate
              by="char"
              delay={0.1}
              className="mt-4 text-5xl font-semibold tracking-[-0.045em] text-balance sm:text-7xl"
            >
              {project.name}
            </RevealText>
            <FadeIn immediate blur delay={0.4}>
              <p className="mt-5 text-xl leading-relaxed text-pretty text-muted-foreground sm:text-2xl sm:leading-snug">
                {project.tagline}
              </p>
            </FadeIn>
            {(project.liveUrl || project.repoUrl) && (
              <FadeIn immediate delay={0.5} className="mt-8 flex flex-wrap gap-3">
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
              </FadeIn>
            )}
          </div>

          <Stagger
            as="dl"
            immediate
            delay={0.5}
            stagger={0.07}
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:mt-16 lg:grid-cols-4"
          >
            {meta.map((m) => (
              <div key={m.label} className="bg-background p-5">
                <StaggerItem as="dt" className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                  {m.label}
                </StaggerItem>
                <StaggerItem as="dd" className="mt-2 text-sm font-medium">
                  {m.value}
                </StaggerItem>
              </div>
            ))}
          </Stagger>

          {/* The product wipes in, then zooms to full size as you scroll toward it. */}
          <Parallax range="enter" scale={[0.92, 1]} className="mt-8 origin-top">
            <ClipReveal immediate delay={0.6} duration={1.4} className="aspect-[4/3] rounded-2xl border sm:aspect-[16/9]">
              <ProjectPreview project={project} parallax />
            </ClipReveal>
          </Parallax>

          <Stagger as="dl" stagger={0.12} className="mt-8 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col gap-2 bg-background p-6 sm:p-8">
                <StaggerItem as="dt" className="order-2 text-sm text-muted-foreground">
                  {m.label}
                </StaggerItem>
                <StaggerItem as="dd" className="order-1 text-4xl font-semibold tracking-tight sm:text-5xl">
                  <CountUp value={m.value} />
                </StaggerItem>
              </div>
            ))}
          </Stagger>

          <div className="mt-28 sm:mt-36">
            <StorySection title="Overview">
              <p>{project.overview}</p>
            </StorySection>
            <StorySection title="The challenge">
              <p>{project.challenge}</p>
            </StorySection>
            <StorySection title="My approach">
              <Stagger as="ol" stagger={0.14} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {project.approach.map((step, i) => (
                  <StaggerItem as="li" variant="flip" key={step.title} className="rounded-2xl border bg-card p-6">
                    <p className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1.5 text-[0.9375rem]">{step.text}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </StorySection>
            <StorySection title="The outcome">
              <Stagger as="ul" stagger={0.12} className="space-y-3">
                {project.outcome.map((o) => (
                  <StaggerItem as="li" variant="left" key={o} className="flex gap-3">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand/12 text-brand">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span className="text-foreground">{o}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </StorySection>
            <StorySection title="Built with">
              <Stagger as="ul" stagger={0.05} className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <StaggerItem as="li" variant="scale" key={tech}>
                    <Badge variant="outline" className="h-7 px-3 text-sm font-normal">
                      {tech}
                    </Badge>
                  </StaggerItem>
                ))}
              </Stagger>
            </StorySection>
          </div>
        </Container>

        {/* Next project */}
        <Container className="pt-12 pb-24 sm:pb-32">
          <FadeIn y={60}>
            <Link
              href={`/work/${next.slug}`}
              className="group grid items-center gap-6 overflow-hidden rounded-3xl border bg-card p-6 transition-colors duration-500 hover:border-foreground/20 sm:grid-cols-[1fr_auto] sm:p-8 md:grid-cols-[1fr_320px]"
            >
              <div>
                <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">Next project</p>
                <p className="mt-3 flex items-center gap-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {next.name}
                  <ArrowRight className="size-7 transition-transform duration-500 group-hover:translate-x-2" />
                </p>
                <p className="mt-2 text-muted-foreground">{next.tagline}</p>
              </div>
              <div className={cn("hidden aspect-[16/10] overflow-hidden rounded-xl border md:block")}>
                <ProjectPreview
                  project={next}
                  windowClassName="transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]"
                />
              </div>
            </Link>
          </FadeIn>
        </Container>

        <CtaBand />
      </article>
    </PageTransition>
  );
}

/** One chapter of the case study. Its title stays pinned beside the text while you read. */
function StorySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="relative grid gap-4 py-14 md:grid-cols-12 md:gap-10 md:py-20">
      <DrawLine className="absolute inset-x-0 top-0" />
      <div className="md:col-span-4">
        <RevealText as="h2" className="text-lg font-semibold tracking-tight md:sticky md:top-28">
          {title}
        </RevealText>
      </div>
      <FadeIn blur delay={0.15} className="text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-8">
        {children}
      </FadeIn>
    </section>
  );
}
