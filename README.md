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


## Server (Express + MongoDB)

    cd server
    npm install
    Copy-Item .env.example .env    # then fill in your own values
    npm run dev                    # http://localhost:5000/api/health

The website reads the server address from `VITE_API_URL` in a root `.env` file (copy `.env.example`).
Never commit a `.env` file. Values starting with `VITE_` are visible in the browser, so never put a secret there.
