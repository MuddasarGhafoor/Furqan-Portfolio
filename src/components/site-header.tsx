"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Menu } from "lucide-react";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { Logo } from "@/components/logo";
import { Magnetic, ScrollProgress, Stagger, StaggerItem, easeOut } from "@/components/motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { isActivePath, navigation, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const pill = { type: "spring", stiffness: 420, damping: 34 } as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Tuck the header away while reading down the page; bring it back on any scroll up.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 8);
    if (latest > previous + 4 && latest > 240) setHidden(true);
    else if (latest < previous - 4) setHidden(false);
  });

  // A new page always starts with the header showing.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setHidden(false);
  }

  const mobileLinks = [{ label: "Home", href: "/" }, ...navigation];

  return (
    <motion.header
      style={{ viewTransitionName: "site-header" }}
      initial={{ y: "-100%" }}
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: 0.6, ease: easeOut }}
      className={cn(
        "sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-md transition-colors duration-300",
        scrolled && "border-border",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
            {navigation.map((item) => {
              const isActive = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    className={cn(
                      "relative isolate block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground",
                      isActive && "text-foreground",
                    )}
                  >
                    {/* A soft highlight that glides between links as the mouse moves. */}
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 -z-10 rounded-md bg-muted"
                        transition={pill}
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                    {/* The active-page underline slides to the new link on navigation. */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-[13px] h-px bg-foreground"
                        transition={pill}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Magnetic className="hidden sm:inline-flex">
            <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "px-3.5")}>
              Let&apos;s talk
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Magnetic>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Open menu" />}
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs gap-0">
              <SheetHeader className="border-b p-5">
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription>{profile.availability}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="p-3">
                <Stagger as="ul" immediate stagger={0.06} delay={0.1}>
                  {mobileLinks.map((item, i) => {
                    const isActive = item.href === "/" ? pathname === "/" : isActivePath(pathname, item.href);
                    return (
                      <StaggerItem as="li" variant="right" key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "group flex items-center gap-4 rounded-lg px-3 py-3.5 text-lg font-medium transition-colors hover:bg-muted",
                            isActive && "bg-muted",
                          )}
                        >
                          <span className="font-mono text-xs text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                          <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </StaggerItem>
                    );
                  })}
                </Stagger>
              </nav>
              <Separator />
              <div className="mt-auto p-5">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className={cn(buttonVariants({ size: "xl" }), "w-full")}
                >
                  Let&apos;s talk
                </Link>
                <p className="mt-3 text-center font-mono text-xs text-muted-foreground">{profile.email}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
      <ScrollProgress className="absolute inset-x-0 -bottom-px" />
    </motion.header>
  );
}
