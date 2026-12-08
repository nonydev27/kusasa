import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCourse } from "@/lib/data";
import { Crumbs } from "@/components/crumbs";
import { CourseResources } from "@/components/course-resources";
import { Rail } from "@/components/motion/rail";
import { SplitWords } from "@/components/motion/reveal";
import { PageSkeleton } from "@/components/page-skeleton";

type Params = PageProps<"/course/[slug]">["params"];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const data = await getCourse((await params).slug);
  return data
    ? { title: `${data.course.code} ${data.course.title}`, description: `Past questions, notes and slides for ${data.course.code} ${data.course.title}.` }
    : { title: "Course" };
}

export default function CoursePage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Course params={params} />
    </Suspense>
  );
}

async function Course({ params }: { params: Params }) {
  const data = await getCourse((await params).slug);
  if (!data) notFound();
  const { course, department, college, resources, siblings } = data;
  const pq = resources.filter((r) => r.kind === "past-question");
  const years = pq.map((r) => r.year).filter(Boolean) as number[];

  return (
    <div className="pb-28 pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Crumbs
          items={[
            { href: "/colleges", label: "Colleges" },
            { href: `/c/${college.slug}`, label: college.short },
            { href: `/c/${college.slug}/${department.slug}`, label: department.name },
            { label: course.code },
          ]}
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div>
            <p className="font-mono text-lg tracking-widest" style={{ color: college.accent }}>
              {course.code}
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[0.95] md:text-7xl">
              <SplitWords text={course.title} />
            </h1>
          </div>
          <dl className="grid grid-cols-3 gap-px self-end overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-center lg:grid-cols-1 lg:text-left">
            {[
              ["Level", `${course.level} · Sem ${course.semester}`],
              ["Past questions", pq.length],
              ["Years covered", years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "—"],
            ].map(([l, v]) => (
              <div key={l} className="bg-ink px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-mute">{l}</dt>
                <dd className="mt-0.5 text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14">
          <CourseResources resources={resources} />
        </div>
      </div>

      {siblings.length > 0 && (
        <div className="mt-24">
          <Rail title={<h2 className="font-display text-4xl">More from {department.name}</h2>}>
            {siblings.map((c) => (
              <Link
                key={c.slug}
                href={`/course/${c.slug}`}
                className="flex h-40 w-60 shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-ink-2 p-5 transition hover:-translate-y-1 hover:border-gold/60"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-gold">{c.code}</span>
                <span className="font-medium leading-snug">{c.title}</span>
              </Link>
            ))}
          </Rail>
        </div>
      )}
    </div>
  );
}
