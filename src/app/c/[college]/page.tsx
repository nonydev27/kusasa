import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { getCollege } from "@/lib/data";
import { Crumbs } from "@/components/crumbs";
import { Rail } from "@/components/motion/rail";
import { SplitWords } from "@/components/motion/reveal";
import { PageSkeleton } from "@/components/page-skeleton";

export async function generateMetadata({ params }: PageProps<"/c/[college]">): Promise<Metadata> {
  const data = await getCollege((await params).college);
  return { title: data?.college.name ?? "College" };
}

export default function CollegePage({ params }: PageProps<"/c/[college]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <College params={params} />
    </Suspense>
  );
}

async function College({ params }: { params: PageProps<"/c/[college]">["params"] }) {
  const data = await getCollege((await params).college);
  if (!data) notFound();
  const { college, departments, courseCount, resourceCount } = data;

  return (
    <div className="pb-28 pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Crumbs items={[{ href: "/", label: "Home" }, { href: "/colleges", label: "Colleges" }, { label: college.short }]} />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-display text-[7rem] leading-none md:text-[11rem]" style={{ color: college.accent }}>
              <SplitWords text={college.short} />
            </p>
            <h1 className="mt-2 max-w-3xl text-3xl font-medium md:text-4xl">{college.name}</h1>
            <p className="mt-3 max-w-xl text-paper/60">{college.blurb}</p>
          </div>
          <dl className="flex gap-10 font-mono text-xs uppercase tracking-widest text-mute">
            {[["Departments", departments.length], ["Courses", courseCount], ["Files", resourceCount]].map(([l, v]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd className="mt-1 font-display text-5xl normal-case tracking-normal text-paper">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-20">
        <Rail
          title={<h2 className="font-display text-4xl md:text-5xl">Departments</h2>}
          aside={<span className="hidden text-sm text-mute sm:inline">Drag or scroll sideways →</span>}
        >
          {departments.map((d, i) => (
            <Link
              key={d.slug}
              href={`/c/${college.slug}/${d.slug}`}
              className="group relative flex h-80 w-72 shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink-2 p-6 transition duration-500 hover:-translate-y-1 md:w-80"
            >
              <span
                className="absolute inset-x-0 bottom-0 h-0 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:h-full"
                style={{ background: college.accent }}
              />
              <div className="relative flex items-center justify-between font-mono text-xs text-mute transition-colors group-hover:text-ink/70">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
              </div>
              <div className="relative transition-colors duration-500 group-hover:text-ink">
                <h3 className="font-display text-3xl leading-tight">{d.name}</h3>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest opacity-60">
                  {d.courseCount} courses · {d.resourceCount} files
                </p>
              </div>
            </Link>
          ))}
        </Rail>
      </div>
    </div>
  );
}
