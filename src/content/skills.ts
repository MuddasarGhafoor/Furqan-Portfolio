import { AppWindow, Database, Server, Wrench, type LucideIcon } from "lucide-react";

export type SkillGroup = {
  icon: LucideIcon;
  title: string;
  text: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: AppWindow,
    title: "Frontend",
    text: "Accessible, responsive interfaces with modern React.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion"],
  },
  {
    icon: Server,
    title: "Backend",
    text: "APIs and server logic that stay fast as usage grows.",
    items: ["Node.js", "Express", "REST APIs", "Server Actions", "Better Auth", "Zod"],
  },
  {
    icon: Database,
    title: "Data",
    text: "Schemas designed around how the product is actually used.",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Redis", "SQL"],
  },
  {
    icon: Wrench,
    title: "Tooling",
    text: "A workflow that catches problems before users do.",
    items: ["Git & GitHub", "Vercel", "Docker", "Figma", "Playwright", "GitHub Actions"],
  },
];

export const fundamentals = ["Data structures", "Algorithms", "System design", "C", "Java"];
