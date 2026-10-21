/**
 * CASE STUDIES — content for /work/<slug>. Copy comes from the client-approved write-up.
 * Screenshots live in public/work/<slug>/ (personal email addresses blurred before publishing).
 */

export type Shot = { src: string; alt: string; w: number; h: number; caption?: string };

const shot = (name: string, alt: string, w: number, h: number, caption?: string): Shot => ({
  src: `/work/tari/${name}.webp`,
  alt,
  w,
  h,
  caption,
});

export const tari = {
  slug: "tari-ethics",
  number: "01",
  name: "TARI Ethics",
  tagline: "Every concern heard. Every case on the record.",
  summary:
    "A secure whistleblower hotline, complaint intake and case management platform. It helps organisations take every ethics concern from first contact to closure, confidentially and on the record.",
  facts: [
    { label: "Client", value: "Prachi Dutta, Thought Arbitrage Consulting (TARI)" },
    { label: "Built by", value: "CODA" },
    { label: "Industry", value: "Governance, risk and compliance · ethics and whistleblowing" },
    { label: "Services", value: "Product design, UX/UI, full-stack development, security engineering, data visualisation" },
    { label: "Platform", value: "Web, desktop and mobile" },
  ],

  overview:
    "TARI runs whistleblower hotlines and ethics case management for client organisations. CODA designed and built TARI Ethics, a single platform that brings the whole journey of a concern into one place.",
  pillars: [
    { title: "Complaint intake", body: "A phone hotline and a secure web link, branded for each client organisation." },
    { title: "Confidential conversation", body: "Two-way communication with complainants, who can stay anonymous." },
    { title: "Case investigation", body: "Assignment, evidence, internal notes and assessment reports in one case file." },
    { title: "Compliance reporting", body: "A live analytics view that shows the caseload without exposing case content." },
  ],

  challenge:
    "Whistleblowing only works when people trust the channel. TARI needed a platform that could:",
  needs: [
    "Let anyone raise a concern without creating an account, anonymously if they choose.",
    "Let complainants follow up safely on their complaint, without revealing who they are.",
    "Give compliance teams, investigators and client contacts exactly the access they need, and no more.",
    "Keep a tamper-proof record of everything that happens on a case.",
    "Serve many client organisations from one platform, each with its own branded intake link.",
    "Feel trustworthy and calm rather than like generic software, and stay fast, even on slower connections.",
  ],

  approach: {
    idea: "The Case Register",
    body: "We designed the product around one idea. The platform looks and behaves like a well-kept official record: security paper, deep bottle-green ink and brass seals. Every case is a docket, every action a ledger entry, and nothing is ever quietly erased.",
    palette: [
      { name: "Security paper", hex: "#F1F1EC", note: "Backgrounds" },
      { name: "Bottle green", hex: "#0E3B2F", note: "Ink and sections" },
      { name: "Brass", hex: "#B8862B", note: "Seals, status and focus" },
    ],
  },

  intake: {
    points: [
      { title: "Two clear choices", body: "File a complaint or Track a complaint, side by side on one page." },
      { title: "Privacy consent and a Pledge of Integrity", body: "Before filing, complainants accept a short pledge to make a good-faith, responsible disclosure." },
      { title: "A guided complaint form", body: "Category, department, incident date, description, people involved and evidence uploads." },
      { title: "Anonymous or identified", body: "Contact details are collected only if the complainant chooses to identify themselves." },
      { title: "Tracking Code and PIN", body: "Issued at submission, with a downloadable PDF, so complainants can come back to read replies and add evidence. No account or login needed." },
      { title: "Branded intake links", body: "Each client organisation gets its own link showing its logo." },
    ],
  },

  lifecycle: [
    { stage: "Received", body: "A new complaint lands in the intake queue." },
    { stage: "Acknowledged", body: "The team confirms it and assigns an investigator." },
    { stage: "Information sought", body: "Follow-up questions go to the complainant over secure correspondence." },
    { stage: "Under analysis", body: "The investigation works through the evidence." },
    { stage: "PAR prepared", body: "A Preliminary Assessment Report is uploaded, with every version kept." },
    { stage: "Closed", body: "The case is completed, its full history intact." },
  ],

  caseTools: [
    { title: "Intake queue", body: "New complaints waiting to be acknowledged and assigned, filterable by source, category, department, severity and investigator." },
    { title: "Case file view", body: "Every case opens as a docket showing source, received date, severity, category, department and investigator." },
    { title: "Secure correspondence", body: "Two-way messaging with the complainant, with the option to keep staff-only entries hidden." },
    { title: "Internal notes and evidence", body: "Staff-only notes and files, never visible to complainants or client contacts." },
    { title: "Versioned assessment reports", body: "PAR uploads keep every earlier version. Nothing is overwritten." },
    { title: "Timeline and audit log", body: "A chronological record of every action that cannot be edited or deleted." },
  ],

  roles: [
    {
      role: "Super Admin",
      summary: "Full oversight of the platform.",
      sees: ["All client organisations and their intake links", "Every case, across every organisation", "Assignment of investigators and contacts", "Closing a case"],
      never: ["An unrecorded action: everything they do is still written to the audit log"],
    },
    {
      role: "Investigator",
      summary: "Works the cases a Super Admin assigns to them.",
      sees: ["Only the cases assigned to them", "Correspondence, notes and evidence on those cases"],
      never: ["Cases they have not been assigned"],
    },
    {
      role: "Organisation SPOC",
      summary: "The single point of contact at a client organisation.",
      sees: ["A separate inbox", "Only the updates the TARI team explicitly shares with them"],
      never: ["Complainant identity", "Internal notes", "Case details"],
    },
  ],

  analytics: [
    "Key figures",
    "Received vs closed over time",
    "Open cases by age",
    "Reporting profile: anonymous share, channel and investigator coverage",
    "Cases by status, severity, category and department",
    "Status by organisation",
  ],

  security: [
    { title: "Database-level access control", body: "Row-level security on every table, so each person can only reach the records their role allows. Even the public access key reads nothing." },
    { title: "Tamper-proof record", body: "The audit log is append-only. Case number, tracking code and organisation cannot be changed after creation." },
    { title: "Protected credentials", body: "Complainant PINs are stored only as secure hashes. Complainant sessions are signed and short-lived." },
    { title: "Safe evidence handling", body: "Size and file-count limits, an allowed list of file types checked against each file's actual contents, and private storage." },
    { title: "Abuse protection", body: "Rate limits on complainant sign-in and messaging." },
    { title: "Hardened web layer", body: "HTTPS-only session cookies, strict transport security and a content security policy." },
  ],

  design: {
    type: [
      { family: "Archivo", role: "Headings", sample: "Every case on the record.", font: "archivo" },
      { family: "Public Sans", role: "Reading", sample: "Tell the ethics team what happened.", font: "public" },
      { family: "JetBrains Mono", role: "Case numbers and timestamps", sample: "RPT-2026-0083 · Oct 7, 11:07 PM", font: "mono" },
    ],
    details: [
      "Perforated docket sheets",
      "Ledger-style tables",
      "Status chips",
      "A guilloche security-paper watermark",
      "Motion only where it means something, like charts drawing in",
      "Clear labels, visible focus, readable contrast and a table for every chart",
    ],
  },

  performance: [
    { title: "Fast page loads", body: "Pages load in tens of milliseconds in production." },
    { title: "Faster navigation", body: "Sign-in checks are verified on the server, without extra round trips to the authentication service." },
    { title: "Instant feedback", body: "A page frame appears immediately while data loads." },
  ],

  tech: [
    { group: "Frontend", items: ["Next.js (React)", "TypeScript", "Tailwind CSS"] },
    { group: "Backend", items: ["Supabase", "PostgreSQL with row-level security", "Edge Functions", "Storage", "Realtime"] },
    { group: "Charts", items: ["bklit chart kit", "visx"] },
    { group: "Hosting", items: ["Vercel"] },
  ],

  shots: {
    dashboard: shot("dashboard", "TARI Ethics dashboard with case totals, recent cases and status distribution", 1906, 937),
    portal: shot("complainant-portal", "Complainant page with two choices: file a complaint or track one with a Tracking Code and PIN", 1397, 777),
    intake: shot("intake-queue", "Intake queue listing new complaints awaiting triage, with filters", 1897, 932),
    register: shot("case-register", "A client organisation's case register with status, severity and investigator columns", 1895, 932),
    caseFile: shot("case-file", "A case file docket with source, severity, category, tabs and a private POC conversation", 1580, 763),
    allCases: shot("all-cases", "All cases, grouped into one case file per client organisation", 1900, 937),
    orgs: shot("organisations", "Client organisations with branded intake links and form actions", 1572, 852),
    investigators: shot("investigators", "Investigators register, TARI-wide or limited to one organisation", 1583, 851),
    pocs: shot("pocs", "Organisation POCs register and the create-POC form", 1582, 856),
    analytics: shot("analytics", "Analytics filters and key figures", 1587, 795),
    gallery: [
      shot("analytics-time", "Received and closed cases over time", 1516, 856, "Received vs closed over time"),
      shot("analytics-age", "Open cases by age and the reporting profile", 1580, 572, "Open cases by age · reporting profile"),
      shot("analytics-status", "Cases by status and by severity", 1578, 568, "Cases by status · severity"),
      shot("analytics-category", "Cases by category and by department", 1540, 848, "Cases by category · department"),
      shot("analytics-source", "Cases by source and email cases by organisation", 1565, 555, "Cases by source · email intake"),
      shot("analytics-orgs", "Status by organisation", 1512, 861, "Status by organisation"),
    ],
  },
};


const folioShot = (name: string, alt: string, w: number, h: number, caption?: string): Shot => ({ src: `/work/folio/${name}.webp`, alt, w, h, caption });

export const folio = {
  slug: "folio-os",
  number: "04",
  name: "Folio OS",
  tagline: "One operating system for an incubator's whole portfolio.",
  subtitle: "Portfolio health and investment intelligence",
  summary:
    "A single place to track, score and govern an incubator's startup portfolio, and each startup's investability. An early version, built for the investment team at FITT, IIT Delhi.",
  facts: [
    { label: "Built for", value: "Investment team at FITT, IIT Delhi" },
    { label: "Built by", value: "CODA" },
    { label: "Industry", value: "Startup incubation and deeptech investing" },
    { label: "Duration", value: "1 month" },
    { label: "Platform", value: "Web" },
  ],
  metrics: [
    { value: 10, suffix: "+", label: "Portfolio managers", note: "use it day to day" },
    { value: 40, suffix: "+", label: "Startups onboarded", note: "into one portfolio view" },
    { value: 10, suffix: "+", label: "Demo day connects", note: "made through the software" },
  ],

  overview:
    "Incubator teams were tracking startups through scattered Excel trackers, email threads and periodic review meetings. Financials, milestones, grant disbursements, mentor engagements and investor conversations each lived in a different place.",
  problems: [
    { title: "Late warning signs", body: "Risks like a short runway were only noticed in the next review meeting." },
    { title: "Inconsistent health checks", body: "Each person judged a startup's health differently, so scores could not be compared." },
    { title: "Unclear accountability", body: "It was not obvious who owned which startup between portfolio heads and managers." },
    { title: "Manual effort every cycle", body: "Every review meant chasing spreadsheets, emails and founders for the latest numbers." },
  ],

  design: {
    intro:
      "We mapped how an incubator actually operates, from collecting founder data, to monthly health reviews, to introducing startups to investors, and shaped it into one experience that changes with the role of the person using it: Admins, Portfolio Heads and Portfolio Managers.",
    deliverables: [
      { title: "Role and access model", body: "Who can see and do what, from admins down to portfolio managers." },
      { title: "Health and investibility scoring framework", body: "One consistent way to rate every startup." },
      { title: "UX workflows", body: "From founder submission to monthly review to investor introduction." },
      { title: "Design system", body: "A shared set of components so every screen feels like one product." },
    ],
  },

  build: {
    intro:
      "We developed a modular platform. Each part does one job, and together they cover the full portfolio cycle.",
    modules: [
      "Startup directory",
      "Health assessments",
      "Runway tracking",
      "Milestones",
      "Founder submissions",
      "Mentor Connect",
      "Demo Day pitching",
      "Live Sector Intelligence",
    ],
    features: [
      { title: "Portfolio directory with red-flag detection", body: "Every startup in one table: sector, stage, technology readiness, health, investibility grade, red flags and runway. Risks like short runway or overdue milestones are flagged automatically." },
      { title: "AI diagnostics and investibility engine", body: "Every startup is continuously scored on health and investibility, so the team sees changes as they happen." },
      { title: "FITT Tracker with Excel import and export", body: "Teams can start from the spreadsheets they already have, and take data back out whenever they need it." },
      { title: "Mentor Connect, Demo Day and investor pipeline", body: "Mentor requests, matches and sessions, and pitches to investors, tracked in the same place as the portfolio." },
      { title: "Sector Intelligence with live news feeds", body: "Market size, upcoming regulations, competitor news and funding opportunities for every sector the incubator invests in. Headlines refresh automatically." },
    ],
  },

  secure: {
    intro:
      "The first version ran on demo data in the browser. We moved it to a secured backend where access is enforced by the database itself, so permissions never depend on what the screen happens to show.",
    points: [
      { title: "Row-level security by role", body: "The database only returns the rows a person is allowed to see." },
      { title: "Invite-only staff authentication", body: "Staff join by invitation. There is no open sign-up." },
      { title: "Hashed, expiring founder links", body: "Founders update their data through secure links that expire, with no account to create." },
      { title: "Audit-ready activity logs", body: "Every action is recorded, ready for review." },
    ],
  },

  roles: [
    { role: "Admin", sees: "The full picture across every startup and every portfolio." },
    { role: "Portfolio Head", sees: "Only the ventures they head." },
    { role: "Portfolio Manager", sees: "Only the startups assigned to them." },
    { role: "Founder", sees: "Their own data request, through a secure link. No account needed." },
  ],

  outcome:
    "Folio OS gives the incubator a single source of truth for its portfolio. Every startup is continuously scored on health and investibility, and risks such as short runway, overdue milestones and pending data requests are flagged automatically. Review cycles shift from chasing spreadsheets to acting on live signals, and sector, regulatory and funding intelligence sits alongside the portfolio data.",

  tech: [
    { group: "Frontend", items: ["Next.js", "React"] },
    { group: "Backend", items: ["Supabase", "PostgreSQL with row-level security"] },
    { group: "Focus areas", items: ["Portfolio intelligence", "Incubator tech", "Deeptech investing", "Startup health scoring", "Role-based access", "Sector intelligence", "Investor connect"] },
  ],

  shots: {
    login: folioShot("login", "Folio OS sign-in page with a live preview of average health score and recent activity", 1800, 1028),
    directory: folioShot("directory", "Startup Directory with health score, investibility grade, red flags and runway for each startup, plus portfolio oversight and mentor activity", 1800, 1489),
    add: folioShot("add-startup", "Add Startup form with an Excel upload that auto-fills the details", 1800, 1489),
    sector: folioShot("sector-intel", "Sector Intelligence: market size, upcoming regulations and the latest headline for each sector", 1800, 1569),
  },
};


const swShot = (name: string, alt: string, w: number, h: number, caption?: string): Shot => ({ src: `/work/swastik/${name}.webp`, alt, w, h, caption });

export const swastik = {
  slug: "swastik-clinic-assistant",
  number: "05",
  name: "Swastik Clinic Assistant",
  short: "Swastik",
  tagline: "An AI assistant that answers patient questions instantly, so clinic staff don't have to.",
  subtitle: "AI patient query desk for a medical clinic",
  summary:
    "A chat assistant that answers a clinic's most repeated questions around the clock, only from the clinic's own verified information, and hands everything else straight to the front desk.",
  liveUrl: "https://swastikmedicalcenterchatbot.vercel.app",
  facts: [
    { label: "Built for", value: "Swastik Medical Centre, Vasundhara, Ghaziabad" },
    { label: "Built by", value: "CODA" },
    { label: "Industry", value: "Healthcare · OPD · patient flow automation" },
    { label: "Duration", value: "1 week" },
    { label: "Platform", value: "Web, mobile-first" },
  ],

  overview:
    "A large share of a clinic's front-desk time goes to the same few questions. They arrive by phone and WhatsApp, often outside working hours, and they pull staff away from the patients who are physically in the clinic.",
  questions: ["Which doctors consult here?", "What are the OPD timings?", "What's the fee?", "How do I book?"],
  problems: [
    { title: "Repetitive workload", body: "The same questions, answered again and again by the people who should be looking after patients." },
    { title: "Delayed answers", body: "Messages sent after hours or during a busy clinic waited for someone to be free." },
    { title: "Inconsistent information", body: "The answer depended on who happened to pick up the phone." },
  ],

  steps: [
    {
      key: "Design",
      headline: "Built around what patients actually ask.",
      body: "We mapped the most common patient queries and shaped a mobile-first conversational experience around them. Starter prompts cover the four things patients ask most, and WhatsApp and call buttons are always one tap away for anything the bot shouldn't handle.",
      deliverables: ["Query taxonomy", "Conversation UX", "Starter prompt flows", "Brand and interface design"],
    },
    {
      key: "Build",
      headline: "Answers only from the clinic's own information.",
      body: "A chat assistant that answers only from the clinic's own verified knowledge base: doctors, specialities, OPD timings, fees and booking steps. Responses stream in real time and are formatted for quick reading.",
      deliverables: ["Knowledge base structuring", "Grounded Q&A engine", "Streaming chat interface", "Handoff to WhatsApp or phone"],
    },
    {
      key: "Secure",
      headline: "Made for a setting where a wrong answer matters.",
      body: "In healthcare, wrong answers carry real consequences. The assistant is instructed not to guess, flags conflicting information instead of picking one, and keeps credentials on the server.",
      deliverables: ["Don't-make-it-up guardrails", "Conflict flagging on data discrepancies", "Emergency disclaimer (112)", "Server-side API key handling"],
    },
    {
      key: "Host",
      headline: "Works on any phone, with nothing to install.",
      body: "Deployed as a lightweight web app that works on any phone without installation, with no patient accounts and no stored health data.",
      deliverables: ["Next.js on Vercel", "Hosted LLM inference via API", "Responsive, mobile-first layout", "Single-file knowledge updates"],
    },
  ],

  starters: [
    { title: "Doctors and specialities", body: "Who consults at the clinic" },
    { title: "OPD timings", body: "When each doctor is available" },
    { title: "Consultation fees", body: "Charges for each consultation" },
    { title: "Book an appointment", body: "How to schedule a visit" },
  ],

  // the exchange shown in the screenshot, replayed
  chat: {
    question: "What are the timings of all the doctors in the clinic?",
    intro: "According to the information provided, the timings of the doctors in the clinic are as follows:",
    doctors: [
      { name: "Dr. Rahul Gupta", lines: ["Monday to Saturday: 10:00 AM – 1:00 PM", "Monday to Saturday: 6:00 PM – 8:00 PM", "Sunday: 10:00 AM – 12:00 PM", "Consultation fee: ₹700"] },
      { name: "Dr. Priya Gupta", lines: ["Monday to Saturday: 10:00 AM – 12:30 PM", "Consultation fee: ₹1,100 (website fee) or ₹1,200 (online booking catalog)"] },
    ],
    flag: "Please note that there is a conflict in the consultation fee for Dr. Priya Gupta, and it's recommended to confirm the current fee during booking.",
  },

  guardrails: [
    { title: "It does not guess", body: "If the answer is not in the clinic's information, it says so and points to the front desk." },
    { title: "It flags conflicts", body: "When two sources disagree, it shows both and asks the patient to confirm, instead of quietly choosing one." },
    { title: "It points to emergency care", body: "Every screen carries a reminder: AI responses may be inaccurate, and in an emergency call 112." },
    { title: "It keeps keys private", body: "Credentials stay on the server, never in the page." },
    { title: "It stores no health data", body: "There are no patient accounts and nothing about a patient is kept." },
  ],

  outcome:
    "Swastik Medical Centre now has a 24/7 first-line responder for its most repetitive patient queries. Patients get instant, consistent answers about doctors, timings and fees at any hour. Anything beyond the bot's scope goes straight to the clinic through WhatsApp or a call, which frees management staff to focus on patients in front of them. Updating the clinic's information is a single-file edit, so the assistant stays current without developer involvement.",
  gains: [
    { title: "Always on", body: "Answers at any hour, including when the clinic is closed." },
    { title: "Consistent", body: "Every patient gets the same, verified answer." },
    { title: "Staff freed up", body: "Management focus on patients in front of them." },
    { title: "Easy to keep current", body: "Updating the clinic's information is a single-file edit." },
  ],

  tech: [
    { group: "Build", items: ["Next.js", "Responsive, mobile-first layout"] },
    { group: "AI", items: ["Hosted LLM inference via API", "Knowledge-grounded answers", "Streaming responses"] },
    { group: "Hosting", items: ["Vercel"] },
    { group: "Focus areas", items: ["Healthcare AI", "Patient engagement", "Clinic automation", "Conversational UI", "WhatsApp handoff"] },
  ],

  shots: {
    landing: swShot("landing", "The Swastik Clinic Assistant home screen: a prompt box and four starter questions, with WhatsApp and Call clinic buttons", 1800, 1028),
    answer: swShot("answer", "The assistant answering a question about doctors' timings and flagging a conflict in one doctor's fee", 1800, 1028),
  },
};


const nkShot = (name: string, alt: string, w: number, h: number, caption?: string): Shot => ({ src: `/work/nikhil/${name}.webp`, alt, w, h, caption });

export const nikhil = {
  slug: "dr-nikhil-agarwal",
  number: "03",
  name: "Dr. Nikhil Agarwal",
  short: "Dr. Nikhil Agarwal",
  tagline: "A modern digital home for senior leaders, run without a developer.",
  subtitle: "Personal brand platform with a built-in CMS",
  summary:
    "A fast, elegant personal website for a senior academic and board member, with a content studio built into the same project, so he can publish press, articles and appointments himself in under a minute.",
  liveUrl: "https://www.drnikhilagarwal.com/",
  facts: [
    { label: "Built for", value: "Dr. Nikhil Agarwal, Managing Director, FITT, IIT Delhi, and Independent Director, Hindustan Aeronautics Limited" },
    { label: "Built by", value: "CODA" },
    { label: "Industry", value: "Academia, public sector and technology leadership" },
    { label: "Duration", value: "5 days" },
    { label: "Platform", value: "Web, mobile-first, light and dark themes" },
  ],

  overview:
    "Senior academics and board-level professionals are covered by the press, publish op-eds, speak at events and sit on boards. Their public record ends up scattered across newspaper links, LinkedIn posts and PDFs.",
  scattered: ["Newspaper links", "LinkedIn posts", "PDFs", "Op-eds elsewhere", "Event pages"],

  problem: {
    intro:
      "The traditional fix is a WordPress site, and it ages quickly. The result is a personal brand that goes stale just when it matters most, such as after a new appointment or a major interview.",
    issues: [
      { title: "Plugins that need constant care", body: "Every plugin needs updates and security patches, forever." },
      { title: "Themes that look dated", body: "The design ages, and stays that way until someone redoes it." },
      { title: "Slow on phones", body: "Heavy pages load slowly on the device most visitors use." },
      { title: "Hard to update", body: "Editing is difficult for someone who is not technical, so updates simply don't happen." },
    ],
  },

  steps: [
    {
      key: "Design",
      headline: "Editorial, restrained, and built around the name.",
      body: "We designed an identity that suits a leadership profile: a serif typeface for reading, one navy accent, generous whitespace, and the name as the hero. Every screen was planned for phones first, with light and dark themes.",
      deliverables: ["Brand and visual system", "Page architecture: Home, Press, Writing, About, Speaking, Contact", "Editorial typography system", "Light and dark themes"],
    },
    {
      key: "Build",
      headline: "A fast public site with a content studio inside it.",
      body: "We built a fast public website with a content studio embedded in the same project. The key feature is press coverage: paste a news link and the headline, publication, date, excerpt and picture fill in automatically. He can also write articles or link to op-eds published elsewhere.",
      deliverables: ["Next.js website with embedded Sanity Studio", "Paste-a-link press automation", "Article editor with scheduled publishing", "Press browser: filter by type, year, search", "Media kit and speaking page"],
    },
    {
      key: "Secure",
      headline: "Safe without ongoing maintenance.",
      body: "Fetching other sites is locked down against misuse, content changes are verified by signature, and each press piece is saved to the Internet Archive as a backup in case the original link disappears.",
      deliverables: ["Protected link-fetching pipeline", "Signed publish webhooks", "Spam-protected contact form", "Press backup via the Internet Archive"],
    },
    {
      key: "Host",
      headline: "No servers to patch, and nothing to pay for.",
      body: "Deployed on a serverless stack with no servers to patch. Changes made in the Studio reach the live site within seconds. The whole system runs on free tiers.",
      deliverables: ["Vercel hosting with instant content refresh", "SEO: sitemap, structured data, share previews", "iPhone share-sheet shortcut for adding press", "Accessible, mobile-first performance"],
    },
  ],

  // the paste-a-link flow, shown with an item from the live site
  paste: {
    link: "Paste any news link…",
    fields: [
      { label: "Headline", value: "HAL Appoints Dr. Nikhil Agarwal as Independent Director Effective 9 September 2026" },
      { label: "Publication", value: "PSU Connect" },
      { label: "Date", value: "9 September 2026" },
      { label: "Excerpt", value: "HAL has appointed Dr. Nikhil Agarwal as an Independent Director, adding his experience in innovation, entrepreneurship and technology to the company's leadership." },
      { label: "Picture", value: "Filled in from the article" },
    ],
  },

  pages: [
    { title: "Home", body: "The name as the hero, the press ticker, featured coverage and the latest writing." },
    { title: "Press", body: "Every mention in one browser: filter by type or year, or search." },
    { title: "Writing", body: "His own articles, plus op-eds published elsewhere, linked in the same place." },
    { title: "About", body: "His biography and the roles he holds." },
    { title: "Speaking", body: "An approved media kit and what he speaks about." },
    { title: "Contact", body: "A direct way to get in touch, protected from spam." },
  ],

  outcome:
    "Dr. Agarwal now has a personal brand platform that he fully controls. A new appointment, interview or op-ed becomes a published, well-presented entry in under a minute, either from a laptop or by sharing a link from his phone. No developer, plugin updates or hosting bills are involved. For visitors such as journalists, event organisers and board colleagues, everything is in one clean place: his biography, press coverage, writing, an approved media kit and a direct way to get in touch. The design stays sharp across devices and themes.",
  audience: ["Journalists", "Event organisers", "Board colleagues"],
  versus: [
    { us: "Faster pages", them: "Slow, plugin-heavy pages" },
    { us: "Better security", them: "Plugins that need constant patching" },
    { us: "A simpler editing experience", them: "A dashboard built for developers" },
    { us: "No maintenance work", them: "Updates, forever" },
  ],

  tech: [
    { group: "Website", items: ["Next.js"] },
    { group: "Content", items: ["Sanity CMS", "Embedded Sanity Studio", "Scheduled publishing"] },
    { group: "Hosting", items: ["Vercel", "Free tiers"] },
    { group: "Focus areas", items: ["Personal branding", "Headless CMS", "Executive brand", "Thought leadership", "Press automation", "Zero maintenance"] },
  ],

  shots: {
    hero: nkShot("hero", "The top of Dr. Nikhil Agarwal's website: his name in a large serif, his portrait, and a ticker of publications", 718, 445),
    site: nkShot("site", "The whole of the website on one page: hero, press ticker, featured coverage, writing, in the press, and contact", 718, 2048),
  },
};

const saShot = (name: string, alt: string, w: number, h: number): Shot => ({ src: `/work/stickaround/${name}.webp`, alt, w, h });

export const stickaround = {
  slug: "stickaround",
  number: "07",
  name: "StickAround",
  short: "StickAround",
  tagline: "Stick. Stay. Standout.",
  subtitle: "A brand for walls that speak",
  liveUrl: "https://www.amazon.in/stores/StickAround/page/70C3B8A2-A8E8-448F-BBB2-CAE01E1018E8?lp_asin=B0HLM7QVR6&store_ref=bl_ast_dp_brandlogo_sto&bl_grd_status=override",
  summary:
    "We built the identity for a wall-art brand that sells posters, frames and stickers: a bold logo system and a look that works on everything it prints.",
  facts: [
    { label: "Client", value: "Anmol Gupta, Founder of StickAround" },
    { label: "Year", value: "2026" },
    { label: "Services", value: "Brand identity, Logo system, Visual design" },
  ],
  brief:
    "StickAround sells wall art for people who care how their space looks: posters in many sizes, framed posters, and stickers of every kind. The range is wide, so the brand needed one strong identity that could hold it all together.",
  did: "We designed a bold, confident identity built around the tagline \"Stick. Stay. Standout.\" and gave it a visual language that works on a small sticker as well as a large framed print.",
  pillars: [
    { title: "Logo system", body: "Six logo concepts, from a clean wordmark to a taped monogram, a seal and a peel-off sticker, so the brand has a mark for every use." },
    { title: "Look and feel", body: "Heavy condensed type, wide-spaced labels, dashed measurement lines and a maroon, charcoal and tan palette." },
    { title: "Brand voice", body: "Playful, short and direct, for example \"Your walls called. They're bored.\"" },
  ],
  result: "One consistent brand across every product type, from the smallest sticker to the biggest poster.",
  closing: "Your wall. Your story.",
  shots: {
    logo: saShot("logo", "The StickAround logo, a maroon framed wordmark, between hanging posters", 2000, 400),
    hero: saShot("hero", "StickAround hero: Your walls called. They're bored.", 2000, 820),
    why: saShot("why", "Why we exist: blank walls are wasted space", 2000, 820),
    different: saShot("different", "What makes us different: not mass printed, curated", 2000, 820),
    standard: saShot("standard", "The StickAround standard: curated, crafted, meaningful", 2000, 820),
    story: saShot("story", "Your wall. Your story. Find the one that speaks to you", 2000, 820),
  },
};

const fpShot = (name: string, alt: string, w: number, h: number): Shot => ({ src: `/work/florapark/${name}.webp`, alt, w, h });

export const florapark = {
  slug: "florapark",
  number: "06",
  name: "FloraPark",
  short: "FloraPark",
  tagline: "Nurture Nature.",
  liveUrl: "https://www.amazon.in/stores/Florapark/page/5DF248C4-62D6-4E78-9B38-98DDDCDFE2E6?lp_asin=B0HFKPFJLV",
  subtitle: "Good seeds, and the knowledge to grow them",
  summary: "We gave a gardening brand a calm, premium identity built around quality seeds and helpful know-how for growing flowers and plants.",
  facts: [
    { label: "Client", value: "C.K Bhardwaj, Founder of FloraPark" },
    { label: "Year", value: "2026" },
    { label: "Services", value: "Brand identity, Visual design, Brand voice, Content" },
  ],
  brief:
    "FloraPark sells good quality seeds, flowering plants, pots, tools and soil care. But it does more than sell: it shares what it knows about flowers, plants and seeds, so people can grow with confidence. The brand needed an identity that showed both: products you can trust, and a guide you can learn from.",
  did: "We designed a botanical identity built around the line \"Nurture Nature\" and kept it calm, warm and helpful.",
  pillars: [
    { title: "Look and feel", body: "Deep forest green and warm cream with a touch of terracotta, an elegant serif for headlines, and soft arched frames that feel like garden windows." },
    { title: "Quality first", body: "Every seed and product shown clean and uncluttered, with soft shadows and plenty of space, so quality is clear at a glance." },
    { title: "Knowledge built in", body: "A friendly, encouraging voice with room for growing tips, seed guides and plant care, for example \"Every garden starts small.\" and \"From seed to bloom.\"" },
    { title: "Brand story", body: "Five short chapters covering who FloraPark is, what it believes and why it is different, ending with \"Let's grow together.\"" },
  ],
  result: "One clear brand that people trust for quality seeds and come back to for advice.",
  closing: "Every garden starts small.",
  shots: {
    logo: fpShot("logo", "The FloraPark logo, a script wordmark with three leaves, between hanging plants", 2000, 400),
    plants: fpShot("plants", "Collection 01: Plants for every corner", 2000, 2000),
    seeds: fpShot("seeds", "Collection 06: Germination seeds, in FloraPark seed packets", 2000, 2000),
    pots: fpShot("pots", "Collection 02: Pots and planters", 2000, 1000),
    compost: fpShot("compost", "Collection 03: Vermicompost and manure, with a 100% organic seal", 2000, 1000),
    tools: fpShot("tools", "Collection 04: Tools and accessories", 2000, 1000),
    stands: fpShot("stands", "Collection 05: Metal stands and pots", 2000, 1000),
  },
};

const cpShot = (name: string, alt: string, w: number, h: number): Shot => ({ src: `/work/compliance/${name}.webp`, alt, w, h });

export const compliance = {
  slug: "tari-compliance",
  number: "02",
  name: "TARI Compliance",
  short: "TARI Compliance",
  subtitle: "Multi-tenant compliance testing and certification",
  tagline: "Test, certify and track employee policy compliance across the enterprise.",
  summary:
    "A centralized platform to test, certify and track employee policy compliance across the enterprise, for large and distributed workforces and many business units.",
  facts: [
    { label: "Client", value: "[ ] Client name" },
    { label: "Industry", value: "Corporate compliance and HR-tech" },
    { label: "Duration", value: "[ ] months" },
    { label: "Platform", value: "ComplianceTech" },
  ],
  problem: [
    "Enterprises with large, distributed and often non-digital-first workforces struggled to verify whether employees actually understood corporate policies. Testing was manual, paper-based or spreadsheet-driven, with no way to prevent repeat questions on retakes, no access route for employees without company email, and no single system to certify, analyze or report compliance across multiple business units.",
    "This resulted in inconsistent policy adoption, no audit trail, and poor visibility into workforce-wide compliance readiness, especially across multi-tenant, multi-language teams.",
  ],
  steps: [
    {
      key: "Design",
      headline: "One architecture for every tenant.",
      body: "Defined the multi-tenant architecture, role hierarchy and assessment workflows to unify policy testing, certification and analytics into a single platform.",
      deliverables: ["System architecture", "Role-based UX workflows", "Database schema design", "Tenant isolation model"],
    },
    {
      key: "Build",
      headline: "A modular assessment platform.",
      body: "Developed a modular assessment platform covering randomized testing, question deduplication, certificate generation, HR analytics and multilingual delivery, across a three-tier role system: super admin, client admin and employee.",
      deliverables: ["Question deduplication engine", "Session lifecycle management", "Automated PDF certification", "Analytics engine", "Multilingual content pipeline"],
    },
    {
      key: "Secure",
      headline: "Access control at every layer.",
      body: "Embedded access control at every layer with JWT-based role isolation, single-use expiring login tokens, and strict tenant-level data separation.",
      deliverables: ["JWT custom-claims auth", "Role-based access control", "Single-use token login", "Tenant data isolation"],
    },
    {
      key: "Host",
      headline: "Serverless, built to scale.",
      body: "Deployed on scalable serverless infrastructure for cost-efficient, real-time assessment delivery at scale.",
      deliverables: ["Supabase cloud hosting", "Serverless edge functions", "Performance optimization", "Uptime monitoring"],
    },
  ],
  roles: [
    {
      role: "Super admin",
      line: "The whole platform in one view",
      body: "See every client, user and quiz session, manage the question bank and set the platform-wide defaults.",
      shots: ["overview", "clients", "questions", "analytics", "settings"],
    },
    {
      role: "Client admin",
      line: "Each organisation runs its own",
      body: "A live compliance dashboard for the organisation, user management with bulk CSV import, and monitoring of every test session.",
      shots: ["dashboard", "users", "import", "sessions"],
    },
    {
      role: "Employee",
      line: "Simple for every employee",
      body: "A personal training overview, the policy tests to take, and the way back to where they left off.",
      shots: ["employee", "tests"],
    },
  ],
  outcome:
    "TARI delivered a single platform for enterprise-wide compliance testing and certification. Organizations gained real-time HR analytics, frictionless access for non-email workforces via WhatsApp login, and zero-latency multilingual assessments, while cutting per-tenant onboarding effort and infrastructure cost.",
  outcomes: ["Real-time HR analytics", "Zero-latency multilingual assessments", "Lower onboarding effort and cost per tenant"],
  closing: "Need compliance your whole workforce can complete?",
  shots: {
    overview: cpShot("overview", "Platform overview for the super admin: clients, admins, workforce, live sessions, questions, policies and recent organisations", 1617, 852),
    clients: cpShot("clients", "The list of client organisations, with plan, users and status, and actions to view or suspend", 1617, 853),
    questions: cpShot("questions", "The question bank, with policy, category, answer, status and actions for each question", 1620, 861),
    analytics: cpShot("analytics", "Platform analytics: total clients and users, session outcomes and a monthly session trend", 1613, 861),
    settings: cpShot("settings", "Platform settings: the quiz engine defaults for pass threshold, questions per session and session expiry", 1617, 857),
    dashboard: cpShot("dashboard", "The client dashboard: employees, managers, live sessions, completion, certificates and policy completion", 1618, 856),
    users: cpShot("users", "User management for a client: total, active, invited and suspended users, with roles and status", 1616, 860),
    import: cpShot("import", "Bulk user import: upload a CSV, with the expected columns and the invite flow explained", 1617, 847),
    sessions: cpShot("sessions", "Session monitoring: progress, score and status for every employee test, with filters and a reset action", 1621, 857),
    employee: cpShot("employee", "The employee dashboard: assigned, completed and in-progress policies, certificates and quick actions", 1617, 857),
    tests: cpShot("tests", "The employee's policy tests: continue where they left off, and start the tests not yet taken", 1617, 863),
  },
};
