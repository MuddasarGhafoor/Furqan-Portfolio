import { cn } from "@/lib/utils";

/**
 * The one page width used everywhere (header, sections, case studies, footer),
 * so margins and side padding always line up.
 */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}
