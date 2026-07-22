# Deploying SkyCast

This app has three moving parts, so it needs three places to live:

- **Frontend** (React/Vite) → Vercel
- **Backend** (Express API) → Render
- **Database** (MySQL) → TiDB Cloud

Why this combo: all three have a genuinely free tier as of mid-2026, none of them ask for a credit card to get started, and none of them require Docker or a config file you have to hand-write. If you already pay for a VPS or know your way around one, you can obviously just run all three there instead — the app doesn't care where it runs, only that the environment variables are set correctly.

One thing worth knowing upfront: Render's free web services go to sleep after 15 minutes with no traffic and take 30-60 seconds to wake back up on the next request. Totally fine for a portfolio project or a demo link you send someone. If that cold start bothers you, the fix is a paid Render instance (~$7/mo) — nothing else in this guide changes.

## Before you start

Push the project to GitHub first — all three platforms deploy by connecting to a repo.

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/weather-app.git
git push -u origin main
```

## 1. Database — TiDB Cloud

TiDB is MySQL-compatible (it uses the actual MySQL wire protocol, so `mysql2` and everything in `database/schema.sql` works against it unchanged), and its free Starter tier gives you 5 GB of storage with no expiry date and no card required — which matters, since most of the well-known free MySQL options either shut down (PlanetScale) or auto-delete your data after 30 days (Render's own free Postgres).

1. Create an account at [tidbcloud.com](https://tidbcloud.com) and spin up a **TiDB Cloud Starter** cluster (the free one — pick a region close to wherever your backend ends up).
2. On the cluster's overview page, click **Connect**, set the connection type to **General**, and generate a password. Note down the host, port (it'll be `4000`, not `3306`), username, and password shown there — the username will look like `xxxxxxx.root`, prefix included.
3. Open the **SQL Editor** in the TiDB console (or connect with any MySQL client using those credentials) and run everything in `database/schema.sql` from this repo to create the tables.

That's the database side done. Keep that connection info handy for the backend step.

## 2. Backend — Render

1. Go to [render.com](https://render.com), sign in with GitHub, and choose **New → Web Service**.
2. Point it at your repo. Since the backend lives in a subfolder, set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
3. Add these environment variables (Render's dashboard has a section for this — no `.env` file gets uploaded, so this is the only place they're set):

   | Key | Value |
   |---|---|
   | `DB_HOST` | the TiDB host from step 1 |
   | `DB_PORT` | `4000` |
   | `DB_USER` | the TiDB username (with the prefix) |
   | `DB_PASSWORD` | the TiDB password |
   | `DB_NAME` | `weather_app` |
   | `DB_SSL` | `true` |
   | `OPENWEATHER_API_KEY` | your real key |
   | `FRONTEND_URL` | leave as `http://localhost:5173` for now, you'll update it in step 4 |

   Don't set `PORT` — Render assigns that automatically and `server.js` already reads `process.env.PORT`.

4. Deploy. Once it's live you'll get a URL like `https://skycast-backend.onrender.com`. Visit it — you should see the `{"message":"SkyCast Weather API is running"}` JSON response. If instead you get a database error, double check `DB_SSL` is set to `true`; TiDB won't accept a plain connection.

## 3. Frontend — Vercel

1. Go to [vercel.com](https://vercel.com), sign in with GitHub, and import the same repo.
2. Vercel will ask for a root directory — set it to `frontend`. It auto-detects Vite, so the build command and output directory (`dist`) fill themselves in.
3. Add one environment variable:

   | Key | Value |
   |---|---|
   | `VITE_API_BASE_URL` | your Render URL from step 2, with `/api` on the end — e.g. `https://skycast-backend.onrender.com/api` |

4. Deploy. You'll get a URL like `https://weather-app-yourname.vercel.app`.

## 4. Connect them

Go back to Render, open your backend service's environment variables, and update `FRONTEND_URL` to your actual Vercel URL from step 3. Save — Render will redeploy automatically. This is what makes CORS work; without it, the browser will block the frontend's requests to your API.

## Checking it actually works

Open your Vercel URL. The first load might take a few seconds if Render's free instance was asleep — that's the cold start mentioned above, not a bug. Search for a city. If nothing comes back:

- **Blank page / console errors about CORS** — `FRONTEND_URL` on Render doesn't match your Vercel URL exactly (check for a trailing slash mismatch).
- **"Failed to fetch weather data"** — usually a bad or missing `OPENWEATHER_API_KEY` on Render.
- **History never fills in, everything else works** — MySQL isn't connecting. Check Render's logs for the exact error; it's almost always `DB_SSL` not being set to `true`, or one of the TiDB credentials being copied wrong (the username needs its prefix).

Render's dashboard has a **Logs** tab that shows exactly what the server printed on boot, including which of these failed — that's the fastest way to debug rather than guessing.

## If you'd rather not use three separate platforms

A single $5-6/mo VPS (DigitalOcean, Hetzner) running MySQL, the Express app, and a static file server for the built frontend gets you the same result under one roof, with no cold starts and no juggling three dashboards — but it's more setup up front and you're on the hook for the server yourself. Worth it once this stops being a side project; overkill before that.
