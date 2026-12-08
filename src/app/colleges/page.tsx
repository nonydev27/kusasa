import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCollege, getLibrary } from "@/lib/data";
import { Reveal, SplitWords } from "@/components/motion/reveal";
import { Crumbs } from "@/components/crumbs";

export const metadata: Metadata = { title: "Colleges" };

export default async function CollegesPage() {
  const lib = await getLibrary();
  const colleges = await Promise.all(lib.colleges.map((c) => getCollege(c.slug)));

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-8">
      <Crumbs items={[{ href: "/", label: "Home" }, { label: "Colleges" }]} />
      <h1 className="mt-6 font-display text-6xl leading-[0.9] md:text-8xl">
        <SplitWords text="Pick your" />
        <em className="text-gold">
          <SplitWords text="college." delay={0.15} />
        </em>
      </h1>

      <div className="mt-16 border-t border-white/10">
        {colleges.map((data, i) => {
          if (!data) return null;
          const { college, departments, courseCount, resourceCount } = data;
          return (
            <Reveal key={college.slug} from={i % 2 ? "right" : "left"} delay={i * 0.05}>
              <Link
                href={`/c/${college.slug}`}
                className="group relative grid items-center gap-4 overflow-hidden border-b border-white/10 py-8 md:grid-cols-[8rem_1fr_auto]"
              >
                <span
                  className="absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
                  style={{ background: college.accent }}
                />
                <span className="relative font-display text-5xl transition-colors duration-500 group-hover:text-ink md:pl-4">
                  {college.short}
                </span>
                <span className="relative transition-colors duration-500 group-hover:text-ink">
                  <span className="block text-2xl font-medium md:text-3xl">{college.name}</span>
                  <span className="mt-1 block text-sm text-paper/55 transition-colors group-hover:text-ink/70">
                    {college.blurb}
                  </span>
                </span>
                <span className="relative flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-paper/50 transition-colors group-hover:text-ink md:pr-4">
                  <span>{departments.length} depts</span>
                  <span>{courseCount} courses</span>
                  <span>{resourceCount} files</span>
                  <ArrowUpRight className="size-6 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
