"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { adminConfigured, createSession, destroySession, isAdmin, passwordMatches } from "@/lib/auth";
import { deleteUpload, mutateDb, saveUpload } from "@/lib/db";
import { LIBRARY_TAG } from "@/lib/data";
import { codeToSlug } from "@/lib/seed";
import { RESOURCE_KINDS, type ResourceKind } from "@/lib/types";

export type ActionState = { ok?: string; error?: string } | null;

const MAX_FILE = 50 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|docx?|pptx?|xlsx?|txt|png|jpe?g|webp|zip)$/i;

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

function slugify(s: string) {
  return s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function login(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!adminConfigured()) {
    return { error: "Admin is not configured. Set ADMIN_PASSWORD and ADMIN_SECRET in .env.local." };
  }
  const password = String(form.get("password") ?? "");
  if (!passwordMatches(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "That password is not right." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function uploadResources(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();

  const courseSlug = String(form.get("course") ?? "");
  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  const titles = form.getAll("titles").map(String);
  const kinds = form.getAll("kinds").map(String);
  const years = form.getAll("years").map(String);

  if (!courseSlug) return { error: "Choose a course first." };
  if (files.length === 0) return { error: "Add at least one file." };

  for (const f of files) {
    if (f.size > MAX_FILE) return { error: `${f.name} is larger than 50 MB.` };
    if (!ALLOWED_EXT.test(f.name)) return { error: `${f.name}: only PDF, Office docs, images, text or zip files.` };
  }

  const exists = await mutateDb((db) => db.courses.some((c) => c.slug === courseSlug));
  if (!exists) return { error: "That course no longer exists." };

  const saved = await Promise.all(
    files.map(async (file, i) => {
      const { storedName, size } = await saveUpload(file);
      const kind = (RESOURCE_KINDS.some((k) => k.value === kinds[i]) ? kinds[i] : "past-question") as ResourceKind;
      const yearNum = Number(years[i]);
      return {
        id: randomUUID(),
        courseSlug,
        title: titles[i]?.trim() || file.name.replace(/\.[^.]+$/, ""),
        kind,
        year: Number.isInteger(yearNum) && yearNum > 1950 && yearNum < 2100 ? yearNum : null,
        fileName: file.name,
        storedName,
        size,
        mime: file.type || "application/octet-stream",
        downloads: 0,
        createdAt: new Date().toISOString(),
      };
    }),
  );

  await mutateDb((db) => {
    db.resources.push(...saved);
  });
  updateTag(LIBRARY_TAG);
  return { ok: `Uploaded ${saved.length} file${saved.length > 1 ? "s" : ""}.` };
}

export async function deleteResource(id: string) {
  await requireAdmin();
  const removed = await mutateDb((db) => {
    const i = db.resources.findIndex((r) => r.id === id);
    return i === -1 ? null : db.resources.splice(i, 1)[0];
  });
  if (removed) await deleteUpload(removed.storedName);
  updateTag(LIBRARY_TAG);
}

export async function addCourse(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const departmentSlug = String(form.get("department") ?? "");
  const code = String(form.get("code") ?? "").trim().toUpperCase().replace(/\s+/g, " ");
  const title = String(form.get("title") ?? "").trim();
  const level = Number(form.get("level"));
  const semester = Number(form.get("semester")) === 2 ? 2 : 1;

  if (!departmentSlug || !code || !title) return { error: "Department, code and title are all required." };
  if (![100, 200, 300, 400, 500, 600].includes(level)) return { error: "Pick a level." };

  const slug = codeToSlug(code);
  const result = await mutateDb((db) => {
    if (!db.departments.some((d) => d.slug === departmentSlug)) return "no-dept";
    if (db.courses.some((c) => c.slug === slug)) return "dup";
    db.courses.push({ slug, code, title, departmentSlug, level, semester });
    return "ok";
  });
  if (result === "no-dept") return { error: "Unknown department." };
  if (result === "dup") return { error: `${code} already exists.` };
  updateTag(LIBRARY_TAG);
  return { ok: `${code} added.` };
}

export async function deleteCourse(slug: string) {
  await requireAdmin();
  const files = await mutateDb((db) => {
    const gone = db.resources.filter((r) => r.courseSlug === slug);
    db.resources = db.resources.filter((r) => r.courseSlug !== slug);
    db.courses = db.courses.filter((c) => c.slug !== slug);
    return gone;
  });
  await Promise.all(files.map((f) => deleteUpload(f.storedName)));
  updateTag(LIBRARY_TAG);
}

export async function addDepartment(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const collegeSlug = String(form.get("college") ?? "");
  const name = String(form.get("name") ?? "").trim();
  if (!collegeSlug || !name) return { error: "College and name are required." };
  const slug = slugify(name);
  const result = await mutateDb((db) => {
    if (!db.colleges.some((c) => c.slug === collegeSlug)) return "no-college";
    if (db.departments.some((d) => d.slug === slug)) return "dup";
    db.departments.push({ slug, collegeSlug, name });
    return "ok";
  });
  if (result === "no-college") return { error: "Unknown college." };
  if (result === "dup") return { error: `${name} already exists.` };
  updateTag(LIBRARY_TAG);
  return { ok: `${name} added.` };
}
