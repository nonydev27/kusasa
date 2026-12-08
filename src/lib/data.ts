import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { readDb } from "./db";
import type { College, Course, Department, Resource } from "./types";

export const LIBRARY_TAG = "library";

export type PublicResource = Omit<Resource, "storedName">;

export type Library = {
  colleges: College[];
  departments: Department[];
  courses: Course[];
  resources: PublicResource[];
};

/** The whole catalog, cached until an admin changes something. */
export async function getLibrary(): Promise<Library> {
  "use cache";
  cacheLife("max");
  cacheTag(LIBRARY_TAG);

  const db = await readDb();
  return {
    colleges: db.colleges,
    departments: db.departments,
    courses: [...db.courses].sort((a, b) => a.level - b.level || a.code.localeCompare(b.code)),
    resources: db.resources
      .map((r) => {
        const { storedName, ...rest } = r;
        void storedName;
        return rest;
      })
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.createdAt.localeCompare(a.createdAt)),
  };
}

export async function getCollege(slug: string) {
  const lib = await getLibrary();
  const college = lib.colleges.find((c) => c.slug === slug);
  if (!college) return null;
  const departments = lib.departments.filter((d) => d.collegeSlug === slug);
  const deptSlugs = new Set(departments.map((d) => d.slug));
  const courses = lib.courses.filter((c) => deptSlugs.has(c.departmentSlug));
  const courseSlugs = new Set(courses.map((c) => c.slug));
  const resourceCount = lib.resources.filter((r) => courseSlugs.has(r.courseSlug)).length;

  return {
    college,
    departments: departments.map((d) => {
      const dc = courses.filter((c) => c.departmentSlug === d.slug);
      const ids = new Set(dc.map((c) => c.slug));
      return {
        ...d,
        courseCount: dc.length,
        resourceCount: lib.resources.filter((r) => ids.has(r.courseSlug)).length,
      };
    }),
    courseCount: courses.length,
    resourceCount,
  };
}

export async function getDepartment(collegeSlug: string, deptSlug: string) {
  const lib = await getLibrary();
  const college = lib.colleges.find((c) => c.slug === collegeSlug);
  const department = lib.departments.find(
    (d) => d.slug === deptSlug && d.collegeSlug === collegeSlug,
  );
  if (!college || !department) return null;
  const courses = lib.courses
    .filter((c) => c.departmentSlug === deptSlug)
    .map((c) => ({
      ...c,
      resourceCount: lib.resources.filter((r) => r.courseSlug === c.slug).length,
    }));
  return { college, department, courses };
}

export async function getCourse(slug: string) {
  const lib = await getLibrary();
  const course = lib.courses.find((c) => c.slug === slug);
  if (!course) return null;
  const department = lib.departments.find((d) => d.slug === course.departmentSlug)!;
  const college = lib.colleges.find((c) => c.slug === department?.collegeSlug)!;
  const resources = lib.resources.filter((r) => r.courseSlug === slug);
  const siblings = lib.courses
    .filter((c) => c.departmentSlug === course.departmentSlug && c.slug !== slug)
    .slice(0, 8);
  return { course, department, college, resources, siblings };
}

export async function getStats() {
  const lib = await getLibrary();
  return {
    colleges: lib.colleges.length,
    departments: lib.departments.length,
    courses: lib.courses.length,
    resources: lib.resources.length,
    pastQuestions: lib.resources.filter((r) => r.kind === "past-question").length,
    downloads: lib.resources.reduce((n, r) => n + r.downloads, 0),
  };
}
