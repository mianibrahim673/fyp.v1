import { execSync } from "node:child_process";

const msg = process.argv.slice(2).join(" ") || "update";
const run = (cmd) => execSync(cmd, { stdio: "inherit" });

run("npm run build"); // stops here if the build is broken
run("git add .");
try { run(`git commit -m "${msg}"`); } catch { console.log("Nothing new to commit."); }
run("git push");
console.log("\nPushed. Vercel is deploying now.");
