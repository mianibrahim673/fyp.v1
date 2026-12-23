# fyp.v1 – SkillNexus.ai front end

React + Vite.

Screens:
1. Freelancer Dashboard – `/dashboard` (`src/pages/FreelancerDashboard.jsx`)
2. Find Jobs – `/find-jobs` (`src/pages/FindJobs.jsx`)

    npm install
    npm run dev          # http://localhost:5173
    npm run build
    npm run ship -- "message"   # build + commit + push

Add a screen: create `src/pages/<ScreenName>.jsx`, add a `<Route>` in `src/App.jsx`.
