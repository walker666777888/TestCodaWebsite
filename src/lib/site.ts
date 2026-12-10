export const site = {
  name: "CODA",
  long: "Citizen Of Digital Age",
  url: "https://www.citizenofdigitalage.com",
  email: "Connect@citizenofdigitalage.com",
  title: "CODA | Software, Web Design, AI & Performance Marketing Studio",
  description:
    "CODA (Citizen Of Digital Age) is a software and design studio. We build websites and web platforms, custom software, AI integrations, design systems and brand identity, and run performance marketing and ecommerce growth, all in one network.",
  share:
    "We build high-performance digital ecosystems: web platforms, AI products, design systems, and growth engines. System-first. Built to compound.",
};

export const nav = [
  { label: "Services", href: "#lines" },
  { label: "Work", href: "#work" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "People", href: "#people" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#footer" },
];

export type Social = { id: "x" | "instagram" | "linkedin"; label: string; href: string; line: LineId };

/** placeholder profile links: swap in the real URLs */
export const socials: Social[] = [
  { id: "x", label: "X (Twitter)", href: "#", line: "l1" },
  { id: "instagram", label: "Instagram", href: "#", line: "l4" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/citizen-of-digital-age/", line: "l3" },
];

export type LineId = "l1" | "l2" | "l3" | "l4" | "l5" | "l6";

export type Line = {
  id: LineId;
  /** the address of the line's service page: /services/<slug> */
  slug: string;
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
    slug: "web-platform-development",
    code: "L1",
    name: "Web Platforms",
    pitch: "Fast, resilient platforms that carry real traffic and never blink.",
    stops: ["Next.js & React", "Headless CMS", "Edge delivery", "Core Web Vitals"],
    onColor: "light",
    photo: "1558494949-ef010cbdcc31",
  },
  {
    id: "l2",
    slug: "ai-llm-integration",
    code: "L2",
    name: "AI & LLM Integration",
    pitch: "Models wired into the work your team already does, with guardrails.",
    stops: ["Copilots & agents", "RAG over your data", "Workflow automation", "Evals & safety"],
    onColor: "dark",
    photo: "1677442135703-1787eea5ce01",
  },
  {
    id: "l6",
    slug: "full-stack-app-development",
    code: "L3",
    name: "Full-Stack Apps",
    pitch: "Products and SaaS from first commit to the millionth user.",
    stops: ["Product & SaaS", "APIs & data", "Auth & payments", "Cloud & DevOps"],
    onColor: "dark",
    photo: "1551650975-87deedd944c3",
  },
  {
    id: "l3",
    slug: "design-systems-and-brand-identity",
    code: "L4",
    name: "Design Systems",
    pitch: "One source of truth from Figma to production, built to scale with you.",
    stops: ["Tokens & theming", "Component libraries", "Living docs", "Figma to code"],
    onColor: "light",
    photo: "1586717791821-3f44a563fa4c",
  },
  {
    id: "l4",
    slug: "performance-marketing",
    code: "L5",
    name: "Performance Marketing",
    pitch: "Paid growth run like an engineering system: every spend tracked, every ad tested.",
    stops: ["Paid social & search", "Funnels & landing pages", "Creative testing", "Attribution & ROAS"],
    onColor: "dark",
    photo: "1716471330463-f475b00f0506",
  },
  {
    id: "l5",
    slug: "ecommerce-and-growth",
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
 * Replace each entry with a real project when ready (title, client, summary, facts, tags, href).
 */
export type Project = {
  slot: string;
  /** the number shown on a finished case study's card and page: Case study 01, 02 ... */
  caseNo?: string;
  title: string;
  client: string;
  year: string;
  line: LineId;
  tags: string[];
  /** one line on what was built: shown on the card of a finished case study */
  summary?: string;
  /** two quick facts shown on the card */
  facts?: { label: string; value: string }[];
  /** the case study page; its presence makes the tile a case-study card */
  href?: string;
};

export const projects: Project[] = [
  {
    slot: "01",
    caseNo: "01",
    title: "TARI Ethics",
    client: "Prachi Dutta, Thought Arbitrage Consulting (TARI)",
    year: "",
    line: "l6",
    tags: ["Product design", "Full-stack", "Security"],
    summary: "A secure whistleblower hotline and case management platform. Every concern heard, every case on the record.",
    facts: [
      { label: "Industry", value: "Governance and compliance" },
      { label: "Platform", value: "Web" },
    ],
    href: "/work/tari-ethics",
  },
  {
    slot: "02",
    caseNo: "02",
    title: "TARI Compliance",
    client: "TARI",
    year: "",
    line: "l4",
    tags: ["Compliance testing", "Full-stack", "Multi-tenant"],
    summary: "A centralized platform to test, certify and track employee policy compliance across the enterprise.",
    facts: [
      { label: "Industry", value: "Compliance and HR-tech" },
      { label: "Platform", value: "Web" },
    ],
    href: "/work/tari-compliance",
  },
  {
    slot: "03",
    caseNo: "03",
    title: "FITT, IIT Delhi",
    client: "Dr. Nikhil Agarwal",
    year: "",
    line: "l3",
    tags: ["Personal brand", "Headless CMS", "Next.js"],
    summary: "A modern digital home for a senior leader, with a built-in CMS so he publishes without a developer.",
    facts: [
      { label: "Industry", value: "Academia and public sector" },
      { label: "Built in", value: "5 days" },
    ],
    href: "/work/dr-nikhil-agarwal",
  },
  {
    slot: "04",
    caseNo: "04",
    title: "Folio OS",
    client: "FITT, IIT Delhi",
    year: "",
    line: "l1",
    tags: ["Portfolio intelligence", "Product design", "Full-stack"],
    summary: "One operating system to track, score and govern an incubator's whole startup portfolio. Used by 10+ portfolio managers.",
    facts: [
      { label: "Industry", value: "Startup incubation" },
      { label: "Built in", value: "1 month" },
    ],
    href: "/work/folio-os",
  },
  {
    slot: "05",
    caseNo: "05",
    title: "Swastik Clinic Assistant",
    client: "Swastik Medical Centre",
    year: "",
    line: "l2",
    tags: ["Healthcare AI", "Conversational UI", "Next.js"],
    summary: "An AI assistant that answers a clinic's patient questions instantly, only from the clinic's own verified information.",
    facts: [
      { label: "Industry", value: "Healthcare" },
      { label: "Built in", value: "1 week" },
    ],
    href: "/work/swastik-clinic-assistant",
  },
  {
    slot: "06",
    caseNo: "06",
    title: "FloraPark",
    client: "C.K Bhardwaj, Founder of FloraPark",
    year: "2026",
    line: "l5",
    tags: ["Brand Identity", "Web Design", "Content"],
    summary: "We gave a gardening brand a calm, premium identity built around quality seeds and helpful know-how for growing flowers and plants.",
    facts: [
      { label: "Range", value: "Seeds, plants, pots, tools" },
      { label: "Timeline", value: "[ ] weeks" },
    ],
    href: "/work/florapark",
  },
  {
    slot: "07",
    caseNo: "07",
    title: "StickAround",
    client: "Anmol Gupta, Founder of StickAround",
    year: "2026",
    line: "l4",
    tags: ["Brand Identity", "Logo", "Web Design"],
    summary: "We built the identity for a wall-art brand that sells posters, frames and stickers: a bold logo system and a look that works on everything it prints.",
    facts: [
      { label: "Range", value: "Posters, frames, stickers" },
      { label: "Timeline", value: "[ ] weeks" },
    ],
    href: "/work/stickaround",
  },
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
  { name: "Rishabh Gupta", role: "Co-founder & CTO", line: "l6", initials: "R", based: "Remote", askAbout: "Architecture that survives growth", note: "Has opinions about your database indexes. Strong ones. Bring a whiteboard, a coffee and a slow query, and leave with a system that will not blink at ten times the traffic.", photo: "/team/rishabh.jpg" },
  { name: "Osho Bhardwaj", role: "Co-founder & CBO", line: "l1", initials: "OB", based: "Remote", askAbout: "From napkin sketch to a business that pays its bills", note: "Believes every big company began as a rough idea and a stubborn Monday. Bring yours, and leave with a plan, a price and a clear next step.", photo: "/team/osho-bhardwaj.jpg" },
  { name: "Ashish Dubey", role: "Lead, Marketing", line: "l5", initials: "A", based: "Remote", askAbout: "Campaigns that move revenue", note: "A/B tests their morning coffee. Every campaign gets a hypothesis, a number to beat and a post-mortem, so your budget goes where the revenue is, not where the opinions are.", photo: "/team/ashish.jpg" },
  { name: "Triston Dsouza", role: "UI/UX Design Lead", line: "l4", initials: "TD", based: "Remote", askAbout: "Design systems that people actually use", note: "Everyone calls this one Walker, and the name fits: every route gets walked end to end before a pixel ships. Will redesign the menu at dinner, and quietly fix any confusing screen on sight.", photo: "/team/walker.jpg" },
  { name: "Awanish Singh", role: "Lead, Backend Engineering", line: "l6", initials: "AS", based: "Remote", askAbout: "Services built to last", note: "Deploys on Fridays, fearlessly. Builds services that stay calm under load, with monitoring so thorough that most outages get fixed before anyone has noticed them.", photo: "/team/awanish-singh.jpg" },
  { name: "Sakshi Chauhan", role: "Lead, Front End Engineering", line: "l2", initials: "SC", based: "Remote", askAbout: "Interfaces that feel instant", note: "Counts every millisecond of paint. Believes a good interface is one you never wait for, and will happily trade a fancy effect for a faster first impression.", photo: "/team/sakshi-chauhan.jpg" },
  { name: "Tanishqa Bhardwaj", role: "HR Head", line: "l2", initials: "TB", based: "Remote", askAbout: "The people side of everything we build", note: "Hiring is only the start. She also runs onboarding, culture and team wellbeing, so the people behind your project stay happy, supported and sharp.", photo: "/team/tanishqa-bhardwaj.jpg" },
  { name: "Dhananjay Chauhan", role: "Accounts Executive", line: "l3", initials: "DC", based: "Remote", askAbout: "Invoices, budgets and zero money surprises", note: "Knows where every payment went and why. Clear quotes, on-time invoices and tidy books, so money is never the awkward part of your project.", photo: "/team/dhananjay-chauhan.jpg" },
];

export type Client = {
  name: string;
  /** the person we worked with, when they are the client; the name is highlighted on the page */
  person?: string;
  role?: string;
  line: LineId;
  /** what we built for them, in a few words */
  built: string;
  /** their logo, any shape: drop the file in /public/clients and set this, e.g. "/clients/tari.svg". Until then the name is set as a wordmark. */
  logo?: string;
  /** a round logo with its own background: shown as a round mark inside the white badge, with a white border around it */
  logoFill?: boolean;
};

/** the people and teams we have built for */
export const clients: Client[] = [
  { name: "Whistleblower", person: "Prachi Dutta", line: "l6", logo: "/clients/tari-qa.png", logoFill: true, built: "An ethics hotline and case management platform" },
  { name: "Swastik Medical Centre", line: "l2", logo: "/clients/swastik.png", built: "An AI assistant for patient questions" },
  { name: "TARI", person: "Kaushik Dutta", line: "l3", logo: "/clients/tari-qa.png", logoFill: true, built: "" },
  { name: "StickAround", person: "Anmol Gupta", role: "Founder", line: "l4", logo: "/clients/stickaround.png", logoFill: true, built: "Brand identity and a logo system" },
  { name: "FloraPark", person: "C.K Bhardwaj", role: "Founder", line: "l5", logo: "/clients/florapark.png", built: "Brand identity, visual design and content" },
  { name: "Travel Boutique Online", line: "l1", logo: "/clients/travel-boutique-online.png", built: "" },
];
