# Nunn Family Bereavement Plan

A shared, realtime family checklist and memorial site. Built with React + Supabase + Vercel.

Everyone with the link sees the same checklist. Ticks and notes sync instantly. Nothing is ever deleted — completed items stay visible.

---

## Quick Setup (15 minutes)

### Step 1: Create a Supabase Project (or use existing)

If you already have a Supabase project you want to use, skip to Step 2.

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **New Project**
3. Name it `nunn-family-plan` (or anything)
4. Choose a region close to UK (e.g. London)
5. Set a database password (save it somewhere)
6. Wait for the project to be created (~1 min)

### Step 2: Create the Database Tables

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase-setup.sql` and paste it in
4. Click **Run**
5. You should see "Success" — both tables are now created

### Step 3: Enable Realtime

1. Go to **Database → Replication** in the Supabase dashboard
2. Find the `supabase_realtime` publication
3. Make sure both `plan_state` and `memorial_entries` tables are enabled
   (The SQL script tries to do this, but verify it worked)

### Step 4: Get Your API Keys

1. Go to **Settings → API** in the Supabase dashboard
2. Copy the **Project URL** (looks like `https://xxxxx.supabase.co`)
3. Copy the **anon/public** key (the long string)

### Step 5: Set Up the App Locally

```bash
# Clone or copy the project
cd nunn-family-plan

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

Edit `.env` with your Supabase values:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 6: Test Locally

```bash
npm run dev
```

Open `http://localhost:5173` — you should see the plan. Tick a box, refresh, it should persist.

### Step 7: Deploy to Vercel

```bash
# If you don't have Vercel CLI
npm i -g vercel

# Deploy
vercel

# It will ask you some questions:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No (create new)
# - Project name: nunn-family-plan
# - Directory: ./
# - Override settings? No

# When asked about environment variables, add them:
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY

# Redeploy with env vars
vercel --prod
```

Your site is now live at something like `nunn-family-plan.vercel.app`.

**Optionally**, connect a custom domain in Vercel's dashboard (Settings → Domains).

### Step 8: Share with Family

Send Dad and Richard the Vercel URL. It works on phones, tablets, and desktop. No login needed.

---

## Using Claude Code Instead

If you'd rather have Claude Code do the deployment:

```bash
claude "Deploy the nunn-family-plan project to Vercel. 
The Supabase URL is [your-url] and anon key is [your-key]. 
Set up env vars and deploy to production."
```

---

## Project Structure

```
nunn-family-plan/
├── index.html              # Entry point
├── vercel.json             # SPA routing for Vercel
├── supabase-setup.sql      # Run this in Supabase SQL editor
├── .env.example            # Template for env vars
├── src/
│   ├── main.jsx            # App bootstrap
│   ├── index.css           # Global styles & CSS variables
│   ├── App.jsx             # Routes & navigation
│   ├── lib/
│   │   ├── supabase.js     # Supabase client
│   │   ├── useSharedState.js  # Realtime sync hook
│   │   └── data.js         # All plan content (tasks, phases, etc.)
│   ├── pages/
│   │   ├── Plan.jsx        # Main checklist page
│   │   └── Memorial.jsx    # Tribute wall + future photos/music
│   └── components/
│       └── TaskItem.jsx    # Individual task checkbox component
```

## Extending the Memorial Page

The Memorial page (`src/pages/Memorial.jsx`) is designed to be extended. Here are some ideas:

### Photo Gallery / Carousel
- Add a Supabase Storage bucket for images
- Create an upload component
- Use a carousel library like `swiper` or build a simple CSS one
- Store image URLs in `memorial_entries` with `type: 'photo'`

### Music
- Embed Spotify playlists via iframe
- Or use the Spotify Embed API for individual tracks
- Store playlist/track URLs in the database

### Funeral Service Details
- Add a section with date, time, location, dress code
- Order of service
- Live stream link if applicable
- Directions / parking info

### Video Tributes
- Upload to YouTube (unlisted) and embed
- Or use Supabase Storage for short clips

---

## Supabase Tables

### plan_state
| Column | Type | Description |
|--------|------|-------------|
| id | TEXT (PK) | Plan identifier |
| checked | JSONB | `{ "t01": true, "t02": false, ... }` |
| notes | JSONB | `{ "t01": "Called bank on Tuesday", ... }` |
| updated_at | TIMESTAMPTZ | Last update time |

### memorial_entries
| Column | Type | Description |
|--------|------|-------------|
| id | UUID (PK) | Auto-generated |
| author | TEXT | Person's name |
| message | TEXT | Their memory/tribute |
| type | TEXT | 'memory', 'photo', 'music' etc |
| created_at | TIMESTAMPTZ | When submitted |

---

Built with care, February 2026.
