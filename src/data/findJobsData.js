// budget = max budget in USD (hourly jobs: estimated total)
// postedHours = hours since posted (used for "Newest")
export const jobs = [
  { id: 1, title: "React dashboard for fintech", client: "Orbit Labs", match: 92, type: "fixed", price: "Fixed • $800–$1,200", budget: 1200, level: "intermediate", paymentVerified: true, topRated: true, tags: ["React", "Tailwind", "REST API"], proposals: 12, posted: "2h ago", postedHours: 2, connects: 6 },
  { id: 2, title: "Brand identity for edtech app", client: "Kite Studio", match: 88, type: "fixed", price: "Fixed • $500", budget: 500, level: "entry", paymentVerified: true, topRated: false, tags: ["Figma", "Branding", "Logo"], proposals: 7, posted: "5h ago", postedHours: 5, connects: 6 },
  { id: 3, title: "Landing page + CMS setup", client: "Northwind Co.", match: 81, type: "hourly", price: "Hourly • $18–$25/hr", budget: 1000, level: "intermediate", paymentVerified: true, topRated: false, tags: ["Next.js", "Strapi"], proposals: 19, posted: "1d ago", postedHours: 24, connects: 6 },
  { id: 4, title: "Mobile app UI kit (iOS + Android)", client: "Orbit Labs", match: 79, type: "fixed", price: "Fixed • $1,500–$2,500", budget: 2500, level: "expert", paymentVerified: true, topRated: true, tags: ["Figma", "UI Kit", "Mobile"], proposals: 9, posted: "3h ago", postedHours: 3, connects: 8 },
  { id: 5, title: "Node.js REST API for e-learning platform", client: "LearnLoop", match: 76, type: "hourly", price: "Hourly • $20–$30/hr", budget: 1500, level: "expert", paymentVerified: false, topRated: false, tags: ["Node.js", "Express", "MongoDB"], proposals: 15, posted: "8h ago", postedHours: 8, connects: 6 },
  { id: 6, title: "Fix responsive bugs on marketing site", client: "PixelForge", match: 72, type: "fixed", price: "Fixed • $120", budget: 120, level: "entry", paymentVerified: false, topRated: false, tags: ["HTML", "CSS", "JavaScript"], proposals: 24, posted: "2d ago", postedHours: 48, connects: 4 },
  { id: 7, title: "Full-stack marketplace MVP", client: "Bluewave Ventures", match: 70, type: "fixed", price: "Fixed • $3,500–$5,000", budget: 5000, level: "expert", paymentVerified: true, topRated: true, tags: ["React", "Node.js", "PostgreSQL"], proposals: 6, posted: "1h ago", postedHours: 1, connects: 10 },
  { id: 8, title: "Social media graphics pack", client: "Kite Studio", match: 66, type: "hourly", price: "Hourly • $10–$15/hr", budget: 400, level: "entry", paymentVerified: true, topRated: false, tags: ["Canva", "Photoshop"], proposals: 31, posted: "3d ago", postedHours: 72, connects: 4 },
];

export const MAX_BUDGET = 5000;

export const sortTabs = [
  { key: "all", label: "All" },
  { key: "best", label: "Best match" },
  { key: "newest", label: "Newest" },
  { key: "budget", label: "Highest budget" },
];
