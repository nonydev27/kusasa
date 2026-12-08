# Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| "Admin is not configured" on sign-in | `ADMIN_PASSWORD` or `ADMIN_SECRET` missing, or the secret is shorter than 16 characters | Set both in `.env.local` and restart |
| Sign-in "works" but you land back on the login page | In production the cookie is `Secure` and the site is on plain HTTP | Serve over HTTPS (certbot), see [Deployment](deployment.md) |
| Upload fails with *413 Request Entity Too Large* | nginx's default 1 MB body limit | Set `client_max_body_size 60m;` |
| Upload fails on a large batch | The request is over 60 MB in total | Upload fewer files at a time, or raise `bodySizeLimit` in `next.config.ts` and nginx together |
| "… is larger than 50 MB" | Per-file limit | Compress the PDF, or raise `MAX_FILE` in `actions.ts` |
| "only PDF, Office docs, images, text or zip files" | Extension not allowed | Convert to PDF, or add the extension to `ALLOWED_EXT` in `actions.ts` |
| A new course or file doesn't show on the site | Data was changed outside the dashboard, so the cache wasn't cleared | Make any admin change, or rebuild and restart. See [Data and storage](data-and-storage.md#editing-dbjson-by-hand) |
| Uploads disappear after a redeploy | The data folder is inside the app folder or on a temporary disk | Set `KUSASA_DATA_DIR` to a persistent location |
| Download counts look behind | Counts are saved instantly but shown from the cache | Expected. They refresh on the next admin change. |
| Download shows "File missing" | `db.json` points to a file not in `uploads/`, e.g. only half a backup was restored | Restore `db.json` and `uploads/` from the same backup |
| Dev overlay error: *encountered URL data … outside of `<Suspense>`* | A component reads `params`, `searchParams`, `cookies()` or `usePathname()` without a Suspense boundary | Wrap it in `<Suspense>`. See [Architecture](architecture.md#caching) |
| Dev overlay error: *`Date.now()` while prerendering* | Server code read the clock before any request data | `await connection()` first, or move it into a client component |
| Build warns that the whole project is traced | A dynamic `fs` path | Keep the `/*turbopackIgnore: true*/` hint in `src/lib/db.ts` |
| `git push` fails: authentication / `askpass.sh: command not found` | Not logged in, or the VS Code askpass helper is interfering | `gh auth login`, `gh auth setup-git`, then `GIT_ASKPASS= git push` |
