export type Role = {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    period: "2026 — Present",
    role: "Full Stack Developer",
    company: "Villaex Technologies",
    location: "Lahore · On-site",
    summary: "Building and maintaining client web applications end to end with Next.js, Node.js and PostgreSQL.",
    highlights: [
      "Led the rebuild of a client dashboard, cutting median load time from 4.8s to 1.4s.",
      "Set up a shared component library and CI checks now used across four projects.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    period: "2026 — Present",
    role: "Full Stack Developer",
    company: "NexaVoxa AI",
    location: "Remote",
    summary: "Developing AI-powered product features and the interfaces people use to work with them.",
    highlights: [
      "Built streaming chat interfaces on top of LLM APIs, with citations and feedback.",
      "Created an internal tool for reviewing and scoring model responses.",
    ],
    stack: ["React", "Python", "FastAPI", "LLM APIs"],
  },
  {
    period: "2024 — 2025",
    role: "Frontend Developer",
    company: "NYTE",
    location: "Remote",
    summary: "Built the responsive web app for an early-stage startup until the project was paused.",
    highlights: [
      "Shipped the onboarding flow and the first version of the design system.",
      "Prototyped new features with the designer every week, straight in code.",
    ],
    stack: ["React", "Tailwind CSS", "Firebase"],
  },
];

export const education = [
  {
    period: "2024 — Present",
    title: "BS Software Engineering",
    place: "COMSATS University, Lahore",
    note: "Software architecture, system design and data structures.",
  },
  {
    period: "2020 — 2022",
    title: "Intermediate, Pre-Engineering",
    place: "Chenab College, Jhang",
    note: "Completed with distinction.",
  },
  {
    period: "2024",
    title: "Meta Front-End Developer",
    place: "Professional certificate",
    note: "React, accessibility, UX fundamentals and testing.",
  },
];
