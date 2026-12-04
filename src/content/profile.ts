/*
 * Everything about Furqan in one place. Edit the text here; the pages pick it up.
 * Lines marked "PLACEHOLDER" are dummy values: replace them before going live.
 */

export const profile = {
  name: "Furqan Arshad",
  firstName: "Furqan",
  role: "Full-stack developer",
  headline: "I design and build fast, dependable web products.",
  intro:
    "I'm Furqan, a full-stack developer in Lahore. For over three years I've turned ideas into production apps with React and Next.js, from the first sketch to a product that's deployed, measured and maintained.",
  metaDescription:
    "Furqan Arshad is a full-stack developer in Lahore building fast, dependable web products with React, Next.js, TypeScript and Node.js.",
  location: "Lahore, Pakistan",
  locationShort: "Lahore, PK",
  timeZone: "Asia/Karachi",
  timeZoneLabel: "PKT",
  email: "furqan@example.com", // PLACEHOLDER: your real email
  availability: "Available for new projects",
  responseTime: "Usually replies within a day",
  current: { role: "Full Stack Developer", company: "Villaex Technologies" },
  portrait: "/Furqan.png",
};

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "x";
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/", handle: "@furqanarshad", icon: "github" }, // PLACEHOLDER
  { label: "LinkedIn", href: "https://www.linkedin.com/", handle: "in/furqanarshad", icon: "linkedin" }, // PLACEHOLDER
  { label: "X", href: "https://x.com/", handle: "@furqanarshad", icon: "x" }, // PLACEHOLDER
];

/** Header and footer links: one page each. */
export const navigation = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

/** True when `pathname` is the page for `href` or one of its sub-pages (e.g. /work/relay-chat). */
export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const stats = [
  { value: "3+", label: "Years building for the web" },
  { value: "40+", label: "Projects shipped" },
  { value: "25+", label: "Clients and teams" },
  { value: "98", label: "Average Lighthouse score" },
];

export const toolbelt = ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Prisma", "Figma"];

export const about = {
  statement:
    "I care about the details people feel but rarely notice: a page that loads before you blink, a form that forgives a typo, an interface that still makes sense at 2 a.m.",
  paragraphs: [
    "I started out building pages for friends and small shops in Jhang, and never really stopped. Today I build complete products with React, Next.js and TypeScript on the front, Node.js and PostgreSQL behind them, and a firm belief that the two should be designed together.",
    "Alongside client work I'm completing a BS in Software Engineering at COMSATS University Lahore. It keeps my fundamentals sharp: data structures, system design and the occasional all-night debugging session.",
  ],
  facts: [
    { label: "Based in", value: "Lahore, Pakistan" },
    { label: "Experience", value: "3+ years" },
    { label: "Focus", value: "Frontend architecture, full-stack apps" },
    { label: "Studying", value: "BS Software Engineering" },
    { label: "Languages", value: "English, Urdu" },
    { label: "Open to", value: "Freelance and full-time" },
  ],
};
