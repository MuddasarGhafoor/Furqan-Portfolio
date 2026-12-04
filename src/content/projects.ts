/*
 * Case studies. Each one gets a card on the home page (if `featured`), a card on /projects
 * and its own page at /projects/<slug>.
 *
 * PLACEHOLDER: these projects, clients and numbers are realistic examples, not real work.
 * Swap in your own projects (keep the same shape) before the site goes live.
 */

/** Which drawn interface the project's preview shows (see components/projects/project-preview.tsx). */
export type PreviewKind = "analytics" | "commerce" | "chat" | "clinic" | "assistant" | "finance";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  client: string;
  featured: boolean;
  /** Hue (0–360) for the project's preview panel and chart colors. */
  hue: number;
  preview: PreviewKind;
  /** Optional links; buttons only show when these are set. */
  liveUrl?: string;
  repoUrl?: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  overview: string;
  challenge: string;
  approach: { title: string; text: string }[];
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "pulse-analytics",
    name: "Pulse Analytics",
    tagline: "A real-time analytics dashboard for a B2B SaaS team.",
    summary: "Rebuilt a four-year-old reporting dashboard so it loads in a second and people stop exporting to spreadsheets.",
    category: "SaaS dashboard",
    year: "2026",
    role: "Lead frontend developer",
    timeline: "10 weeks",
    client: "B2B SaaS startup (NDA)",
    featured: true,
    hue: 255,
    preview: "analytics",
    stack: ["Next.js", "TypeScript", "TanStack Query", "Recharts", "PostgreSQL", "Redis"],
    metrics: [
      { value: "1.3s", label: "Dashboard load, down from 6.1s" },
      { value: "−38%", label: "Support tickets about reports" },
      { value: "12k", label: "Weekly active users" },
    ],
    overview:
      "Pulse is the analytics workspace inside a SaaS product that e-commerce teams use to understand revenue, retention and campaign performance. The old dashboard had grown feature by feature for four years: it was slow and inconsistent, and customers exported to spreadsheets instead of using it.",
    challenge:
      "Every chart made its own API call, several of them heavy aggregate queries, so the overview page fired 23 requests and took over six seconds on a typical laptop. Filters reset when you navigated away, and each chart had a different date picker.",
    approach: [
      {
        title: "Measure first",
        text: "Profiled real sessions to find the slowest queries and the charts people actually used, then cut the overview from 14 widgets to 6.",
      },
      {
        title: "One data layer",
        text: "Moved aggregation into rollup tables refreshed every minute, served through one typed endpoint per page with Redis caching in front.",
      },
      {
        title: "Consistent controls",
        text: "Built a single filter bar whose state lives in the URL, so any view can be shared, bookmarked and survives a refresh.",
      },
      {
        title: "Stream the shell",
        text: "Rendered the layout on the server and streamed each card in as its data arrived, with skeletons sized to the final content.",
      },
    ],
    outcome: [
      "The overview loads in 1.3 seconds at the 75th percentile, down from 6.1.",
      "Support tickets about reports fell by 38% in the first quarter.",
      "Shared dashboard links became the most-used feature in the product.",
    ],
  },
  {
    slug: "cartly-storefront",
    name: "Cartly Storefront",
    tagline: "A headless storefront for an independent fashion label.",
    summary: "Replaced a slow theme-based store with a fast headless storefront built for shoppers arriving on their phones.",
    category: "E-commerce",
    year: "2025",
    role: "Full-stack developer",
    timeline: "8 weeks",
    client: "Independent fashion label",
    featured: true,
    hue: 150,
    preview: "commerce",
    stack: ["Next.js", "Shopify Storefront API", "Stripe", "Sanity", "Tailwind CSS", "Vercel"],
    metrics: [
      { value: "0.9s", label: "Largest Contentful Paint on mobile" },
      { value: "+27%", label: "Conversion rate after launch" },
      { value: "4.1×", label: "Organic search traffic in six months" },
    ],
    overview:
      "The brand wanted its photography to lead, checkout to feel effortless on a phone, and its small team to publish lookbooks without touching code. Cartly is the storefront that came out of that brief.",
    challenge:
      "Most customers arrived from Instagram on mobile, and the old theme took over four seconds to show the first product. Plug-ins for reviews, size guides and wishlists each loaded their own scripts.",
    approach: [
      {
        title: "Static where possible",
        text: "Product and collection pages are pre-rendered and revalidated when stock or prices change, so most visits never wait on a server.",
      },
      {
        title: "Images done properly",
        text: "Responsive images in modern formats, art-directed crops for mobile and lightweight placeholders while they load.",
      },
      {
        title: "Fewer moving parts",
        text: "Rebuilt the size guide, wishlist and reviews as native components, removing six third-party scripts.",
      },
      {
        title: "Editor-friendly",
        text: "Lookbooks and landing pages are assembled from blocks in Sanity and previewed live before publishing.",
      },
    ],
    outcome: [
      "Mobile LCP dropped from 4.3 seconds to 0.9.",
      "Conversion rate rose 27% in the first two months.",
      "The team now ships a new campaign page in an afternoon.",
    ],
  },
  {
    slug: "relay-chat",
    name: "Relay",
    tagline: "Self-hosted team messaging with threads, search and presence.",
    summary: "A real-time chat app for an agency that wanted client conversations to stay on its own servers.",
    category: "Web app",
    year: "2025",
    role: "Full-stack developer",
    timeline: "12 weeks",
    client: "Digital agency, 60 people",
    featured: true,
    hue: 215,
    preview: "chat",
    stack: ["React", "Node.js", "WebSockets", "PostgreSQL", "Redis", "Docker"],
    metrics: [
      { value: "<80ms", label: "Message delivery at p95" },
      { value: "60", label: "People using it every day" },
      { value: "99.95%", label: "Uptime since launch" },
    ],
    overview:
      "Relay covers what the agency used every day: channels, threads, mentions, file sharing, search and presence, running on infrastructure they control.",
    challenge:
      "Real-time features are easy to demo and hard to make reliable. Messages had to arrive in order, survive flaky connections and never show up twice, on phones as well as laptops.",
    approach: [
      {
        title: "Optimistic, then confirmed",
        text: "Messages appear instantly with a temporary ID and are reconciled when the server confirms them, so typing never feels laggy.",
      },
      {
        title: "Reconnect without gaps",
        text: "Each client remembers the last event it saw and replays anything missed after reconnecting, so nothing is lost on weak Wi-Fi.",
      },
      {
        title: "Search that helps",
        text: "PostgreSQL full-text search with filters for person, channel and date, returning results in under 100ms.",
      },
      {
        title: "Boring infrastructure",
        text: "Two Node processes behind a load balancer with Redis pub/sub, shipped with Docker and watched by simple health checks.",
      },
    ],
    outcome: [
      "95% of messages are delivered in under 80 milliseconds.",
      "The whole agency moved over within two weeks.",
      "No data-loss incidents since launch.",
    ],
  },
  {
    slug: "caredesk-clinics",
    name: "CareDesk",
    tagline: "Appointments, records and billing for a growing group of clinics.",
    summary: "One system for booking, patient records and billing, replacing paper registers across three clinics.",
    category: "Full-stack",
    year: "2024",
    role: "Full-stack developer",
    timeline: "4 months",
    client: "Private clinic group, Lahore",
    featured: true,
    hue: 175,
    preview: "clinic",
    stack: ["Next.js", "tRPC", "Prisma", "PostgreSQL", "Tailwind CSS", "Docker"],
    metrics: [
      { value: "−45%", label: "Front-desk time per patient" },
      { value: "3", label: "Clinics on one shared system" },
      { value: "15k+", label: "Appointments booked" },
    ],
    overview:
      "CareDesk replaced paper registers and a shared spreadsheet with one system for appointments, patient records, prescriptions and billing, used by reception, doctors and admins across three locations.",
    challenge:
      "Reception staff juggled phone bookings, walk-ins and doctors' changing schedules. Double bookings happened every week, and finding a patient's history meant digging through folders.",
    approach: [
      {
        title: "Designed with the front desk",
        text: "Spent two days at reception before designing anything, then tested paper prototypes with the people who would use the system.",
      },
      {
        title: "Schedules that can't clash",
        text: "Availability rules per doctor, backed by database constraints that make double bookings impossible rather than unlikely.",
      },
      {
        title: "Records in seconds",
        text: "Search by name, phone or record number, with the full visit history on a single screen.",
      },
      {
        title: "Roles and an audit trail",
        text: "Separate access for reception, doctors and admins, with every change to a record logged.",
      },
    ],
    outcome: [
      "Check-in time per patient fell by 45%.",
      "Double bookings went from weekly to none.",
      "Two more clinics are planned to join within a year.",
    ],
  },
  {
    slug: "atlas-assistant",
    name: "Atlas Assistant",
    tagline: "An AI support assistant that answers from a company's own docs.",
    summary: "A support assistant that cites its sources and hands over to a human when it isn't sure.",
    category: "AI",
    year: "2026",
    role: "Full-stack developer",
    timeline: "6 weeks",
    client: "Developer tools company",
    featured: false,
    hue: 290,
    preview: "assistant",
    stack: ["Next.js", "Vercel AI SDK", "Python", "FastAPI", "pgvector", "LLM APIs"],
    metrics: [
      { value: "61%", label: "Questions resolved without a ticket" },
      { value: "<2s", label: "Time to the first words of an answer" },
      { value: "4.6/5", label: "Average answer rating" },
    ],
    overview:
      "Atlas answers customer questions using the company's documentation, changelog and past support replies. Every answer links to its sources, and anything uncertain goes to a person.",
    challenge:
      "Generic chatbots sound confident even when they're wrong. The support team needed answers they could trust, sources customers could check, and a clean handover when the assistant didn't know.",
    approach: [
      {
        title: "Retrieval first",
        text: "Docs are split into sections, embedded and stored in PostgreSQL with pgvector, then re-ranked so the model only sees the most relevant passages.",
      },
      {
        title: "Show the sources",
        text: "Each answer links to the exact sections it used, so customers can check it and support can audit it.",
      },
      {
        title: "Know when to stop",
        text: "Low-confidence answers offer a one-click handover that opens a ticket with the whole conversation attached.",
      },
      {
        title: "Measured every week",
        text: "The team rates answers in a review tool, building a test set that runs before every prompt change.",
      },
    ],
    outcome: [
      "61% of conversations end without a support ticket.",
      "Answers start streaming in under two seconds.",
      "Support now spends its time on the genuinely hard questions.",
    ],
  },
  {
    slug: "ledger-finance",
    name: "Ledger",
    tagline: "A personal finance tracker for budgets, spending and savings goals.",
    summary: "A side project that grew into a small product: import statements, see where the money went, plan the month.",
    category: "Fintech",
    year: "2024",
    role: "Solo designer and developer",
    timeline: "Side project",
    client: "Personal project",
    featured: false,
    hue: 70,
    preview: "finance",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "Recharts", "Auth.js"],
    metrics: [
      { value: "2.4k", label: "Monthly active users" },
      { value: "100", label: "Lighthouse accessibility score" },
      { value: "4.8/5", label: "Average user rating" },
    ],
    overview:
      "Ledger started as a spreadsheet replacement for my own budget and grew through word of mouth. It imports bank statements, sorts spending into categories and shows clearly where the month's money went.",
    challenge:
      "Every bank exports statements differently, and most finance apps bury the one number people care about, how much is left this month, under a wall of charts.",
    approach: [
      {
        title: "Import anything",
        text: "A CSV importer that learns column layouts and remembers how you categorise each merchant.",
      },
      {
        title: "One number up front",
        text: "The home screen leads with what's left to spend this month; the charts are one tap away.",
      },
      {
        title: "Private by default",
        text: "No bank logins. Data stays in the user's account, and export or deletion takes one click.",
      },
      {
        title: "Accessible charts",
        text: "Every chart has a table view and works with a keyboard and screen readers.",
      },
    ],
    outcome: [
      "Grew to 2,400 monthly users without any paid marketing.",
      "Scores 100 for accessibility in Lighthouse.",
      "Taught me more about product decisions than any course.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** The project after this one (wrapping around), for the "Next project" link. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}
