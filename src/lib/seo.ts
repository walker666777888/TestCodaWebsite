import { lines, projects, site, socials, type LineId } from "./site";

/** An address on the live site. */
export const abs = (path = "/") => new URL(path, site.url).toString();

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  line: LineId;
  /** the page's title tag: keep it under about 60 characters */
  metaTitle: string;
  /** the page's description: keep it under about 160 characters */
  metaDescription: string;
  /** the main heading of the service page */
  h1: string;
  lead: string;
  /** what gets built, one entry per stop on the line */
  build: { title: string; body: string }[];
  /** who it is for */
  for: string[];
  /** the case studies that show this work: the addresses of their pages */
  work: string[];
  faqs: Faq[];
  /** search phrases this page speaks to */
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "web-platform-development",
    line: "l1",
    metaTitle: "Website & Web Platform Development | CODA",
    metaDescription:
      "CODA designs and builds fast, resilient websites and web platforms with Next.js and React, a headless CMS, edge delivery and strong Core Web Vitals.",
    h1: "Website and web platform development",
    lead: "We build websites and web platforms that stay fast under real traffic: the public site, the content system behind it and the delivery layer that carries both. Design, build, security and hosting are handled together, so there is one team to call.",
    build: [
      { title: "Next.js and React", body: "Modern, server-rendered sites and applications, so pages load quickly and search engines and AI tools can read every word." },
      { title: "Headless CMS", body: "A content studio your team can publish from without a developer, built into the same project as the site." },
      { title: "Edge delivery", body: "Pages served from locations close to your visitors, with caching and image handling set up properly from the start." },
      { title: "Core Web Vitals", body: "Loading, responsiveness and layout stability measured and tuned, because speed is part of the product and part of search ranking." },
    ],
    for: ["Founders launching a first serious website", "Companies replacing a slow or hard-to-edit site", "Leaders and organisations who need a credible home on the web"],
    work: ["/work/dr-nikhil-agarwal", "/work/folio-os", "/work/tari-ethics"],
    faqs: [
      { q: "What kind of websites does CODA build?", a: "Company websites, personal brand sites, product sites and larger web platforms, built with Next.js and React and connected to a content system your team can edit." },
      { q: "Will my site be easy to update without a developer?", a: "Yes. We build a headless CMS into the project so articles, pages and announcements can be published by your own team, as we did for Dr. Nikhil Agarwal's personal site." },
      { q: "Do you handle hosting and security too?", a: "Yes. Every build covers design, build, security and hosting, so you do not need to coordinate several vendors." },
    ],
    keywords: ["website development", "web platform development", "Next.js development", "headless CMS", "web design and development company"],
  },
  {
    slug: "ai-llm-integration",
    line: "l2",
    metaTitle: "AI & LLM Integration for Business | CODA",
    metaDescription:
      "CODA wires AI models into the work your team already does: copilots and agents, retrieval over your own data, workflow automation, with evaluation and safety built in.",
    h1: "AI and LLM integration",
    lead: "We connect language models to your real work and your real data, with guardrails. The aim is a tool that answers correctly, says when it does not know, and fits into the way your team already operates.",
    build: [
      { title: "Copilots and agents", body: "Assistants that help staff or customers complete tasks, built around a specific job rather than a general chat window." },
      { title: "RAG over your data", body: "Answers drawn only from your own verified information, so the assistant does not invent facts about your business." },
      { title: "Workflow automation", body: "Repetitive steps handled automatically, with a person kept in the loop wherever a decision matters." },
      { title: "Evals and safety", body: "Test sets, limits and monitoring, so quality is measured and unsafe or off-topic answers are caught." },
    ],
    for: ["Teams that answer the same questions every day", "Businesses with documents and data that nobody can search", "Organisations where a wrong answer has a real cost"],
    work: ["/work/swastik-clinic-assistant"],
    faqs: [
      { q: "Can an AI assistant be limited to my own information?", a: "Yes. We build assistants that answer only from information you have verified, and that decline questions outside it. The Swastik Clinic Assistant is built this way for a medical centre." },
      { q: "How do you keep AI answers safe and accurate?", a: "We set clear boundaries on what the assistant may say, test it against real questions, and keep monitoring after launch." },
      { q: "Can AI be connected to the tools we already use?", a: "Yes. We integrate models with your existing systems and data, and automate the repetitive steps in between." },
    ],
    keywords: ["AI integration", "LLM integration", "AI chatbot development", "RAG", "AI automation for business"],
  },
  {
    slug: "full-stack-app-development",
    line: "l6",
    metaTitle: "Custom Software & Full-Stack App Development | CODA",
    metaDescription:
      "CODA builds custom software, SaaS products and internal tools end to end: product design, APIs and data, authentication and payments, cloud hosting and DevOps.",
    h1: "Custom software and full-stack app development",
    lead: "We build products and internal tools from the first screen to the production database: the interface, the API, the data model, sign-in and payments, and the cloud setup that keeps it running.",
    build: [
      { title: "Product and SaaS", body: "Web applications designed around the people who use them, from first version to a platform that supports many organisations." },
      { title: "APIs and data", body: "A clear data model and well-structured APIs, so the product can grow without being rewritten." },
      { title: "Auth and payments", body: "Secure sign-in, roles and permissions, and payment flows built in properly rather than bolted on." },
      { title: "Cloud and DevOps", body: "Hosting, deployment and monitoring set up so releases are routine and problems are caught early." },
    ],
    for: ["Founders turning an idea into a working product", "Companies replacing spreadsheets with a real system", "Teams that need software with roles, permissions and an audit trail"],
    work: ["/work/tari-ethics", "/work/tari-compliance", "/work/folio-os"],
    faqs: [
      { q: "Can CODA build software from scratch?", a: "Yes. We take a product from design through build, security and hosting. Our case studies include a whistleblower and case management platform, a multi-tenant compliance testing platform and a portfolio operating system for an incubator." },
      { q: "Do you build multi-tenant or role-based systems?", a: "Yes. Separating organisations and roles, and keeping a record of every action, is something we design in from the start." },
      { q: "Who owns the code and the data?", a: "The project is built for you, and security and data separation are part of the design from the first week." },
    ],
    keywords: ["custom software development", "full-stack development", "SaaS development", "web app development", "software development company"],
  },
  {
    slug: "design-systems-and-brand-identity",
    line: "l3",
    metaTitle: "Design Systems & Brand Identity | CODA",
    metaDescription:
      "CODA creates brand identities, logo systems and design systems: tokens, component libraries and living documentation that carry a brand from Figma to production.",
    h1: "Design systems and brand identity",
    lead: "We give a brand one consistent look and then make it easy to keep: logo systems, colour and type, component libraries and the documentation that lets a whole team build the same way.",
    build: [
      { title: "Tokens and theming", body: "Colour, type and spacing defined once and used everywhere, including light and dark themes." },
      { title: "Component libraries", body: "A set of reusable parts that keeps every page and every product looking like one brand." },
      { title: "Living docs", body: "Documentation that stays in step with the code, so new designers and developers start from the same place." },
      { title: "Figma to code", body: "What is designed is what ships, with no drift between the design file and the live product." },
    ],
    for: ["New brands that need a logo and a visual language", "Growing products whose screens no longer match", "Teams where design and engineering work from different sources"],
    work: ["/work/stickaround", "/work/florapark"],
    faqs: [
      { q: "Does CODA create logos and brand identities?", a: "Yes. We designed the identity for StickAround, a wall-art brand, and for FloraPark, a gardening brand, including logo systems, colour, type and brand voice." },
      { q: "What is a design system?", a: "A shared set of design tokens, components and guidelines, so a product or a family of products looks and behaves consistently as it grows." },
      { q: "Can you take a brand from design to a live website?", a: "Yes. The same team can design the identity and build the website or product that uses it." },
    ],
    keywords: ["brand identity design", "logo design", "design system", "UI design", "brand design agency"],
  },
  {
    slug: "performance-marketing",
    line: "l4",
    metaTitle: "Performance Marketing Agency | CODA",
    metaDescription:
      "CODA runs performance marketing like an engineering system: paid social and search, funnels and landing pages, creative testing, and attribution you can trust.",
    h1: "Performance marketing",
    lead: "We run paid growth like an engineering system. Every unit of spend is tracked, every ad is tested against another, and the funnel and landing pages are built by the same team that runs the campaigns.",
    build: [
      { title: "Paid social and search", body: "Campaigns on the platforms where your customers are, planned around a clear goal and a clear budget." },
      { title: "Funnels and landing pages", body: "Pages built to convert, designed and developed alongside the campaigns that send traffic to them." },
      { title: "Creative testing", body: "Ads tested against each other in a structured way, so what works is kept and what does not is dropped." },
      { title: "Attribution and ROAS", body: "Tracking set up so you can see which spend produced which result, and decisions rest on data." },
    ],
    for: ["Brands that want to grow sales through paid channels", "Businesses whose ad spend is not clearly tied to results", "Companies that want marketing and the website built by one team"],
    work: [],
    faqs: [
      { q: "What does CODA do for performance marketing?", a: "We plan and run paid social and search campaigns, build the funnels and landing pages, test creative, and set up attribution so results can be measured." },
      { q: "Can the same team build the website and run the ads?", a: "Yes. Because we build as well as market, the landing pages, tracking and campaigns are designed to work together." },
      { q: "How do you measure whether marketing is working?", a: "Through attribution and return on ad spend, tracked from the first click to the sale, with testing built into the plan." },
    ],
    keywords: ["performance marketing", "paid social advertising", "Google Ads management", "landing page design", "ROAS"],
  },
  {
    slug: "ecommerce-and-growth",
    line: "l5",
    metaTitle: "Ecommerce Development & Growth | CODA",
    metaDescription:
      "CODA builds ecommerce stores that sell and grows them like software: storefronts and checkout, technical SEO, analytics and conversion testing.",
    h1: "Ecommerce development and growth",
    lead: "We build online stores to sell, then grow them like software: measured, tested and improved over time. That covers the storefront and checkout, how the store is found in search, and how its performance is tracked.",
    build: [
      { title: "Storefronts and checkout", body: "Stores that load fast on a phone and make buying simple, from the product page to the final click." },
      { title: "Technical SEO", body: "Structure, speed and structured data that help search engines and AI tools find and understand your products." },
      { title: "Analytics", body: "Tracking set up properly, so you know where customers come from and where they drop off." },
      { title: "Conversion", body: "Ongoing testing of pages and offers, so more visitors become customers." },
    ],
    for: ["Brands launching or rebuilding an online store", "Sellers who want a brand that stands out on marketplaces", "Stores with traffic but too few sales"],
    work: ["/work/florapark", "/work/stickaround"],
    faqs: [
      { q: "Does CODA build ecommerce stores?", a: "Yes. We build storefronts and checkout, and we work on the brand and content that sells the product, as we did for two brands that sell on Amazon." },
      { q: "Can you help my store show up in search?", a: "Yes. Technical SEO, fast pages and structured data are part of how we build and grow a store." },
      { q: "Do you also design the brand for the store?", a: "Yes. We can create the identity, logo system and visual design, then build the store that uses it." },
    ],
    keywords: ["ecommerce development", "online store development", "ecommerce SEO", "conversion rate optimisation", "ecommerce growth agency"],
  },
];

export const serviceFor = (slug: string) => services.find((s) => s.slug === slug);
export const serviceForLine = (id: LineId) => services.find((s) => s.line === id)!;

/** the questions on the home page, written in the way a client would ask them */
export const homeFaqs: Faq[] = [
  {
    q: "What does CODA build?",
    a: "CODA builds websites and web platforms, custom software and apps, AI integrations, design systems and brand identity, and runs performance marketing and ecommerce growth. Each is a line on the same network, so one team can do the build and the growth.",
  },
  {
    q: "Can CODA take a project from idea to launch?",
    a: "Yes. Every build follows the same four steps: design, build, secure and host. The same team designs the product, builds it, secures it and hosts it, so there is one team to work with.",
  },
  {
    q: "Does CODA do performance marketing as well as software?",
    a: "Yes. We run paid social and search, build the funnels and landing pages, test creative and set up attribution. Because we build as well as market, the website and the campaigns are designed to work together.",
  },
  {
    q: "Who does CODA work with?",
    a: "Founders, product leads and marketing heads at companies that need software, a website, a brand or growth. Our case studies include a whistleblower platform, a compliance testing platform, an operating system for an incubator, a clinic assistant, a leader's personal site and two brand identities.",
  },
  {
    q: "Where can I see CODA's work?",
    a: "The Work section of this site has seven case studies, each with the problem, the approach, the product screens and the outcome.",
  },
  {
    q: "How do I start a project with CODA?",
    a: `Use the Start a project button on any page to describe what you want built, or email ${site.email}.`,
  },
];

/* ---------- structured data (JSON-LD) ---------- */

type Json = Record<string, unknown>;

const orgId = `${site.url}/#organization`;

export function organizationJsonLd(): Json[] {
  const org: Json = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    alternateName: [site.long, "Citizen Of Digital Age"],
    url: site.url,
    logo: abs("/logo.png"),
    image: abs("/opengraph-image"),
    description: site.description,
    email: site.email,
    slogan: "Engineer your unfair advantage.",
    knowsAbout: [
      "Website development",
      "Web platforms",
      "Custom software development",
      "AI and LLM integration",
      "Design systems",
      "Brand identity",
      "Performance marketing",
      "Ecommerce growth",
      "Technical SEO",
    ],
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email },
    // the real profiles (placeholders "#" are left out), so search engines tie the site to them
    sameAs: socials.map((x) => x.href).filter((h) => h.startsWith("http")),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "CODA services",
      itemListElement: lines.map((l) => {
        const sv = serviceForLine(l.id);
        return {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: l.name, description: l.pitch, url: abs(`/services/${sv.slug}`) },
        };
      }),
    },
  };
  const website: Json = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: `${site.name} (${site.long})`,
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
  return [org, website];
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

export function faqJsonLd(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceJsonLd(sv: Service): Json {
  const line = lines.find((l) => l.id === sv.line)!;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: line.name,
    serviceType: sv.h1,
    description: sv.metaDescription,
    url: abs(`/services/${sv.slug}`),
    provider: { "@id": orgId },
    keywords: sv.keywords.join(", "),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: line.name,
      itemListElement: sv.build.map((b) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: b.title, description: b.body } })),
    },
  };
}

export function caseStudyJsonLd(c: { slug: string; name: string; description: string; image: string }): Json[] {
  const url = abs(`/work/${c.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${url}#case-study`,
      name: `${c.name} case study`,
      headline: `${c.name}: a CODA case study`,
      description: c.description,
      url,
      image: abs(c.image),
      genre: "Case study",
      inLanguage: "en",
      creator: { "@id": orgId },
      publisher: { "@id": orgId },
      isPartOf: { "@id": `${site.url}/#website` },
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Work", path: "/#work" },
      { name: c.name, path: `/work/${c.slug}` },
    ]),
  ];
}

/** the address of every page on the site, for the sitemap and llms.txt */
export const pages = {
  services: services.map((s) => ({ path: `/services/${s.slug}`, name: lines.find((l) => l.id === s.line)!.name, summary: s.metaDescription })),
  work: projects.filter((p) => p.href).map((p) => ({ path: p.href as string, name: p.title, summary: p.summary ?? "" })),
};
