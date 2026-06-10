// All site copy lives here — edit this file, not the components.
// Confidentiality rule: employer/client products are anonymized by domain.
// No company names, client names, internal hostnames, or infrastructure identifiers.

export const site = {
  name: "Nazhif Setya Nugroho",
  role: "Software Engineer — AI-Leveraged Product Development",
  tagline:
    "I build and operate production systems end-to-end — from schema design to deployment — with AI agents as part of my everyday workflow.",
  location: "Indonesia (UTC+7)",
  availability: "Open to remote contract work",
  github: "https://github.com/nazhifsetya27",
  email: "nazhif.nugroho@gmail.com",
  linkedin: "https://www.linkedin.com/in/nazhif-setya-nugroho",
}

export type CaseStudy = {
  slug: string
  title: string
  subtitle: string
  public: boolean
  link?: string
  role: string
  stack: string[]
  problem: string
  built: string[]
  outcome: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "nemoris",
    title: "NEMORIS — WhatsApp-native AI memory assistant",
    subtitle:
      "Personal product, live in production. Message it like a person; it remembers and reminds.",
    public: true,
    link: "https://nemoris.id",
    role: "Solo founder & engineer",
    stack: ["TypeScript", "Node.js", "PostgreSQL + pgvector", "Redis", "Next.js"],
    problem:
      "Chat assistants forget. I wanted a WhatsApp assistant with durable temporal memory — safe enough to expose to real users on a channel full of injection attempts.",
    built: [
      "Temporal memory on pgvector: facts supersede rather than overwrite; the app's DB role has no DELETE at all.",
      "42/42 prompt-injection test gate before launch — zero unauthorized tool calls.",
      "Recurring reminders (RFC-5545 RRULE) with exactly-once delivery.",
      "Read-only dashboard behind WhatsApp-OTP login, row-level security fail-closed. Hardened VPS, backups with a proven restore drill.",
    ],
    outcome:
      "Live with real users at ~$0.0015 per message. A new capability is a plugin folder, not a rewrite.",
  },
  {
    slug: "parental-control",
    title: "Parental-control & child-safety platform",
    subtitle:
      "B2C Android suite for parents to monitor and protect their children online. Anonymized client work.",
    public: false,
    role: "Backend engineer — API, event timeline, AI-classifier integration",
    stack: ["Go", "PostgreSQL", "Cassandra", "Kubernetes", "Flutter (contrib)"],
    problem:
      "Parents need visibility into what their kids see — without the platform becoming a surveillance data lake.",
    built: [
      "Per-device event timeline on Cassandra, with update-in-place semantics to absorb duplicate client events.",
      "Rules engine in Go + PostgreSQL: blocklist → category lookup → per-device rules → block / warn / allow.",
      "AI chat classification (bullying, gambling, scams, sexual content): flagged messages persist with context — neutral traffic is dropped entirely.",
      "Payment-gateway pre-order funnel with tokenized WhatsApp onboarding.",
    ],
    outcome:
      "Flagship product with a live payment funnel; classifier-gated persistence keeps storage costs and privacy exposure low.",
  },
  {
    slug: "background-check",
    title: "Employee background-check SaaS",
    subtitle:
      "B2B two-portal platform for HR teams to run credit & background checks. Anonymized client work.",
    public: false,
    role: "Backend engineer — core API, integrations, data model",
    stack: ["Node.js", "Express", "Sequelize", "PostgreSQL", "Redis", "Vault"],
    problem:
      "HR departments needed self-serve background checks backed by the national credit bureau — with strict separation between operator and customer.",
    built: [
      "Two-portal architecture: operator side (clients, billing, audit) and HR side (report enquiry, workforce, bureau tickets).",
      "Report-enquiry flow around the national credit-bureau pipeline — the data pull is the product.",
      "RBAC permission chains on every route; JWT auth; secrets in Vault.",
      "Soft-delete audit columns and schema-doc sync rules enforced on every migration.",
    ],
    outcome:
      "Core enquiry and workforce flows shipped through pre-launch sprints; strict conventions keep the multi-module codebase navigable.",
  },
]

export const approach = {
  title: "How I work",
  body: [
    "AI agents are part of my standard workflow — paired with the discipline that keeps them safe in production: migration trackers updated every session, exit gates per phase, security test suites before launch, and backups that have actually been restored. That combination is how one engineer ships a hardened multi-user product in days.",
  ],
}
