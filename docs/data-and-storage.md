# Data and storage

Kusasa has no database server. All data is one JSON file plus a folder of uploaded files.

```
storage/                 (or $KUSASA_DATA_DIR)
  db.json                catalog + file records
  uploads/
    3f2a…c1.pdf          uploaded files, renamed to random IDs
```

`storage/` is git-ignored. **It is the only copy of your data, so back it up** (see [Backups](#backups)).

## db.json shape

Types are defined in `src/lib/types.ts`.

```jsonc
{
  "colleges": [
    { "slug": "engineering", "name": "College of Engineering", "short": "CoE",
      "blurb": "…", "accent": "#f2b51d" }
  ],
  "departments": [
    { "slug": "computer-engineering", "collegeSlug": "engineering", "name": "Computer Engineering" }
  ],
  "courses": [
    { "slug": "coe-252", "code": "COE 252", "title": "Data Structures & Algorithms",
      "departmentSlug": "computer-engineering", "level": 200, "semester": 2 }
  ],
  "resources": [
    {
      "id": "uuid",
      "courseSlug": "coe-252",
      "title": "COE 252 End of Semester 2023",
      "kind": "past-question",          // see RESOURCE_KINDS in types.ts
      "year": 2023,                     // or null
      "fileName": "COE252_2023.pdf",    // original name, used for the download
      "storedName": "uuid.pdf",         // name on disk in uploads/
      "size": 482113,                   // bytes
      "mime": "application/pdf",
      "downloads": 12,
      "createdAt": "2026-12-08T04:38:00.000Z"
    }
  ]
}
```

### How things link

- A department belongs to a college through `collegeSlug`.
- A course belongs to a department through `departmentSlug`.
- A resource belongs to a course through `courseSlug`.
- A course's `slug` comes from its code: `"COE 252"` becomes `"coe-252"` (`codeToSlug` in `seed.ts`).
- Department slugs must be unique across all colleges, not just within one.

### Hidden fields

`storedName` never reaches the browser: `getLibrary()` strips it, so the public type is `PublicResource`. Files are only reachable through `/api/files/<id>`.

## Reading and writing (`src/lib/db.ts`)

| Function | Does |
|---|---|
| `readDb()` | Reads `db.json`. If it doesn't exist, writes the starter catalog from `seed.ts` first. |
| `mutateDb(fn)` | Read, change and save. Calls run **one at a time** in a queue, so two uploads at once can't overwrite each other. Saves go to a temporary file first and are then renamed into place, so a crash mid-save can't leave a half-written `db.json`. |
| `saveUpload(file)` | Writes a file to `uploads/` under a random name, keeping a cleaned-up extension. |
| `openUpload(name)` / `deleteUpload(name)` | Read or remove an upload. `path.basename` blocks paths like `../`. |

The queue only works inside a single server process. Run **one instance** of the app. Several instances, or serverless functions, writing to the same `db.json` would overwrite each other's changes.

Pages never call `db.ts` directly. They use the cached functions in `src/lib/data.ts`: `getLibrary`, `getCollege`, `getDepartment`, `getCourse` and `getStats`.

## Editing db.json by hand

1. Back up the file.
2. Edit it, keeping the JSON valid.
3. Make the site pick up the change. Either do any small admin action (add and then delete a test course), which clears the `library` cache, or restart the server **and** run a fresh `npm run build`.

Why step 3 matters: pages like `/` and `/colleges` are prerendered and cached until the `library` tag is cleared. A plain restart can keep serving the old prerendered pages, and the dashboard is the reliable way to clear the cache.

## Backups

Copy the whole data folder, `db.json` and `uploads/` **together**, because the records point at files by `storedName`.

```bash
tar czf kusasa-backup-$(date +%F).tar.gz storage/
```

To restore, stop the server, replace the folder with the backup, run `npm run build` and start the server again. The rebuild makes sure no prerendered page still shows the old data.

Do this at least weekly during upload season, and keep a copy off the server.

## Resetting

To start over from the starter catalog, which **deletes every upload record**:

```bash
# stop the server first
rm -rf storage/
```

The next request recreates it from `src/lib/seed.ts`.

## Moving to a hosted database later

All storage code is in `src/lib/db.ts`, and everything else goes through `readDb`, `mutateDb`, `saveUpload`, `openUpload` and `deleteUpload`. To move to Supabase, S3 or Postgres, rewrite those five functions and keep their signatures. Nothing else needs to change. This is required for serverless hosting; see [Deployment](deployment.md).
