import { AppWindow, Braces, Gauge, LayoutTemplate, MessagesSquare, PenTool, type LucideIcon } from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    icon: AppWindow,
    title: "Web applications",
    text: "Dashboards, portals and SaaS products built with Next.js, from the data model to deployment.",
    deliverables: ["Product and data modelling", "Authentication and roles", "Admin dashboards"],
  },
  {
    icon: LayoutTemplate,
    title: "Marketing websites",
    text: "Fast, search-friendly sites your team can update without calling a developer.",
    deliverables: ["Responsive design", "CMS integration", "SEO and analytics"],
  },
  {
    icon: PenTool,
    title: "Design to code",
    text: "Accurate builds from Figma, delivered as a reusable component library.",
    deliverables: ["Design system in code", "Accessibility pass", "Motion and polish"],
  },
  {
    icon: Gauge,
    title: "Performance audits",
    text: "Find and fix what makes your site slow, with before-and-after numbers.",
    deliverables: ["Core Web Vitals report", "Bundle and image fixes", "Monitoring setup"],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    text: "A short call about your goals, users and constraints. You get a clear scope and an honest estimate.",
  },
  {
    step: "02",
    title: "Design",
    text: "Wireframes or a clickable prototype, so we agree on the experience before any code is written.",
  },
  {
    step: "03",
    title: "Build",
    text: "Weekly demos on a live preview link. You see real progress, not just status updates.",
  },
  {
    step: "04",
    title: "Launch",
    text: "Deployment, handover notes and 30 days of support after go-live.",
  },
];

export type Principle = { icon: LucideIcon; title: string; text: string };

export const principles: Principle[] = [
  {
    icon: Gauge,
    title: "Performance is a feature",
    text: "Fast pages convert better and feel better. I budget for speed from the first commit, not the last sprint.",
  },
  {
    icon: Braces,
    title: "Code others can own",
    text: "Typed, tested and documented, so the next developer (or future me) can change it with confidence.",
  },
  {
    icon: MessagesSquare,
    title: "Clear, early communication",
    text: "Short updates, honest timelines and demos you can click. No surprises on launch day.",
  },
];
