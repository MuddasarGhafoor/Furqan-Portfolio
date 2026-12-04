"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

/*
 * next/link, plus a direction for the page slide: moving right through the menu
 * (Home → Work → About → … → Contact, or into a case study) slides forward; moving left
 * slides back. Use it for every internal link so every page change animates.
 */

const order = ["/", "/work", "/about", "/experience", "/services", "/contact"];

/** Position of a path in the menu order; sub-pages sit just after their parent. */
function rank(path: string) {
  const clean = path.split(/[?#]/)[0] || "/";
  if (clean === "/") return 0;
  const index = order.findIndex((p, i) => i > 0 && (clean === p || clean.startsWith(`${p}/`)));
  if (index === -1) return order.length;
  return clean === order[index] ? index : index + 0.5;
}

export function Link({ href, ...props }: React.ComponentProps<typeof NextLink>) {
  const pathname = usePathname();
  const target = typeof href === "string" ? href : (href.pathname ?? "/");
  const direction = rank(target) >= rank(pathname) ? "nav-forward" : "nav-back";
  return <NextLink href={href} transitionTypes={[direction]} {...props} />;
}
