"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";
import { Container } from "@/components/container";
import { Link } from "@/components/link";
import { Logo } from "@/components/logo";
import { Stagger, StaggerItem } from "@/components/motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { isActivePath, navigation, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Tuck the header away while reading down the page; bring it back on any scroll up.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 8);
    if (latest > previous + 4 && latest > 200) setHidden(true);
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
      initial={false}
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: 0.25, ease: [0.2, 0.9, 0.25, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b border-dashed border-transparent transition-[background-color,border-color] duration-200",
        scrolled && "border-thread bg-background/88 backdrop-blur-md",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => {
              const isActive = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "stitch-link block py-1 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground",
                      isActive && "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "hidden px-3.5 sm:inline-flex")}>
            Contact
            <ArrowUpRight data-icon="inline-end" />
          </Link>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Open menu" />}>
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs gap-0">
              <SheetHeader className="border-b border-dashed border-thread p-5">
                <SheetTitle className="font-display text-lg">Menu</SheetTitle>
                <SheetDescription>{profile.availability}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="p-3">
                <Stagger as="ul" immediate stagger={0.035} delay={0.05}>
                  {mobileLinks.map((item) => {
                    const isActive = item.href === "/" ? pathname === "/" : isActivePath(pathname, item.href);
                    return (
                      <StaggerItem as="li" variant="right" key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "group flex items-center gap-4 rounded-lg px-3 py-3 font-display text-2xl font-medium tracking-tight transition-colors hover:bg-muted",
                            isActive && "text-brand",
                          )}
                        >
                          {item.label}
                          <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </StaggerItem>
                    );
                  })}
                </Stagger>
              </nav>
              <div className="mt-auto border-t border-dashed border-thread p-5">
                <Link href="/contact" onClick={() => setMenuOpen(false)} className={cn(buttonVariants({ size: "xl" }), "w-full")}>
                  Start a conversation
                </Link>
                <p className="mt-3 text-center text-xs text-muted-foreground">{profile.email}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </motion.header>
  );
}
