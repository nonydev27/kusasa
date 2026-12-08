# Architecture

## Stack

| Piece | Used for |
|---|---|
| Next.js 16 (App Router, Cache Components) | Pages, server rendering, server actions, the download route |
| React 19 | UI |
| TypeScript | Everything |
| Tailwind CSS 4 | Styling, with theme tokens defined in `src/app/globals.css` |
| Motion (`motion/react`) | Sliding, scroll-linked and layout animations |
| Lucide | Icons |
| Node `fs` | Storage: a JSON file plus an uploads folder. There is no external database. |

## Folder layout

```
src/
  app/                         routes (App Router)
    layout.tsx                 fonts, nav, footer, <main>
    template.tsx               slide-in transition on every navigation
    page.tsx                   home
    colleges/page.tsx          list of colleges
    c/[college]/page.tsx       one college → departments
    c/[college]/[dept]/page.tsx  one department → courses by level
    course/[slug]/page.tsx     one course → files
    search/                    page.tsx (server) + search-client.tsx (client)
    agenda/page.tsx            campaign manifesto
    admin/
      page.tsx                 checks the login, then renders the dashboard
      dashboard.tsx            client UI: Upload / Library / Courses tabs
      actions.ts               server actions: login, upload, delete, add…
      login/                   sign-in page and form
    api/files/[id]/route.ts    file download + download counter
    not-found.tsx              404 page
    globals.css                colour tokens, fonts, marquee keyframes
  components/
    motion/                    horizontal-scroll, rail, marquee, reveal
    site-nav.tsx, site-footer.tsx, logo.tsx, crumbs.tsx
    search-box.tsx, resource-row.tsx, course-resources.tsx, page-skeleton.tsx
  content/
    agenda.ts                  manifesto text (edit freely)
  lib/
    types.ts                   data types and the list of file types
    seed.ts                    starter colleges, departments and courses
    db.ts                      reads and writes storage/db.json and uploads (server only)
    data.ts                    cached read functions used by pages (server only)
    auth.ts                    admin password check and session cookie (server only)
docs/                          this documentation
storage/                       created at runtime, git-ignored
```

## How a request flows

**Reading (students)**

1. A page such as `/course/coe-252` calls a function in `src/lib/data.ts`, here `getCourse("coe-252")`.
2. Every function in `data.ts` builds on `getLibrary()`. That function reads `db.json` once and is cached with `"use cache"`, `cacheLife("max")` and the tag `library`.
3. The page renders from the cached data. Course pages, college pages and others are prerendered or partly prerendered, so they load fast.

**Writing (admins)**

1. The admin dashboard calls a server action in `src/app/admin/actions.ts`, such as `uploadResources`.
2. The action checks the admin cookie, saves files to `storage/uploads/` and updates `db.json` through `mutateDb()`.
3. The action calls `updateTag("library")`. The cache is cleared, so the next visit to any page shows the new data. The admin dashboard re-renders straight away.

**Downloading**

`GET /api/files/<id>` finds the file record, adds 1 to its download count, and sends the file with a `Content-Disposition: attachment` header and the original filename.

Download counts are written to `db.json` immediately, but pages show them from the cache. Counts shown on the site update the next time an admin changes something. This is deliberate: clearing the whole cache on every download would make the site slow.

## Caching

Cache Components is on (`cacheComponents: true` in `next.config.ts`). The rules this project follows:

- **Cached data:** everything comes from `getLibrary()` in `src/lib/data.ts`, tagged `library`. Any server action that changes data **must** call `updateTag(LIBRARY_TAG)`, or the site will show old data.
- **Request data needs `<Suspense>`:** anything that reads `params`, `searchParams`, `cookies()` or `usePathname()` must sit inside a `<Suspense>` boundary. That is why dynamic pages render an inner async component inside `<Suspense fallback={<PageSkeleton />}>`, and why the nav and footer are wrapped in `<Suspense>` in `layout.tsx`.
- **Reading the clock:** `Date.now()` in a server component must come after request data. `isAdmin()` in `src/lib/auth.ts` calls `await connection()` before checking the cookie's expiry for this reason.
- `updateTag` works only inside server actions. In a route handler, use `revalidateTag(LIBRARY_TAG, "max")`.
- The old route config options (`export const dynamic`, `revalidate`) are not available with Cache Components.

## Rendering summary (from `npm run build`)

| Route | Kind |
|---|---|
| `/`, `/colleges`, `/search`, `/agenda`, `/admin/login` | Static, regenerated when the `library` tag is cleared |
| `/c/[college]`, `/c/[college]/[dept]`, `/course/[slug]`, `/admin` | Partial prerender: static shell, content streamed in |
| `/api/files/[id]` | Dynamic |

## Server-only code

`db.ts`, `data.ts` and `auth.ts` begin with `import "server-only"`. Importing them from a client component breaks the build, which stops file paths and secrets from reaching the browser. Client components may import **types** from them (`import type { … }`), because types are removed at build time.
