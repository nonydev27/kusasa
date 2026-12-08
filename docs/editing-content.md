# Editing content

Most day-to-day changes (courses, departments, files) are made from the [admin dashboard](admin-guide.md). This page covers content that lives in the code.

After editing any file below, commit and push. If the site runs on a server, redeploy it.

## The Agenda (manifesto)

File: `src/content/agenda.ts`

```ts
export const candidate = {
  name: "Sebastian Egeh",
  office: "SRC President",
  slogan: "Access for all. Excellence for each.",
  intro: "…",
};

export const planks: Plank[] = [
  {
    number: "01",
    title: "Academic access",
    summary: "…",
    points: ["…", "…", "…"],
    status: "live",      // "live" = gold card with a "Try it now" button
  },
  …
];
```

- Add, remove or reorder planks freely. The `/agenda` page and its sliding track adjust on their own.
- Keep `points` to about three short lines so each card fits on screen.
- Set `status: "live"` only for things students can use today.
- The six current planks are a **draft**. Replace them with the real manifesto before sharing the site.

The large headline on `/agenda` ("Access for all. / Excellence for each.") is written in `src/app/agenda/page.tsx`. Change it there if the slogan changes.

## Campaign text elsewhere

| Where | File |
|---|---|
| Gold campaign banner on the home page (scrolling words and paragraph) | `src/app/page.tsx`, section marked `Campaign` |
| Moving banner on the agenda page | `src/app/agenda/page.tsx` |
| Footer line "An initiative of the Sebastian Egeh for SRC President campaign." | `src/components/site-footer.tsx` |
| Line at the bottom of the mobile menu | `src/components/site-nav.tsx` |

## Site name, headline and description

| What | File |
|---|---|
| Browser tab title and search-engine description | `src/app/layout.tsx` (`metadata`) |
| Home page headline and intro paragraph | `src/app/page.tsx`, section marked `Hero` |
| Logo text | `src/components/logo.tsx` |
| Footer description | `src/components/site-footer.tsx` |

The site deliberately never names the university. Keep it that way in new text.

## Colleges

Colleges are defined in `src/lib/seed.ts` (`colleges` array): name, short name, one-line description and accent colour.

## The starter course list

`src/lib/seed.ts` also holds the starting departments and courses. Each course is one line:

```
"COE 252|Data Structures & Algorithms|200|2"
  code   | title                       |level|semester
```

**Important:** the seed is used only when `storage/db.json` doesn't exist yet, i.e. on a brand-new install. After that, `db.json` is the real data.

- To change courses on a running site, use the admin dashboard, or edit `storage/db.json` directly while the server is stopped.
- Changing `seed.ts` affects only new installs, unless you delete `db.json` to reseed. That also wipes the record of every uploaded file. See [Data and storage](data-and-storage.md#resetting).
- Department `slug`s appear in URLs (`/c/engineering/computer-engineering`). Changing one breaks links people have shared.

The starter list is a best effort. Course reps should check their department's codes and titles and fix them from the dashboard.

## File types

The list of types (Past Questions, Solutions, Lecture Notes, Slides, Textbooks, Assignments) is `RESOURCE_KINDS` in `src/lib/types.ts`. To add a type, add an entry there. The tabs, filters and upload form pick it up on their own.
