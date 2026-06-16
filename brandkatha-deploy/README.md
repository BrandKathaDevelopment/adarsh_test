# Brand Katha — Deploy on Supabase + Vercel

This folder is a ready-to-deploy app. **Supabase** gives you the secure database and real login (email + password). **Vercel** hosts the website. You don't need to write any code — just follow the steps in order. Budget ~30–40 minutes.

```
brandkatha-deploy/
├─ src/                      the app + auth + cloud storage (don't need to edit)
│  ├─ BrandKathaApp.jsx      your app (already wired for login + cloud save)
│  ├─ main.jsx               entry point
│  ├─ supabaseClient.js      connects to Supabase
│  ├─ lib/cloudStore.js      saves data to Supabase instead of the browser
│  └─ auth/                  AuthGate + LoginScreen
├─ supabase/
│  ├─ 01_schema.sql          run first  (tables + security)
│  └─ 02_seed_and_admin.sql  run second (create owner + map staff)
├─ index.html, package.json, vite.config.js, vercel.json
└─ .env.example              your two Supabase keys go here (as .env locally)
```

---

## Part 1 — Supabase (database + auth)

### 1.1 Create the project
1. Go to **https://supabase.com** → sign in → **New project**.
2. Name it `brandkatha`, pick a **strong database password** (save it somewhere safe), choose the region closest to you, and create it. Wait ~2 minutes for it to finish.

### 1.2 Create the tables and security rules
1. In the project, open **SQL Editor** (left sidebar) → **New query**.
2. Open `supabase/01_schema.sql` from this folder, copy **everything**, paste it in, and click **Run**. You should see "Success".
   - This creates the `profiles` and `app_state` tables, turns on Row Level Security (so nothing is readable without logging in), and adds the trigger that gives every new user a profile.

### 1.3 Create your owner account
1. Go to **Authentication → Users → Add user**.
2. Enter **your email** and a **strong password**, tick **Auto Confirm User**, and add user.
3. Back in **SQL Editor**, open `supabase/02_seed_and_admin.sql`, find **STEP B**, change the email to yours, and run just that block. This makes you the **Owner**.

### 1.4 (Important) Lock down sign-ups
So strangers can't create accounts:
1. **Authentication → Providers → Email**: keep it enabled, but
2. **Authentication → Sign In / Providers** (or **Settings**) → turn **OFF "Allow new users to sign up"** (a.k.a. disable public signups).
   - From now on, **you** create staff accounts from the dashboard. There is no public sign-up button in the app by design.

### 1.5 Add your team's logins (you can also do this later)
For each employee: **Authentication → Users → Add user** (email + password + Auto Confirm). Then either:
- add **User metadata** JSON when creating them, e.g. `{ "name": "Rita Pawar", "access": "manager", "dept": "Marketing" }`, **or**
- run a STEP C update in `02_seed_and_admin.sql`.

> The profile **name must exactly match** the person's name in the app's **Team** list (the seeded names are listed in `02_seed_and_admin.sql`). That's how their tasks, attendance and reports attach to them. `access` is `member`, `manager`, or `admin`.

### 1.6 Copy your two keys
Go to **Project Settings → API** and copy:
- **Project URL** (looks like `https://abcd1234.supabase.co`)
- **anon public** key (a long string)

Keep these handy for Part 2. (These two are safe to be public — security is enforced by the database rules, not by hiding them. **Never** copy the `service_role` key into the app.)

---

## Part 2 — Vercel (hosting)

### 2.1 Put the code on GitHub
1. Create a free **GitHub** account if you don't have one.
2. Create a **new empty repository** called `brandkatha` (Private is fine).
3. Upload this whole `brandkatha-deploy` folder's contents to it. Easiest without tools: on the new repo page click **"uploading an existing file"** and drag everything in (keep the folder structure). Do **not** upload a `.env` file.

### 2.2 Import into Vercel
1. Go to **https://vercel.com** → sign in with GitHub → **Add New… → Project** → import your `brandkatha` repo.
2. Vercel auto-detects **Vite**. Leave the build settings as they are (Build `npm run build`, Output `dist`).

### 2.3 Add your environment variables
Before deploying, open **Environment Variables** and add the two keys from step 1.6:

| Name | Value |
|---|---|
| `VITE_SUPABASE_URL` | your Project URL |
| `VITE_SUPABASE_ANON_KEY` | your anon public key |

Add them to **Production, Preview, and Development**. Then click **Deploy**.

### 2.4 Tell Supabase about your Vercel URL
After deploy, Vercel gives you a URL like `https://brandkatha.vercel.app`. In Supabase:
- **Authentication → URL Configuration**: set **Site URL** to your Vercel URL and add it under **Redirect URLs** too (this makes the "forgot password" email link work).

### 2.5 Done — log in
Open your Vercel URL, sign in with your owner email + password. You're in. 🎉

---

## Run it on your own computer first (optional)
If you'd like to test locally before deploying:
1. Install **Node.js** (LTS) from nodejs.org.
2. In this folder: copy `.env.example` to `.env` and fill in the two keys.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the printed `http://localhost:5173`.

---

## Security checklist (all handled, just confirm)
- ✅ **Row Level Security is ON** for both tables — data is unreadable without a valid login.
- ✅ **Only signed-in users** can read/write the agency document; the database enforces this, not just the app.
- ✅ **Public sign-ups disabled** (step 1.4) — only you create accounts.
- ✅ **The app only ever uses the anon key.** The powerful `service_role` key stays in the dashboard — never put it in the code or in Vercel envs.
- ✅ **`.env` is git-ignored** so secrets never reach GitHub.
- ✅ Passwords are hashed and managed by Supabase Auth; the old PIN login is gone.
- ✅ Use a strong DB password and turn on Supabase's leaked-password protection (**Authentication → Policies/Settings**) for extra safety.

## How saving works (so nothing surprises you)
The app keeps the whole agency's data as one JSON document in the `app_state` table. When anyone changes something, it's saved to Supabase within about a second (you'll see the "Saved" tick). Everyone on the team shares this one live document — that's intended for a single agency.

---

## Moving to your VPS later
Nothing here locks you to Vercel/Supabase:
- The **frontend** is a standard Vite app — `npm run build` produces a static `dist/` you can serve from any web server (Nginx, Caddy) on your VPS.
- The **database/auth** can stay on Supabase (it works from anywhere) or you can self-host Supabase on the VPS; either way you only change the two env values.
- When you're ready for stronger, per-record security and a full API, the project report describes the relational upgrade path (separate tables per entity with their own access rules). That's the natural next step after this first deployment.

## Troubleshooting
- **"Missing VITE_SUPABASE_URL…" in the console** → env vars not set; add them in Vercel (or `.env` locally) and redeploy.
- **Stuck on "Preparing your workspace…"** → your profile row is missing or the email didn't confirm. Re-check the user exists in Authentication and that `01_schema.sql` ran (the trigger creates the profile).
- **Login works but you're not the owner** → run STEP B in `02_seed_and_admin.sql` with your email.
- **A staff member's data doesn't show** → their profile `name` doesn't exactly match their name in the app's Team list. Fix the name to match.
- **Password reset email link errors** → set the Site URL + Redirect URL in Supabase (step 2.4).
