"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type FilterItem = { key: string; category: string; node: React.ReactNode };

/**
 * Category filter for the projects grid. The cards are rendered on the server and passed in,
 * so only the filtering runs in the browser.
 */
export function ProjectFilter({ categories, items }: { categories: string[]; items: FilterItem[] }) {
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? items : items.filter((item) => item.category === category);
  const count = (c: string) => (c === "All" ? items.length : items.filter((i) => i.category === c).length);

  return (
    <div>
      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ToggleGroup
          aria-label="Filter projects by category"
          value={[category]}
          onValueChange={(value) => {
            // Keep one option selected: clicking the active one does nothing.
            if (value.length > 0) setCategory(value[0] as string);
          }}
          spacing={1}
          className="rounded-xl border bg-card p-1"
        >
          {["All", ...categories].map((c) => (
            <ToggleGroupItem
              key={c}
              value={c}
              className="h-8 rounded-lg px-3 text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:hover:bg-foreground aria-pressed:hover:text-background"
            >
              {c}
              <span className="ml-1 font-mono text-[11px] opacity-60">{count(c)}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <motion.ul layout className="mt-14 grid gap-x-10 gap-y-16 sm:mt-16 sm:gap-y-20 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.li
              key={item.key}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              {item.node}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
