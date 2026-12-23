import { jobs } from "./findJobsData.js";

export const CONNECTS_BALANCE = 42;

const levelLabel = { entry: "Entry level", intermediate: "Intermediate level", expert: "Expert level" };

// Extra details for specific jobs (keyed by job id). Anything missing falls back to defaults below.
const extra = {
  1: {
    category: "WEB DEVELOPMENT",
    heroTitle: "React dashboard for a fintech startup",
    delivery: "3 weeks",
    defaultBid: "$1,000",
    requirements: ["Required: React 18, TypeScript, REST APIs.", "Escrow protects every payment on SkillNexus."],
    milestones: [
      { title: "Dashboard UI", amount: 300, duration: "1 week" },
      { title: "API integration", amount: 500, duration: "1 week" },
      { title: "Testing & handoff", amount: 300, duration: "1 week" },
    ],
  },
  2: { category: "DESIGN", delivery: "2 weeks", defaultBid: "$500" },
  3: { category: "WEB DEVELOPMENT", delivery: "4 weeks", defaultBid: "$22" },
};

const clients = {
  "Orbit Labs": { initials: "OL", rating: 4.9, jobsPosted: 23 },
  "Kite Studio": { initials: "KS", rating: 4.8, jobsPosted: 15 },
  "Northwind Co.": { initials: "NW", rating: 4.7, jobsPosted: 31 },
};

function initialsOf(name) {
  return name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export function getJobDetails(id) {
  const job = jobs.find((j) => String(j.id) === String(id));
  if (!job) return null;

  const e = extra[job.id] || {};
  const [kind, amount] = job.price.split(" • ");
  const priceLine = kind === "Fixed" ? `${amount} fixed price` : `${amount} hourly rate`;

  const round = (n) => Math.round(n / 10) * 10;
  const milestones = e.milestones || [
    { title: "Planning & setup", amount: round(job.budget * 0.25), duration: "1 week" },
    { title: "Core development", amount: round(job.budget * 0.5), duration: "2 weeks" },
    { title: "Testing & handoff", amount: round(job.budget * 0.25), duration: "1 week" },
  ];

  const client = clients[job.client] || { initials: initialsOf(job.client), rating: 4.6, jobsPosted: 8 };

  return {
    ...job,
    category: e.category || "FREELANCE PROJECT",
    heroTitle: e.heroTitle || job.title,
    priceLine,
    delivery: e.delivery || "2 weeks",
    levelText: levelLabel[job.level],
    defaultBid: e.defaultBid || `$${job.budget.toLocaleString()}`,
    requirements: e.requirements || [`Required: ${job.tags.join(", ")}.`, "Escrow protects every payment on SkillNexus."],
    milestones,
    client: { name: job.client, ...client },
  };
}
