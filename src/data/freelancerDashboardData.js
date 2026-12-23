export const freelancer = {
  name: "Amina Khalid",
  firstName: "Amina",
  initials: "AK",
  role: "Freelancer",
};

export const stats = [
  { label: "Connects", value: "42", tone: "amber" },
  { label: "Active Contracts", value: "3", tone: "dark" },
  { label: "Earnings (30d)", value: "$1,240", tone: "green" },
  { label: "Success Score", value: "96%", tone: "blue" },
];

export const contracts = [
  { letter: "L", color: "dark", title: "Landing page redesign", meta: "Northwind • Milestone 2 of 3", progress: 66, amount: "$450" },
  { letter: "M", color: "blue", title: "Mobile app UI kit", meta: "Orbit Labs • Milestone 1 of 2", progress: 40, amount: "$300" },
  { letter: "B", color: "dark", title: "Brand style guide", meta: "Kite Studio • Final review", progress: 90, amount: "$520" },
];

export const earnings = [
  { day: "Mon", value: 38 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 30 },
  { day: "Thu", value: 68 },
  { day: "Fri", value: 78 },
  { day: "Sat", value: 100, highlight: true },
  { day: "Sun", value: 58 },
];

export const recommendedJobs = [
  { id: 1, title: "React dashboard for fintech", client: "Orbit Labs", match: 92, price: "Fixed • $800–$1,200", tags: ["React", "Tailwind", "REST API"], proposals: 12, posted: "2h ago", connects: 6 },
  { id: 2, title: "Brand identity for edtech app", client: "Kite Studio", match: 88, price: "Fixed • $500", tags: ["Figma", "Branding", "Logo"], proposals: 7, posted: "5h ago", connects: 6 },
  { id: 3, title: "Landing page + CMS setup", client: "Northwind Co.", match: 81, price: "Hourly • $18–$25/hr", tags: ["Next.js", "Strapi"], proposals: 19, posted: "1d ago", connects: 6 },
];
