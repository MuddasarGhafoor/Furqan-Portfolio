"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

type CopyEmailButtonProps = {
  variant?: "outline" | "ghost" | "secondary";
  size?: "xl" | "lg" | "icon-lg";
  className?: string;
  /** Hide the text label and show only the icon. */
  iconOnly?: boolean;
};

/** Copies the email address and confirms with a toast. */
export function CopyEmailButton({ variant = "outline", size = "xl", className, iconOnly = false }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied", { description: profile.email });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy", { description: `You can write to ${profile.email}` });
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={copy}
      aria-label={iconOnly ? "Copy email address" : undefined}
      title={iconOnly ? "Copy email address" : undefined}
    >
      <Icon data-icon={iconOnly ? undefined : "inline-start"} />
      {!iconOnly && (copied ? "Copied" : "Copy email")}
    </Button>
  );
}
