# AI Ideas Exchange — DU Connect

A production-ready ideation platform for AI innovation. Share Copilot use cases, automation ideas, productivity hacks, and team insights — with live updates, voting, and threaded comments.

---

## Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18 + Vite 5             |
| Styling   | Tailwind CSS 3                |
| Animation | Framer Motion 11              |
| Icons     | Lucide React                  |
| Backend   | Supabase (Postgres + Realtime)|
| Hosting   | Netlify                       |

---

## Local Development

### 1. Clone and install

```bash
git clone <your-repo>
cd ai-ideas-exchange
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Find both values in your Supabase project under **Settings → API**.

### 3. Set up the database

1. Open your [Supabase project](https://app.supabase.com)
2. Go to **SQL Editor → New Query**
3. Paste the entire contents of `supabase-schema.sql`
4. Click **Run**

This creates:
- `ideas` table with RLS policies
- `comments` table with RLS policies
- `increment_votes` RPC function
- Realtime enabled on both tables
- Optional seed data (remove the last `INSERT` block for a clean start)

### 4. Enable Realtime (Dashboard method)

1. Supabase Dashboard → **Database → Replication**
2. Under "Supabase Realtime", toggle on `ideas` and `comments`

### 5. Start the dev server

```bash
npm run dev
```

App runs at [http://localhost:5173](http://localhost:5173)

---

## Deployment to Netlify

### Option A — Netlify UI (recommended for first deploy)

1. Push your code to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import from Git**
3. Select your repo
4. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Go to **Site settings → Environment variables** and add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click **Deploy site**

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify env:set VITE_SUPABASE_URL "https://your-project-ref.supabase.co"
netlify env:set VITE_SUPABASE_ANON_KEY "your-anon-key"
netlify deploy --prod
```

---

## Project Structure

```
ai-ideas-exchange/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx              # Dark gradient hero with metrics
│   │   ├── IdeaCard.jsx          # Glassmorphism idea card with voting
│   │   ├── IdeaSubmitForm.jsx    # Idea submission form with validation
│   │   ├── CommentSection.jsx    # Expandable threaded comments
│   │   ├── SearchAndFilter.jsx   # Search, category filter, sort
│   │   ├── States.jsx            # Loading, empty, error states
│   │   └── Toast.jsx             # Toast notification system
│   ├── hooks/
│   │   └── useIdeas.js           # All data hooks + realtime subscriptions
│   ├── lib/
│   │   ├── supabase.js           # Supabase client
│   │   └── constants.js          # Categories, statuses, sort options
│   ├── App.jsx                   # Root component + layout
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind + global styles
├── supabase-schema.sql           # Full DB setup script
├── netlify.toml                  # Netlify deployment config
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── .env.example
```

---

## Features

### Realtime
All changes appear instantly for every user via Supabase Realtime channels:
- New ideas appear at the top of the feed
- Vote counts update live
- Comments appear in real time

### Voting
Uses a Postgres RPC function (`increment_votes`) to safely increment vote counts atomically, avoiding race conditions.

### Anonymous Posting
Toggle the anonymous switch on the submission form to hide your name. The field is stored as `'Anonymous'` in the database.

### Security
- Row Level Security is enabled on both tables
- Public can only `SELECT` and `INSERT` — updates happen only via the `SECURITY DEFINER` RPC function
- Environment variables are never exposed in the client bundle (Vite only injects `VITE_` prefixed vars)

---

## Database Schema

### `ideas`
| Column       | Type        | Notes                          |
|-------------|-------------|-------------------------------|
| id          | UUID PK     | Auto-generated                |
| title       | TEXT        | Required                      |
| category    | TEXT        | One of 7 categories           |
| details     | TEXT        | Full description               |
| impact      | TEXT        | Optional expected impact       |
| submitted_by| TEXT        | Name or 'Anonymous'           |
| anonymous   | BOOLEAN     | UI flag                       |
| votes       | INTEGER     | Default 0, incremented by RPC |
| status      | TEXT        | One of 5 statuses             |
| created_at  | TIMESTAMPTZ | Auto-set                      |

### `comments`
| Column     | Type        | Notes                    |
|-----------|-------------|--------------------------|
| id        | UUID PK     | Auto-generated           |
| idea_id   | UUID FK     | References ideas.id      |
| comment   | TEXT        | Required                 |
| author    | TEXT        | Default 'Anonymous'      |
| created_at| TIMESTAMPTZ | Auto-set                 |

---

## Environment Variables

| Variable              | Description                      | Required |
|----------------------|----------------------------------|----------|
| VITE_SUPABASE_URL    | Your Supabase project URL         | ✅       |
| VITE_SUPABASE_ANON_KEY | Your Supabase anon (public) key | ✅       |

---

## Troubleshooting

**Ideas not loading**
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set correctly
- Confirm the SQL schema was run successfully in Supabase

**Votes not working**
- Ensure the `increment_votes` function was created
- Check the function has `GRANT EXECUTE` for the `anon` role

**Realtime not working**
- Confirm both tables are added to the `supabase_realtime` publication
- Check Supabase Dashboard → Database → Replication

**Build fails on Netlify**
- Confirm environment variables are set in Netlify site settings (not just `.env.local`)
- `VITE_` prefix is required for Vite to expose variables to the browser
