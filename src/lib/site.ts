export const site = {
  name: "CODA",
  long: "Citizen Of Digital Age",
  url: "https://www.coda.studio",
  email: "Connect@citizenofdigitalage.com",
  title: "CODA | Citizen Of Digital Age.",
  description:
    "CODA builds high-performance digital systems — web platforms, AI integrations, brand & design systems, and growth engineering. We engineer ecosystems that compound, not just websites.",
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
    id: "l3",
    code: "L3",
    name: "Design Systems",
    pitch: "One source of truth from Figma to production, built to scale with you.",
    stops: ["Tokens & theming", "Component libraries", "Living docs", "Figma to code"],
    onColor: "light",
    photo: "1586717791821-3f44a563fa4c",
  },
  {
    id: "l4",
    code: "L4",
    name: "Brand Identity",
    pitch: "Identities with a point of view, designed to move as well as they look.",
    stops: ["Strategy & naming", "Visual identity", "Motion language", "Guidelines"],
    onColor: "dark",
    photo: "1716471330463-f475b00f0506",
  },
  {
    id: "l5",
    code: "L5",
    name: "SEO & Growth",
    pitch: "Growth engineered like software: measured, tested, compounding.",
    stops: ["Technical SEO", "Analytics", "Experimentation", "Conversion"],
    onColor: "dark",
    photo: "1551288049-bebda4e38f71",
  },
  {
    id: "l6",
    code: "L6",
    name: "Full-Stack Apps",
    pitch: "Products and SaaS from first commit to the millionth user.",
    stops: ["Product & SaaS", "APIs & data", "Auth & payments", "Cloud & DevOps"],
    onColor: "dark",
    photo: "1551650975-87deedd944c3",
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
  href?: string;
};

export const projects: Project[] = [
  { slot: "01", title: "Project title", client: "Client name", year: "2026", line: "l1", tags: ["Web Platform", "Design System"] },
  { slot: "02", title: "Project title", client: "Client name", year: "2026", line: "l2", tags: ["AI Integration"] },
  { slot: "03", title: "Project title", client: "Client name", year: "2026", line: "l4", tags: ["Brand Identity", "Motion"] },
  { slot: "04", title: "Project title", client: "Client name", year: "2026", line: "l6", tags: ["Full-Stack", "SaaS"] },
];

/**
 * PEOPLE — SAMPLE PROFILES. Replace names, roles, bios and photos with the real team.
 * The photos are placeholder Unsplash portraits (free licence), not CODA people.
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
  { name: "Alex Rivera", role: "Founder & CEO", line: "l1", initials: "AR", based: "Remote", askAbout: "Turning a messy roadmap into a system", note: "Ships strategy as working prototypes.", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=640&h=900&fit=crop&crop=faces&auto=format&q=80" },
  { name: "Sam Okafor", role: "Co-founder & CTO", line: "l6", initials: "SO", based: "Remote", askAbout: "Architecture that survives growth", note: "Has opinions about your database indexes.", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=640&h=900&fit=crop&crop=faces&auto=format&q=80" },
  { name: "Mira Chen", role: "Design Director", line: "l3", initials: "MC", based: "Remote", askAbout: "Design systems that people actually use", note: "Will redesign the menu at dinner.", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&h=900&fit=crop&crop=faces&auto=format&q=80" },
  { name: "Noor Haddad", role: "AI Lead", line: "l2", initials: "NH", based: "Remote", askAbout: "Putting LLMs into real workflows", note: "Evaluates models like a food critic.", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=640&h=900&fit=crop&crop=faces&auto=format&q=80" },
  { name: "Jordan Patel", role: "Head of Growth", line: "l5", initials: "JP", based: "Remote", askAbout: "Experiments that move revenue", note: "A/B tests their morning coffee.", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=640&h=900&fit=crop&crop=faces&auto=format&q=80" },
  { name: "Leo Varga", role: "Brand & Motion", line: "l4", initials: "LV", based: "Remote", askAbout: "Identities that move", note: "Animates everything, including slides.", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=640&h=900&fit=crop&crop=faces&auto=format&q=80" },
];
