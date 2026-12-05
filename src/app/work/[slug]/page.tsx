import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { ClothCard } from "@/components/cloth";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { Link } from "@/components/link";
import { CountUp, FadeIn, PageTransition, RevealLines, Stagger, StaggerItem } from "@/components/motion";
import { ProjectPreview } from "@/components/projects/project-preview";
import { buttonVariants } from "@/components/ui/button";
import { getNextProject, getProject, projects } from "@/content/projects";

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
        <Container className="pt-28 sm:pt-32">
          <FadeIn immediate x={-12} y={0} duration={0.35}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
              All work
            </Link>
          </FadeIn>

          <div className="mt-10 max-w-4xl">
            <FadeIn immediate y={8} duration={0.35} delay={0.03}>
              <p className="text-sm text-muted-foreground">
                <span className="text-brand">Case study</span> · {project.category} · {project.year}
              </p>
            </FadeIn>
            <RevealLines
              lines={[{ text: project.name }]}
              delay={0.05}
              className="mt-4 text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-balance"
            />
            <FadeIn immediate delay={0.15} duration={0.45}>
              <p className="mt-6 text-xl leading-relaxed text-pretty text-muted-foreground sm:text-2xl sm:leading-snug">
                {project.tagline}
              </p>
            </FadeIn>
            {(project.liveUrl || project.repoUrl) && (
              <FadeIn immediate delay={0.2} className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className={buttonVariants({ size: "xl" })}>
                    Visit live site
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "xl" })}>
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
            delay={0.18}
            stagger={0.04}
            className="mt-12 grid grid-cols-2 gap-6 border-y border-dashed border-thread py-6 lg:grid-cols-4"
          >
            {meta.map((m) => (
              <div key={m.label}>
                <StaggerItem as="dt" className="text-sm text-muted-foreground">
                  {m.label}
                </StaggerItem>
                <StaggerItem as="dd" className="mt-1 font-medium">
                  {m.value}
                </StaggerItem>
              </div>
            ))}
          </Stagger>

          {/* The product on a large sheet of cloth: push it around. */}
          <FadeIn immediate delay={0.22} y={28} className="mt-10">
            <ClothCard strips={14} depth={20} tilt={4} enter={false}>
              <div className="stitch relative rounded-[1.75rem] border bg-card p-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] border sm:aspect-[16/9]">
                  <ProjectPreview project={project} />
                </div>
              </div>
            </ClothCard>
          </FadeIn>

          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {project.metrics.map((m, i) => (
              <li key={m.label}>
                <ClothCard className="h-full" strips={8} delay={i * 0.06}>
                  <div className="stitch relative flex h-full flex-col rounded-2xl border bg-card p-7">
                    <p className="font-display text-5xl font-semibold tracking-tight">
                      <CountUp value={m.value} />
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">{m.label}</p>
                  </div>
                </ClothCard>
              </li>
            ))}
          </ul>

          <div className="mt-20 sm:mt-28">
            <StorySection title="Overview">
              <p>{project.overview}</p>
            </StorySection>
            <StorySection title="The challenge">
              <p>{project.challenge}</p>
            </StorySection>
            <StorySection title="My approach">
              <ol className="grid gap-5 sm:grid-cols-2">
                {project.approach.map((step, i) => (
                  <li key={step.title}>
                    <ClothCard className="h-full" strips={8} delay={(i % 2) * 0.06}>
                      <div className="stitch relative h-full rounded-2xl border bg-card p-6">
                        <p className="font-display text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</p>
                        <h3 className="mt-2 text-lg font-semibold text-foreground">{step.title}</h3>
                        <p className="mt-1.5 text-[0.9375rem] leading-relaxed">{step.text}</p>
                      </div>
                    </ClothCard>
                  </li>
                ))}
              </ol>
            </StorySection>
            <StorySection title="The outcome">
              <Stagger as="ul" className="space-y-3">
                {project.outcome.map((o) => (
                  <StaggerItem as="li" variant="left" key={o} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                    <span className="text-foreground">{o}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </StorySection>
            <StorySection title="Built with">
              <Stagger as="ul" stagger={0.03} className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <StaggerItem as="li" variant="scale" key={tech} className="rounded-full border border-dashed border-thread px-3.5 py-1.5 text-sm text-foreground">
                    {tech}
                  </StaggerItem>
                ))}
              </Stagger>
            </StorySection>
          </div>
        </Container>

        {/* Next project, as a wide cloth card. */}
        <Container className="pt-8 pb-8">
          <ClothCard strips={12} depth={20} tilt={4}>
            <div className="stitch relative grid items-center gap-6 rounded-[1.75rem] border bg-card p-6 transition-colors duration-200 group-hover:border-foreground/25 sm:p-8 md:grid-cols-[1fr_340px]">
              <div>
                <p className="text-sm text-muted-foreground">Next project</p>
                <p className="mt-3 flex items-center gap-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                  <Link
                    href={`/work/${next.slug}`}
                    className="outline-none after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                  >
                    {next.name}
                  </Link>
                  <ArrowUpRight className="size-8 transition-[rotate] duration-300 group-hover:rotate-45" aria-hidden="true" />
                </p>
                <p className="mt-2 text-muted-foreground">{next.tagline}</p>
              </div>
              <div className="hidden aspect-[16/10] overflow-hidden rounded-xl border md:block">
                <ProjectPreview project={next} />
              </div>
            </div>
          </ClothCard>
        </Container>

        <CtaBand />
      </article>
    </PageTransition>
  );
}

/** One chapter of the case study. Its title stays pinned beside the text while you read. */
function StorySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-dashed border-thread py-12 md:grid-cols-12 md:gap-10 md:py-16">
      <div className="md:col-span-4">
        <h2 className="text-2xl font-semibold tracking-tight md:sticky md:top-28">{title}</h2>
      </div>
      <FadeIn delay={0.05} className="text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-8">
        {children}
      </FadeIn>
    </section>
  );
}
