export const site = {
  name: "CODA",
  long: "Citizen Of Digital Age",
  url: "https://www.coda.studio",
  email: "Connect@citizenofdigitalage.com",
  title: "CODA | Citizen Of Digital Age.",
  description:
    "CODA builds high-performance digital systems — web platforms, AI integrations, full-stack apps, design systems, performance marketing and ecommerce growth. We engineer ecosystems that compound, not just websites.",
  share:
    "We build high-performance digital ecosystems — web platforms, AI products, design systems, and growth engines. System-first. Built to compound.",
};

export const nav = [
  { label: "Lines", href: "#lines" },
  { label: "Work", href: "#work" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "People", href: "#people" },
  { label: "Contact", href: "#contact" },
];

export type LineId = "l1" | "l2" | "l3" | "l4" | "l5" | "l6";

export type Line = {
  id: LineId;
  code: string;
  name: string;
  pitch: string;
  stops: string[];
  /** text colour that passes contrast on the line colour */
  onColor: "light" | "dark";
  /** Unsplash photo id (free licence) shown full-bleed on the line's panel */
  photo: string;
};

export const lines: Line[] = [
  {
    id: "l1",
    code: "L1",
    name: "Web Platforms",
    pitch: "Fast, resilient platforms that carry real traffic and never blink.",
    stops: ["Next.js & React", "Headless CMS", "Edge delivery", "Core Web Vitals"],
    onColor: "light",
    photo: "1558494949-ef010cbdcc31",
  },
  {
    id: "l2",
    code: "L2",
    name: "AI & LLM Integration",
    pitch: "Models wired into the work your team already does, with guardrails.",
    stops: ["Copilots & agents", "RAG over your data", "Workflow automation", "Evals & safety"],
    onColor: "dark",
    photo: "1677442135703-1787eea5ce01",
  },
  {
    id: "l6",
    code: "L3",
    name: "Full-Stack Apps",
    pitch: "Products and SaaS from first commit to the millionth user.",
    stops: ["Product & SaaS", "APIs & data", "Auth & payments", "Cloud & DevOps"],
    onColor: "dark",
    photo: "1551650975-87deedd944c3",
  },
  {
    id: "l3",
    code: "L4",
    name: "Design Systems",
    pitch: "One source of truth from Figma to production, built to scale with you.",
    stops: ["Tokens & theming", "Component libraries", "Living docs", "Figma to code"],
    onColor: "light",
    photo: "1586717791821-3f44a563fa4c",
  },
  {
    id: "l4",
    code: "L5",
    name: "Performance Marketing",
    pitch: "Paid growth run like an engineering system: every spend tracked, every ad tested.",
    stops: ["Paid social & search", "Funnels & landing pages", "Creative testing", "Attribution & ROAS"],
    onColor: "dark",
    photo: "1716471330463-f475b00f0506",
  },
  {
    id: "l5",
    code: "L6",
    name: "Ecommerce & Growth",
    pitch: "Stores built to sell, then grown like software: measured, tested, compounding.",
    stops: ["Storefronts & checkout", "Technical SEO", "Analytics", "Conversion"],
    onColor: "dark",
    photo: "1551288049-bebda4e38f71",
  },
];

export const marquee = [
  "Technology Solutions",
  "Brand Systems",
  "Growth Engineering",
  "AI-Native Builds",
  "Digital Ecosystems",
  "Performance Architecture",
  "Market Domination",
  "System-First Thinking",
];

export const principles = [
  {
    title: "Systems, not pages.",
    body: "We design the network underneath the website: components, data and content that keep paying off long after launch.",
  },
  {
    title: "Speed is a feature.",
    body: "Performance budgets are set on day one. Every animation, image and line of code earns its place in the frame.",
  },
  {
    title: "Compounding by default.",
    body: "Brand, product and growth share one map, so every release makes the next one faster, sharper and cheaper.",
  },
  {
    title: "People at every station.",
    body: "You talk to the people building it. No hand-offs into the void, no account-manager telephone game.",
  },
];

export const route = [
  { name: "Survey", body: "Goals, users, market and the unfair advantage worth engineering." },
  { name: "Blueprint", body: "Architecture, design system and the growth model, mapped together." },
  { name: "Build", body: "Weekly releases you can click, not status decks you have to trust." },
  { name: "Launch", body: "Performance-tested, measured and monitored from the first minute." },
  { name: "Compound", body: "We keep iterating on what the data says. The network keeps growing." },
];

/**
 * WORK — placeholder slots.
 * Replace each entry with a real project when ready (title, client, year, tags, image, href).
 */
export type Project = {
  slot: string;
  title: string;
  client: string;
  year: string;
  line: LineId;
  tags: string[];
  image?: string;
  /** which part of a wide screenshot a tile shows when it crops it: Tailwind object-position, default left-top */
  imagePos?: string;
  href?: string;
};

export const projects: Project[] = [
  { slot: "01", title: "TARI Ethics", client: "TARI", year: "", line: "l6", tags: ["Product design", "Full-stack", "Security"], image: "/work/tari/dashboard.webp", href: "/work/tari-ethics" },
  { slot: "02", title: "Folio OS", client: "FITT, IIT Delhi", year: "", line: "l1", tags: ["Portfolio intelligence", "Product design", "Full-stack"], image: "/work/folio/directory.webp", href: "/work/folio-os" },
  { slot: "03", title: "Swastik Clinic Assistant", client: "Swastik Medical Centre", year: "", line: "l6", tags: ["Healthcare AI", "Conversational UI", "Next.js"], image: "/work/swastik/landing.webp", imagePos: "object-[50%_60%]", href: "/work/swastik-clinic-assistant" },
  { slot: "04", title: "Dr. Nikhil Agarwal", client: "FITT, IIT Delhi", year: "", line: "l3", tags: ["Personal brand", "Headless CMS", "Next.js"], image: "/work/nikhil/hero.webp", href: "/work/dr-nikhil-agarwal" },
];

/**
 * PEOPLE — the CODA team. Photos live in public/team/.
 * The "Ask me about" and note lines are placeholder copy to replace with each person's own.
 */
export type Person = {
  name: string;
  role: string;
  line: LineId;
  initials: string;
  based: string;
  askAbout: string;
  note: string;
  /** portrait URL; fills the whole pass. Falls back to initials when missing. */
  photo?: string;
};

export const people: Person[] = [
  { name: "Rishabh", role: "Co-founder & CTO", line: "l6", initials: "R", based: "Remote", askAbout: "Architecture that survives growth", note: "Has opinions about your database indexes.", photo: "/team/rishabh.jpg" },
  { name: "Osho Bhardwaj", role: "Co-founder & CBO", line: "l1", initials: "OB", based: "Remote", askAbout: "Turning ideas into a business that scales", note: "Ships strategy as working prototypes.", photo: "/team/osho-bhardwaj.jpg" },
  { name: "Ashish", role: "Lead, Marketing", line: "l5", initials: "A", based: "Remote", askAbout: "Campaigns that move revenue", note: "A/B tests their morning coffee.", photo: "/team/ashish.jpg" },
  { name: "Walker", role: "UI/UX Design Lead", line: "l4", initials: "W", based: "Remote", askAbout: "Design systems that people actually use", note: "Will redesign the menu at dinner.", photo: "/team/walker.jpg" },
  { name: "Awanish Singh", role: "Lead, Backend Engineering", line: "l6", initials: "AS", based: "Remote", askAbout: "Services built to last", note: "Deploys on Fridays, fearlessly.", photo: "/team/awanish-singh.jpg" },
  { name: "Sakshi Chauhan", role: "Lead, Front End Engineering", line: "l2", initials: "SC", based: "Remote", askAbout: "Interfaces that feel instant", note: "Counts every millisecond of paint.", photo: "/team/sakshi-chauhan.jpg" },
  { name: "Tanishqa Bhardwaj", role: "HR Head", line: "l2", initials: "TB", based: "Remote", askAbout: "Finding and growing the people who build", note: "Knows everyone's coffee order.", photo: "/team/tanishqa-bhardwaj.jpg" },
  { name: "Dhananjay Chauhan", role: "Accounts Executive", line: "l3", initials: "DC", based: "Remote", askAbout: "Keeping every project on track and on time", note: "Remembers every client's launch date.", photo: "/team/dhananjay-chauhan.jpg" },
];
