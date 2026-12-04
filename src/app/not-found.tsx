import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/container";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70dvh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-brand">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
        This page wandered off.
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
        The link may be old or mistyped. Everything else is right where you left it.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className={buttonVariants({ size: "xl" })}>
          <ArrowLeft data-icon="inline-start" />
          Back home
        </Link>
        <Link href="/projects" className={buttonVariants({ variant: "outline", size: "xl" })}>
          See projects
        </Link>
      </div>
    </Container>
  );
}
