import Link from "next/link";
import { ArrowUpRight, Download, MousePointerClick, Search } from "lucide-react";
import { getLibrary, getStats } from "@/lib/data";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import { Marquee } from "@/components/motion/marquee";
import { Rail } from "@/components/motion/rail";
import { Reveal, SplitWords } from "@/components/motion/reveal";
import { SearchBox } from "@/components/search-box";
import { kindLabel } from "@/lib/types";

export default async function Home() {
  const [lib, stats] = await Promise.all([getLibrary(), getStats()]);

  const codes = lib.courses.map((c) => c.code);
  const half = Math.ceil(codes.length / 2);
  const collegeCards = lib.colleges.map((college) => {
    const depts = lib.departments.filter((d) => d.collegeSlug === college.slug);
    const ids = new Set(depts.map((d) => d.slug));
    const courses = lib.courses.filter((c) => ids.has(c.departmentSlug));
    const cs = new Set(courses.map((c) => c.slug));
    return {
      college,
      depts: depts.length,
      courses: courses.length,
      resources: lib.resources.filter((r) => cs.has(r.courseSlug)).length,
      sample: depts.slice(0, 4).map((d) => d.name),
    };
  });
  const recent = [...lib.resources]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 12);
  const courseBySlug = new Map(lib.courses.map((c) => [c.slug, c]));

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] size-[60vw] rounded-full bg-gold/10 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-24 -rotate-3 space-y-3 font-mono text-5xl font-semibold text-white/[0.035] md:text-7xl"
        >
          <Marquee items={codes.slice(0, half)} />
          <Marquee items={codes.slice(half)} reverse />
          <Marquee items={codes.slice(0, half).reverse()} />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-paper/70">
            <span className="size-1.5 animate-pulse rounded-full bg-leaf" />
            Free for every student · every college
          </p>
          <h1 className="max-w-5xl font-display text-[13vw] leading-[0.88] tracking-tight md:text-[8.5rem]">
            <SplitWords text="Walk into every exam" />
            <br />
            <SplitWords text="already" delay={0.25} />
            <em className="text-gold">
              <SplitWords text="prepared." delay={0.32} />
            </em>
          </h1>
          <div className="mt-10 grid grid-cols-1 items-end gap-10 md:grid-cols-[1.3fr_1fr]">
            <Reveal from="left" delay={0.4} className="min-w-0">
              <SearchBox />
            </Reveal>
            <Reveal from="right" delay={0.5}>
              <p className="max-w-md text-paper/65 md:justify-self-end">
                Past questions, lecture notes and slides for every course, from
                first year to final year. Search, tap, download. No sign-ups, no fees.
              </p>
            </Reveal>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
            {[
              ["Colleges", stats.colleges],
              ["Departments", stats.departments],
              ["Courses", stats.courses],
              ["Resources", stats.resources],
            ].map(([label, value]) => (
              <div key={label} className="bg-ink px-5 py-5">
                <dt className="font-mono text-xs uppercase tracking-widest text-mute">{label}</dt>
                <dd className="mt-1 font-display text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── Colleges: vertical scroll → horizontal slide ───────── */}
      <HorizontalScroll
        className="bg-paper text-ink"
        header={
          <div className="mb-10 flex items-end justify-between gap-6 px-6 md:px-12">
            <h2 className="font-display text-5xl leading-none md:text-7xl">
              Six colleges.
              <br />
              <em className="text-ink/45">One library.</em>
            </h2>
            <Link
              href="/colleges"
              className="hidden items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm transition hover:bg-ink hover:text-paper md:inline-flex"
            >
              All colleges <ArrowUpRight className="size-4" />
            </Link>
          </div>
        }
      >
        {collegeCards.map(({ college, depts, courses, resources, sample }, i) => (
          <Link
            key={college.slug}
            href={`/c/${college.slug}`}
            className="group relative flex h-[58vh] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-paper sm:w-[60vw] md:w-[38vw] md:p-10"
          >
            <div
              className="absolute -right-24 -top-24 size-72 rounded-full opacity-30 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-60"
              style={{ background: college.accent }}
            />
            <div className="relative flex items-start justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-paper/50">
                {String(i + 1).padStart(2, "0")} / {String(lib.colleges.length).padStart(2, "0")}
              </span>
              <ArrowUpRight className="size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:rotate-45" />
            </div>
            <div className="relative">
              <p
                className="font-display text-[6rem] leading-none md:text-[8rem]"
                style={{ color: college.accent }}
              >
                {college.short}
              </p>
              <h3 className="mt-2 text-2xl font-medium">{college.name}</h3>
              <p className="mt-2 max-w-sm text-sm text-paper/60">{college.blurb}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {sample.map((s) => (
                  <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-paper/70">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-widest text-paper/50">
                {depts} depts · {courses} courses · {resources} files
              </p>
            </div>
          </Link>
        ))}
      </HorizontalScroll>

      {/* ───────── How it works ───────── */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:px-8">
        <Reveal from="left">
          <h2 className="max-w-3xl font-display text-5xl leading-[0.95] md:text-7xl">
            Three taps between you and the <em className="text-gold">questions they set last year.</em>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { icon: Search, title: "Search", body: "Type a course code, a title or a department. Results appear as you type." },
            { icon: MousePointerClick, title: "Pick", body: "Every course shows its past questions by year, plus notes, slides and solutions." },
            { icon: Download, title: "Download", body: "One tap. No account, no paywall, no digging through old group chats." },
          ].map((s, i) => (
            <Reveal key={s.title} from="right" delay={i * 0.12}>
              <div className="h-full rounded-3xl border border-white/10 bg-ink-2 p-8">
                <div className="flex items-center justify-between">
                  <s.icon className="size-7 text-gold" />
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                </div>
                <h3 className="mt-12 font-display text-4xl">{s.title}</h3>
                <p className="mt-3 text-paper/60">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Fresh uploads ───────── */}
      <section className="pb-28">
        <Rail
          title={
            <>
              <p className="font-mono text-xs uppercase tracking-widest text-mute">Just added</p>
              <h2 className="mt-2 font-display text-5xl">Fresh in the library</h2>
            </>
          }
          aside={
            <Link href="/search" className="text-sm text-paper/70 hover:text-gold">
              Browse all →
            </Link>
          }
        >
          {recent.length === 0 && (
            <div className="w-full rounded-3xl border border-dashed border-white/15 p-10 text-center text-paper/50">
              The first uploads are on their way. Check back soon.
            </div>
          )}
          {recent.map((r) => {
            const course = courseBySlug.get(r.courseSlug);
            return (
              <Link
                key={r.id}
                href={`/course/${r.courseSlug}`}
                className="group flex w-72 shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-ink-2 p-6 transition hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                  <span className="text-gold">{course?.code}</span>
                  <span className="text-mute">{r.year ?? "—"}</span>
                </div>
                <p className="mt-10 line-clamp-2 text-lg font-medium">{r.title}</p>
                <p className="mt-2 text-sm text-paper/50">{kindLabel(r.kind)}</p>
              </Link>
            );
          })}
        </Rail>
      </section>

      {/* ───────── Campaign ───────── */}
      <section className="relative overflow-hidden bg-gold text-ink">
        <div className="py-6 font-display text-6xl md:text-8xl">
          <Marquee
            items={["Sebastian Egeh", "SRC President", "Access for all", "Pass with flying colours"]}
            separator={<span className="mx-2 inline-block size-4 rounded-full bg-ink" />}
          />
        </div>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-8 md:grid-cols-2 md:px-8">
          <Reveal from="left">
            <h2 className="font-display text-5xl leading-[0.95] md:text-6xl">
              Not a promise. <em>A library you are already using.</em>
            </h2>
          </Reveal>
          <Reveal from="right" delay={0.1}>
            <p className="text-lg text-ink/75">
              Kusasa is the first plank of Sebastian Egeh&apos;s agenda for the SRC: give
              every student, in every college, the same head start before every exam.
              It is live, it is free, and it grows every week.
            </p>
            <Link
              href="/agenda"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition hover:scale-[1.03]"
            >
              Read the full agenda <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
