import type { Metadata } from "next";
import { Suspense } from "react";
import { getLibrary } from "@/lib/data";
import { SearchClient, type SearchIndex } from "./search-client";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage() {
  const lib = await getLibrary();
  const dept = new Map(lib.departments.map((d) => [d.slug, d]));
  const college = new Map(lib.colleges.map((c) => [c.slug, c]));

  const index: SearchIndex = {
    courses: lib.courses.map((c) => {
      const d = dept.get(c.departmentSlug);
      const col = d ? college.get(d.collegeSlug) : undefined;
      return {
        slug: c.slug,
        code: c.code,
        title: c.title,
        level: c.level,
        department: d?.name ?? "",
        college: col?.short ?? "",
        accent: col?.accent ?? "#f2b51d",
        files: lib.resources.filter((r) => r.courseSlug === c.slug).length,
      };
    }),
    resources: lib.resources.map((r) => ({
      id: r.id,
      title: r.title,
      kind: r.kind,
      year: r.year,
      size: r.size,
      downloads: r.downloads,
      courseSlug: r.courseSlug,
      fileName: r.fileName,
      mime: r.mime,
      createdAt: r.createdAt,
    })),
  };

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-6 pb-28 pt-36 md:px-8">
      <Suspense>
        <SearchClient index={index} />
      </Suspense>
    </div>
  );
}
