import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDepartment } from "@/lib/data";
import { Crumbs } from "@/components/crumbs";
import { Rail } from "@/components/motion/rail";
import { SplitWords } from "@/components/motion/reveal";
import { PageSkeleton } from "@/components/page-skeleton";

type Params = PageProps<"/c/[college]/[dept]">["params"];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { college, dept } = await params;
  const data = await getDepartment(college, dept);
  return { title: data?.department.name ?? "Department" };
}

export default function DepartmentPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Department params={params} />
    </Suspense>
  );
}

async function Department({ params }: { params: Params }) {
  const p = await params;
  const data = await getDepartment(p.college, p.dept);
  if (!data) notFound();
  const { college, department, courses } = data;

  const levels = [...new Set(courses.map((c) => c.level))].sort((a, b) => a - b);

  return (
    <div className="pb-28 pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Crumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/colleges", label: "Colleges" },
            { href: `/c/${college.slug}`, label: college.short },
            { label: department.name },
          ]}
        />
        <h1 className="mt-8 max-w-5xl font-display text-6xl leading-[0.92] md:text-8xl">
          <SplitWords text={department.name} />
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-mute">
          {courses.length} courses · {courses.reduce((n, c) => n + c.resourceCount, 0)} files
        </p>
      </div>

      {levels.length === 0 && (
        <p className="mx-auto mt-16 max-w-7xl px-6 text-paper/50 md:px-8">
          No courses listed here yet. They will appear as soon as they are added.
        </p>
      )}

      <div className="mt-16 space-y-16">
        {levels.map((level) => (
          <Rail
            key={level}
            title={
              <h2 className="flex items-baseline gap-3">
                <span className="font-display text-5xl" style={{ color: college.accent }}>
                  {level}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-mute">Level</span>
              </h2>
            }
          >
            {courses
              .filter((c) => c.level === level)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/course/${c.slug}`}
                  className="group flex h-56 w-64 shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-ink-2 p-6 transition duration-500 hover:-translate-y-1 hover:border-[var(--accent)] md:w-72"
                  style={{ ["--accent" as string]: college.accent }}
                >
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                    <span style={{ color: college.accent }}>{c.code}</span>
                    <span className="text-mute">Sem {c.semester}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium leading-snug">{c.title}</h3>
                    <p className="mt-3 flex items-center gap-2 text-sm text-paper/50">
                      <span
                        className={`size-1.5 rounded-full ${c.resourceCount ? "bg-leaf" : "bg-white/20"}`}
                      />
                      {c.resourceCount ? `${c.resourceCount} files ready` : "Awaiting uploads"}
                    </p>
                  </div>
                </Link>
              ))}
          </Rail>
        ))}
      </div>
    </div>
  );
}
