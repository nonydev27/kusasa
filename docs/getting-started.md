# Getting started

## Requirements

- Node.js 20.9 or newer (developed on Node 22)
- npm (comes with Node)
- Git

## First run

```bash
git clone https://github.com/nonydev27/kusasa.git
cd kusasa
npm install
cp .env.example .env.local
```

Open `.env.local` and set both values:

```bash
ADMIN_PASSWORD=pick-a-strong-password
ADMIN_SECRET=paste-a-long-random-string-here
```

Generate the secret with:

```bash
openssl rand -base64 32
```

Then start the site:

```bash
npm run dev
```

Open http://localhost:3000. The admin page is at http://localhost:3000/admin.

On first run the app creates a `storage/` folder holding `db.json` (the starter catalog) and an empty `uploads/` folder. See [Data and storage](data-and-storage.md).

## Environment variables

| Variable | Required | What it does |
|---|---|---|
| `ADMIN_PASSWORD` | Yes, for admin | The password for `/admin`. Without it nobody can sign in. |
| `ADMIN_SECRET` | Yes, for admin | Signs the admin login cookie. Must be at least 16 characters. Changing it signs everyone out. |
| `KUSASA_DATA_DIR` | No | Folder for `db.json` and uploads. Defaults to `./storage`. Set it to a persistent disk in production. |

`.env.local` is git-ignored and must never be committed. `.env.example` is committed and holds placeholders only.

Restart `npm run dev` after changing environment variables.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload on port 3000 |
| `npm run build` | Production build. Run this before pushing big changes; it catches type and rendering errors. |
| `npm start` | Runs the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check only |

## Git workflow

- Make small commits, one per change, and push to `main` right away.
- Pushing uses the GitHub CLI login. If a push fails with an authentication error, run `gh auth login` and then `gh auth setup-git`.
- If you push from the VS Code terminal and see `askpass.sh: command not found`, push with `GIT_ASKPASS= git push`.

## A note on the Next.js version

This project uses **Next.js 16** with **Cache Components** turned on. Several APIs work differently from older Next.js versions and from most tutorials online. The docs that match the installed version are in `node_modules/next/dist/docs/`; check them before using an API you haven't used here. [Architecture](architecture.md#caching) covers the rules that matter most for this project.
