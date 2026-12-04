"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const projectTypes = [
  { value: "web-app", label: "Web application" },
  { value: "website", label: "Marketing website" },
  { value: "design-to-code", label: "Design to code" },
  { value: "audit", label: "Performance audit" },
  { value: "role", label: "Full-time role" },
  { value: "other", label: "Something else" },
];

const budgets = [
  { value: "under-1k", label: "Under $1,000" },
  { value: "1k-5k", label: "$1,000 – $5,000" },
  { value: "5k-10k", label: "$5,000 – $10,000" },
  { value: "10k-plus", label: "$10,000+" },
  { value: "unsure", label: "Not sure yet" },
];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const labelFor = (list: { value: string; label: string }[], value: string | null) =>
  list.find((item) => item.value === value)?.label;

/**
 * Contact form. There's no backend yet, so sending opens the visitor's email app with the
 * message filled in. To receive messages directly, post the same fields to a form service
 * (Formspree, Resend, etc.) inside `handleSubmit`.
 */
export function ContactForm() {
  const [type, setType] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell me your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "A sentence or two about the project helps.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = [
      `Hi ${profile.firstName},`,
      "",
      message,
      "",
      `Project type: ${labelFor(projectTypes, type) ?? "Not specified"}`,
      `Budget: ${labelFor(budgets, budget) ?? "Not specified"}`,
      "",
      `${name}`,
      email,
    ].join("\n");
    const subject = `Project enquiry from ${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app", { description: "Your message is filled in and ready to send." });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-2xl border bg-card shadow-xs">
      <div className="border-b px-6 py-4 sm:px-8">
        <p className="font-semibold">Send a message</p>
        <p className="mt-0.5 text-sm text-muted-foreground">Fields marked * are required.</p>
      </div>

      <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <Field id="name" label="Name *" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="h-10"
          />
        </Field>
        <Field id="email" label="Email *" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="h-10"
          />
        </Field>

        <Field id="type" label="Project type">
          <Select items={projectTypes} value={type} onValueChange={(value) => setType(value)}>
            <SelectTrigger id="type" className="h-10 w-full">
              <SelectValue placeholder="Choose one" />
            </SelectTrigger>
            <SelectContent>
              {projectTypes.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="budget" label="Budget">
          <Select items={budgets} value={budget} onValueChange={(value) => setBudget(value)}>
            <SelectTrigger id="budget" className="h-10 w-full">
              <SelectValue placeholder="Choose a range" />
            </SelectTrigger>
            <SelectContent>
              {budgets.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field id="message" label="Message *" error={errors.message} className="sm:col-span-2">
          <Textarea
            id="message"
            name="message"
            rows={5}
            placeholder="What are you building, and what would a great result look like?"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="min-h-36 resize-none"
          />
        </Field>
      </div>

      <div className="flex flex-col-reverse gap-4 border-t px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm text-muted-foreground">Opens in your email app, ready to send.</p>
        <Button type="submit" size="xl">
          <Send data-icon="inline-start" />
          Send message
        </Button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
