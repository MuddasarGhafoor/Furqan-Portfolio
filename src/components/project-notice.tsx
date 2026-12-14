"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";

/** A small button in the corner that explains which parts of the site are made up. */
export function ProjectNotice() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="About this demo"
        title="About this demo"
        className="fixed right-4 bottom-4 z-30 grid size-10 place-items-center rounded-full border bg-card text-muted-foreground shadow-md transition-colors outline-none hover:border-foreground/30 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:right-5 sm:bottom-5"
      >
        <Info className="size-5" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
        <Dialog.Popup className="stitch fixed! top-1/2 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-popover p-8 text-popover-foreground shadow-lg transition duration-200 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Dialog.Title className="font-display text-2xl font-semibold tracking-tight">This is a demo site</Dialog.Title>
          <Dialog.Description className="mt-3 leading-relaxed text-pretty text-muted-foreground">
            The projects, clients, numbers and testimonials shown here are made-up examples, and the email address and social
            links are placeholders.
          </Dialog.Description>
          <Dialog.Close render={<Button size="xl" className="relative z-10 mt-6" />}>Got it</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
