# Security

## Admin authentication (`src/lib/auth.ts`)

- **One shared password** (`ADMIN_PASSWORD`). Everyone with admin access uses it. Change it when someone leaves the team.
- **Password check** compares HMAC digests with `timingSafeEqual`, so response timing doesn't leak the password's length or content. A wrong password waits 600 ms before replying, which slows guessing.
- **Session:** a cookie `kusasa_admin` holding `<expiry>.<HMAC-SHA256 signature>`, signed with `ADMIN_SECRET`.
  - `httpOnly` (page scripts can't read it), `SameSite=Lax`, and `Secure` in production.
  - Expires after **12 hours**.
  - Rotating `ADMIN_SECRET` signs every admin out at once.
- **Every admin server action** calls `requireAdmin()` before doing anything. The `/admin` page checks the session on the server. There is no client-only protection.
- Server actions have Next.js's built-in CSRF protection, which checks that the `Origin` header matches the host. Behind a proxy, make sure `X-Forwarded-Host` is passed through (the nginx config in [Deployment](deployment.md) does this).

### Limits of this design

- No per-person accounts, so the log can't tell you *who* uploaded or deleted something.
- No lockout after repeated wrong passwords, only the delay. Use a long password.

For a larger team, the next step is individual accounts (e.g. Supabase Auth or NextAuth) with an uploader / owner role.

## Uploads (`src/app/admin/actions.ts`, `src/lib/db.ts`)

- **Allowed extensions:** pdf, doc, docx, ppt, pptx, xls, xlsx, txt, png, jpg, jpeg, webp, zip. Anything else is rejected.
- **Size:** 50 MB per file, 60 MB per request.
- **Stored under random names** (`<uuid>.<ext>`), never the uploaded name, so an upload can't overwrite another file or choose its own path.
- **Download paths** go through `path.basename()`, so `../` tricks can't reach files outside `uploads/`.
- Files are always sent as **attachments** (`Content-Disposition: attachment`), so the browser downloads them instead of displaying them on the site. That stops an uploaded HTML or SVG file from running scripts on the Kusasa domain. HTML and SVG aren't allowed uploads anyway.
- The download filename is cleaned up for the plain `filename=` header and URL-encoded for `filename*=`.
- `storedName` and server paths are never sent to the browser.

Files are **not virus-scanned**. Admins are trusted to upload from known sources. If you open uploads to more people, add scanning (e.g. ClamAV) before publishing.

## Secrets

- `.env*` files are git-ignored. `.env.example` (placeholders only) is the one exception.
- Never paste the real password or secret into issues, chats or commits.
- If a secret leaks: change `ADMIN_PASSWORD`, rotate `ADMIN_SECRET`, restart.

## Content responsibility

- Don't publish students' personal data, such as names or index numbers on marked scripts.
- Remove anything a rights-holder asks you to take down. Deleting from the Library tab removes the file from disk immediately.
