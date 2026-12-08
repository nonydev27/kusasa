# Kusasa

**Every course. Every past question.** A free academic library for every student on campus: search any college, department or course and download past questions, lecture notes, slides and solutions.

Kusasa is the first plank of **Sebastian Egeh's agenda for SRC President**.

## Features

- **Browse**: colleges → departments → courses (grouped by level) → files
- **Instant search** across course codes, titles, departments and files (`coe252` finds `COE 252`)
- **One-tap downloads** with download counts
- **Admin** at `/admin`: drag-and-drop multi-file upload (type and year guessed from the filename), library manager, add or delete courses and departments
- **The Agenda** at `/agenda`: the campaign manifesto, edited in `src/content/agenda.ts`
- Motion throughout: scroll-pinned horizontal sections, draggable rails, marquees and slide-in page transitions

## Documentation

Everything is documented in [`docs/`](docs/README.md): admin guide for course reps, content editing, architecture, data and storage, design system, deployment, security and troubleshooting.

## Run it

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and ADMIN_SECRET
npm run dev                  # http://localhost:3000
```

`ADMIN_SECRET` must be at least 16 characters. Generate one with `openssl rand -base64 32`.

## Where data lives

The catalog and file metadata live in `storage/db.json`. Uploaded files go in `storage/uploads/`. Both are created on first run from the starter catalog in `src/lib/seed.ts`, and both are git-ignored.

In production, set `KUSASA_DATA_DIR` to a persistent disk, for example on a VPS, Railway or Render with a volume. Serverless hosts such as Vercel have no persistent disk, so uploads would be lost there without moving storage to something like Supabase or S3.

## Stack

Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, Motion, Lucide icons.
