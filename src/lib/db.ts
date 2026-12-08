import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { buildSeed } from "./seed";
import type { Database } from "./types";

/**
 * A tiny file-backed store: catalog + resource metadata live in
 * `<dataDir>/db.json`, uploaded files in `<dataDir>/uploads/`.
 * Point KUSASA_DATA_DIR at a persistent volume in production.
 */
export const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.KUSASA_DATA_DIR ?? path.join(process.cwd(), "storage"));
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const DB_FILE = path.join(DATA_DIR, "db.json");

let queue: Promise<unknown> = Promise.resolve();

async function ensureDirs() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

export async function readDb(): Promise<Database> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    return JSON.parse(raw) as Database;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    const seed = buildSeed();
    await writeDb(seed);
    return seed;
  }
}

async function writeDb(db: Database) {
  await ensureDirs();
  const tmp = `${DB_FILE}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2));
  await fs.rename(tmp, DB_FILE);
}

/** Serialised read-modify-write so concurrent uploads never clobber each other. */
export function mutateDb<T>(fn: (db: Database) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb();
    const result = await fn(db);
    await writeDb(db);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

export async function saveUpload(file: File) {
  await ensureDirs();
  const ext = path.extname(file.name).toLowerCase().replace(/[^.a-z0-9]/g, "").slice(0, 10);
  const storedName = `${randomUUID()}${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, storedName), bytes);
  return { storedName, size: bytes.length };
}

export async function deleteUpload(storedName: string) {
  await fs.rm(path.join(UPLOAD_DIR, path.basename(storedName)), { force: true });
}

export async function openUpload(storedName: string) {
  return fs.readFile(path.join(UPLOAD_DIR, path.basename(storedName)));
}
