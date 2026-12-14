/**
 * Every piece of editable copy on the site lives here.
 * Change your details in this file and all five pages follow.
 */

export const profile = {
  name: "Dhruv Chaudhari",
  wordmark: "Dhruv",
  surname: "Chaudhari",
  kicker: "Computer Science",
  role: "Computer Science Student",
  discipline: "Full-Stack Developer\n& Software Engineer",
  intro:
    "Hi, I'm Dhruv. I'm a Computer Science student at the University of Saskatchewan with a minor in Mathematics. I build software that works for real people, bridging complex backend logic and interfaces people can actually use. My focus is reliability and scale, whether that means RESTful APIs, CI/CD pipelines, or a test suite that catches things before users do.",
  location: "Saskatoon, Saskatchewan",
  email: "dhruvchaudhari51659@gmail.com",
  github: "https://github.com/DcGitLoom",
  linkedin: "https://www.linkedin.com/in/dhruv-chaudhari-b999192a4",
  resume: "/dhruv-chaudhari-resume.pdf",
  /** Cropped 5:6 and graded toward the palette; see the About portrait frame. */
  photo: "/dhruv-portrait.webp",
  about: {
    lead: "I am Dhruv Chaudhari, an aspiring developer.",
    body: "I like building things that people actually use, and I care about the parts that keep them standing: clean APIs, containers that come up first try, and tests that fail for the right reason.",
    curiosity: "Curiosity.",
    tail: "I enjoy breaking problems down, trying the bolder approach, and pushing past the version that merely works. Whether it is a new stack, a service under load, or a test suite that finally catches the bug first.",
  },
  available: true,
  availableLabel: "Open to new-grad & internship roles",
} as const;

export const toolbelt = [
  "JavaScript", "Python", "Java", "C", "React", "Node.js",
  "Express", "MySQL", "MongoDB", "Docker", "Vitest", "Git",
];

/** Home page "what I do" grid. */
export const disciplines = [
  {
    title: "Full-Stack Web Development",
    blurb: "End-to-end applications on the MERN and SERN stacks: React on the front, Node and Express behind it, SQL or Mongo underneath.",
    tags: ["React", "Node.js", "Express"],
    glyph: "stack" as const,
  },
  {
    title: "REST API Design",
    blurb: "CRUD endpoints structured around MVC, so the routing, data access, and business logic stay in separate places.",
    tags: ["REST", "MVC", "MySQL"],
    glyph: "server" as const,
  },
  {
    title: "Testing & QA",
    blurb: "Unit, integration, end-to-end, and coverage tests written test-first, plus load and stress runs to see what actually breaks.",
    tags: ["Vitest", "TDD", "E2E"],
    glyph: "graph" as const,
  },
  {
    title: "Docker & CI/CD",
    blurb: "Containerised services and pipelines that build, test, and deploy without anyone running steps by hand.",
    tags: ["Docker", "CI/CD"],
    glyph: "cloud" as const,
  },
  {
    title: "Agile Delivery",
    blurb: "Scrum on real teams, one of them thirteen people delivering across five incremental milestones.",
    tags: ["Scrum", "Agile"],
    glyph: "branch" as const,
  },
  {
    title: "IT Support & Troubleshooting",
    blurb: "A year on a service desk diagnosing hardware, software, and network faults, and documenting the fixes so they scale.",
    tags: ["Support", "Ticketing"],
    glyph: "spark" as const,
  },
  {
    title: "Networking & Infrastructure",
    blurb: "Currently building an enterprise network from a two-switch pair up through VLANs, OSPF routing, firewalls, and VoIP, working toward the CCNA.",
    tags: ["VLANs & OSPF", "pfSense", "CCNA"],
    glyph: "grid" as const,
    href: "#whats-next",
  },
];

export const stats = [
  { value: "3", label: "Full-stack apps built" },
  { value: "1 yr", label: "IT support internship at eHealth" },
  { value: "13", label: "Person Agile team on PCubed" },
  { value: "5", label: "Incremental milestones delivered" },
];

/** Internship and university roles — the work most relevant to engineering. */
export const experience = [
  {
    role: "Service Desk Analyst",
    org: "eHealth Saskatchewan · Internship",
    period: "May 2024 – Apr 2025",
    summary:
      "A year-long professional internship providing frontline technical support across the provincial health IT system.",
    points: [
      "Diagnosed and resolved hardware, software, and network faults, keeping disruption to clinical workflow minimal.",
      "Documented incidents and their solutions in the ticketing system, building a knowledge base others could work from.",
      "Escalated and resolved complex issues with cross-functional IT teams.",
    ],
    stack: ["Troubleshooting", "Ticketing", "Documentation"],
  },
  {
    role: "Grader, Math 110",
    org: "University of Saskatchewan · Contract",
    period: "Jan 2024 – Apr 2024",
    summary:
      "Marked assignments and exams for a first-year mathematics course.",
    points: [
      "Evaluated student work for fairness and accuracy, and fed patterns in the mistakes back to instructors.",
      "Maintained grade records and handled course materials under academic confidentiality.",
    ],
    stack: ["Mathematics", "Assessment"],
  },
];

/** Side hustles: part-time work held alongside full-time study. */
export const otherExperience = [
  {
    role: "Customer Service Representative",
    org: "Walmart",
    period: "May 2026 – Present",
    summary: "Front-line customer service and checkout support in a high-volume retail store.",
    points: [
      "Resolves customer concerns and product questions on the sales floor and at checkout.",
      "Processes transactions, returns, and exchanges accurately under time pressure.",
      "Coordinates with teammates to keep lines moving through peak hours.",
    ],
  },
  {
    role: "Server",
    org: "Olive Garden",
    period: "Sep 2025 – Mar 2026",
    summary: "Ran sections of a fast-paced dining room through peak service.",
    points: [
      "Listened to what guests wanted and made menu recommendations that fit their tastes.",
      "Kept orders and payments accurate across busy shifts.",
      "Made sure every guest felt welcomed and looked after.",
    ],
  },
  {
    role: "Sales Associate",
    org: "Cabela's",
    period: "Oct 2023 – Mar 2024",
    summary: "Advised customers on merchandise on a busy retail floor.",
    points: [
      "Provided product information and helped customers choose between options.",
      "Processed sales, returns, and exchanges accurately.",
      "Backed up teammates through peak hours to keep the floor running.",
    ],
  },
  {
    role: "Convocation Usher",
    org: "University of Saskatchewan · On-call",
    period: "Jul 2023 – Apr 2024",
    summary: "Managed seating logistics and guest flow at formal university ceremonies.",
    points: [
      "Guided guests, graduates, and faculty to their seating areas and ran a smooth check-in.",
      "Optimised seating layout for capacity and comfort.",
      "Worked with event staff to keep each ceremony moving to schedule.",
    ],
  },
  {
    role: "Sales Representative",
    org: "Petro-Canada Lubricants",
    period: "Mar 2022 – Jul 2023",
    summary: "Handled purchases, payments, and enquiries on a permanent part-time basis.",
    points: [
      "Gave customers accurate information on products, pricing, and services.",
      "Processed transactions and balanced daily sales.",
      "Built repeat relationships with regular customers.",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Computer Science",
    org: "University of Saskatchewan",
    period: "Jan 2022 – Dec 2026",
    detail: "Minor in Mathematics. Graduating December 2026. Software engineering coursework (CMPT 371) produced the PCubed team project.",
  },
];

export const projects = [
  {
    name: "HealthData Sentinel",
    images: ["/sentinel-1.webp", "/sentinel-2.webp", "/sentinel-3.webp", "/sentinel-4.webp"],
    tagline: "A health data quality monitor that scores multi-source data against CIHI's Information Quality Framework and reports what is wrong in plain language.",
    stack: ["Python", "Streamlit", "DuckDB", "pandas", "Plotly"],
    highlights: [
      "20 executable checks mapped to CIHI's five quality dimensions, weighted by consequence rather than counted flat",
      "19 annotated SQL queries covering anti-joins, window functions, and CTEs, written to be read as much as run",
      "Control charts and z-scores that flag unusual months, with a seasonal view to test the chart's own assumptions",
      "An error-injection toggle that corrupts a copy of the data so the checks can be watched catching it live",
      "One-button PDF reporting that pairs every finding with a recommended action",
    ],
    href: "https://github.com/DcGitLoom/healthdata-sentinel",
    year: "2026",
    featured: true,
  },
  {
    name: "UPC Finder",
    tagline: "Photograph an unlabelled product on a retail floor and get its barcode back, replacing a manual lookup that interrupted two people for every item.",
    stack: ["Next.js", "TypeScript", "Gemini", "Claude", "Zod", "Upstash Redis"],
    highlights: [
      "The model never produces the code: it reads brand, name and size only, and the code itself comes from a product database",
      "Every candidate is GS1 check-digit validated and has to match on brand, name and size before it is shown; a partial match returns a shortlist and a failed match returns nothing rather than a guess",
      "Rejects 14-digit case and pallet codes as not shelf items, and 8-digit codes because EAN-8 and UPC-E validate differently",
      "Gemini primary with a Claude fallback behind one provider interface, plus per-session rate limiting and a daily call cap",
      "Produce resolved from the official IFPS PLU list, with unit tests, Playwright runs at 360px, and a 30-photo accuracy evaluation",
    ],
    href: "https://github.com/DcGitLoom/UPC-Finder",
    year: "2026",
    featured: true,
  },
  {
    name: "PCubed",
    images: ["/pcubed-1.webp", "/pcubed-2.webp", "/pcubed-3.webp", "/pcubed-4.webp"],
    tagline: "A full-stack replacement for a legacy archaeological database, delivered by a 13-person Agile team.",
    stack: ["React", "Node.js", "Express", "MySQL", "Docker", "Vitest"],
    highlights: [
      "Built the RESTful CRUD endpoints for artifact and site data",
      "Wrote unit, integration, end-to-end, and coverage tests test-first",
      "Set up Docker containerisation and the CI/CD pipeline",
      "Ran load, stress, and UX testing to check behaviour under real conditions",
    ],
    href: "https://github.com/UniversityOfSaskatchewanCMPT371/term-project-2024-team-4",
    year: "2024",
    featured: true,
  },
  {
    name: "Discussion Board",
    images: [
      "/discussion-board-1.webp", "/discussion-board-2.webp",
      "/discussion-board-3.webp", "/discussion-board-4.webp",
    ],
    tagline: "A Dockerised Q&A platform where developers ask programming questions inside topic-based channels.",
    stack: ["React", "Node.js", "Express", "MySQL", "Docker"],
    highlights: [
      "Threaded replies, code screenshot uploads, and like/dislike voting",
      "Bookmarking so users can return to channels and questions",
      "Admin dashboard for managing users and channels",
      "Whole stack comes up with a single docker compose up, with no manual setup",
    ],
    href: "https://github.com/DcGitLoom/Discussion-Board",
    year: "2025",
    featured: true,
  },
  {
    name: "Doc-Directory",
    tagline: "A platform that simplifies finding, filtering, and booking appointments with healthcare professionals.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    highlights: [
      "Search and filter practitioners, then book directly",
      "Built on the MERN stack following Agile web development practice",
    ],
    href: "https://git.cs.usask.ca/gmj287/370-project",
    year: "2024",
    featured: true,
  },
  {
    name: "Interactive DSA Lab",
    images: ["/dsalab-1.webp", "/dsalab-2.webp", "/dsalab-3.webp", "/dsalab-4.webp"],
    tagline: "Data structures and algorithms implemented from scratch, then animated, tested, and benchmarked against the standard library.",
    stack: ["Python", "Streamlit", "pytest"],
    highlights: [
      "Every structure built by hand: raw ctypes-backed arrays, real linked-list nodes, hash tables with their own probing",
      "1,275 tests aimed at the awkward cases, all five red-black rules re-checked after every operation in a 2,000-op run",
      "A benchmark harness that fits measured timings to complexity curves instead of asserting them",
      "A counterexample finder that searches for, and finds, the classic case where greedy beats correct",
    ],
    href: "https://github.com/DcGitLoom/Interactive-DSA-lab",
    year: "2026",
    featured: true,
  },
];

/**
 * Work that is not a finished project yet: something under active build, and
 * something still at the pitch stage. Kept separate from `projects` so the
 * portfolio's proven work doesn't get diluted with in-progress or concept-only
 * entries.
 */
export const ideas = [
  {
    name: "Enterprise Network Lab",
    status: "In progress",
    tagline:
      "An eight-week, self-directed lab rebuilding an enterprise network from a two-PC switched pair up through VLANs, OSPF, firewalls, VoIP, and monitoring, working toward the CCNA.",
    stack: ["Packet Tracer", "VLANs & OSPF", "pfSense", "FreePBX", "Ansible"],
    href: "https://github.com/DcGitLoom/enterprise-network-lab",
    linkLabel: "View repository",
  },
  {
    name: "EcoFit",
    status: "Concept",
    tagline:
      "A coin-sized air-quality sensor that clips onto a fitness band and fuses AQI with heart rate and strain, so a wildfire-smoke spike shows up next to your workout instead of in a separate app.",
    stack: ["Hardware", "nRF52832", "BLE 5.0", "Product design"],
    href: "/ecofit-pitch.pdf",
    linkLabel: "View pitch deck",
  },
];

export const socials = [
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" as const },
  { label: "GitHub", href: profile.github, icon: "github" as const },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin" as const },
  { label: "Resume", href: profile.resume, icon: "doc" as const },
];
