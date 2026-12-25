# SkillLoop (working name)

A web platform that joins e-learning, skill exchange and freelancing.

- `server`: Node.js, Express and MongoDB (Mongoose)
- `web`: React with Vite

## What you need

- Node.js LTS (20.19 or newer)
- Git
- A MongoDB database, either installed locally or on MongoDB Atlas

## Run the server

```powershell
cd server
npm install
Copy-Item .env.example .env
npm run dev
```

Before `npm run dev`, open `server/.env` and fill in your own values.
Check it at http://localhost:5000/api/health

## Run the website

In a second terminal:

```powershell
cd web
npm install
Copy-Item .env.example .env
npm run dev
```

Open http://localhost:5173. The home page shows whether the server answers.

## Settings

| File | Name | Meaning |
| --- | --- | --- |
| `server/.env` | `PORT` | Port the server listens on |
| `server/.env` | `MONGO_URI` | MongoDB connection string |
| `server/.env` | `JWT_SECRET` | Long random text for signing logins (used from the login story on) |
| `server/.env` | `WEB_URL` | Website address allowed to call the server |
| `web/.env` | `VITE_API_URL` | Server address, ending in `/api` |

Never commit a `.env` file. Values starting with `VITE_` are visible in the browser, so never put a secret there.

## Branches

One branch per Jira story, for example `feature/AELP-13-registration`, merged into `main` through a pull request.

## Product name

Change it in `web/src/config/brand.js`.
