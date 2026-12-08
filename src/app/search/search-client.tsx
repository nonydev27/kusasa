"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { PublicResource } from "@/lib/data";
import { RESOURCE_KINDS, type ResourceKind } from "@/lib/types";
import { ResourceRow } from "@/components/resource-row";

export type SearchIndex = {
  courses: {
    slug: string;
    code: string;
    title: string;
    level: number;
    department: string;
    college: string;
    accent: string;
    files: number;
  }[];
  resources: PublicResource[];
};

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s]/g, " ");
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function score(haystack: string, compact: string, tokens: string[], q: string) {
  if (!tokens.length) return 0;
  let s = 0;
  for (const t of tokens) {
    if (!haystack.includes(t)) return -1;
    s += haystack.startsWith(t) ? 3 : 1;
  }
  const sq = squash(q);
  if (sq && compact.startsWith(sq)) s += 10;
  else if (sq && compact.includes(sq)) s += 4;
  return s;
}

export function SearchClient({ index }: { index: SearchIndex }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [kind, setKind] = useState<ResourceKind | "all">("all");
  const dq = useDeferredValue(q);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => inputRef.current?.focus(), []);

  // keep the URL shareable without adding history entries per keystroke
  useEffect(() => {
    const t = setTimeout(() => {
      const url = dq.trim() ? `/search?q=${encodeURIComponent(dq.trim())}` : "/search";
      router.replace(url, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [dq, router]);

  const courseBySlug = useMemo(() => new Map(index.courses.map((c) => [c.slug, c])), [index]);

  const { courses, resources } = useMemo(() => {
    const tokens = norm(dq).split(/\s+/).filter(Boolean);
    const courses = index.courses
      .map((c) => {
        const hay = norm(`${c.code} ${c.title} ${c.department} ${c.college}`);
        return { c, s: score(hay, squash(c.code + c.title), tokens, dq) };
      })
      .filter((x) => (tokens.length ? x.s > 0 : true))
      .sort((a, b) => b.s - a.s || b.c.files - a.c.files)
      .slice(0, tokens.length ? 30 : 12)
      .map((x) => x.c);

    const resources = index.resources
      .filter((r) => kind === "all" || r.kind === kind)
      .map((r) => {
        const c = courseBySlug.get(r.courseSlug);
        const hay = norm(`${r.title} ${r.year ?? ""} ${c?.code ?? ""} ${c?.title ?? ""} ${c?.department ?? ""}`);
        return { r, s: score(hay, squash((c?.code ?? "") + r.title), tokens, dq) };
      })
      .filter((x) => (tokens.length ? x.s > 0 : true))
      .sort((a, b) => b.s - a.s || (b.r.year ?? 0) - (a.r.year ?? 0))
      .slice(0, 50)
      .map((x) => x.r);

    return { courses, resources };
  }, [dq, kind, index, courseBySlug]);

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-mute">Search the library</p>
      <label className="mt-4 flex items-center gap-4 border-b border-white/15 pb-4 focus-within:border-gold">
        <Search className="size-8 shrink-0 text-mute md:size-10" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Course code, title, department…"
          className="min-w-0 flex-1 bg-transparent font-display text-4xl outline-none placeholder:text-white/20 md:text-7xl"
        />
        {q && (
          <button type="button" aria-label="Clear" onClick={() => setQ("")} className="rounded-full p-2 hover:bg-white/10">
            <X className="size-6" />
          </button>
        )}
      </label>

      <section className="mt-12">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-mute">
          Courses {dq && <span className="text-paper/60">· {courses.length}</span>}
        </h2>
        {courses.length === 0 ? (
          <p className="text-paper/50">No course matches “{dq}”. Try just the code, like “MATH 152”.</p>
        ) : (
          <div className="no-scrollbar -mx-6 flex snap-x gap-3 overflow-x-auto px-6 pb-2 md:-mx-8 md:px-8">
            <AnimatePresence initial={false} mode="popLayout">
              {courses.map((c, i) => (
                <motion.div
                  key={c.slug}
                  layout
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: Math.min(i, 8) * 0.03 } }}
                  exit={{ opacity: 0, x: -30 }}
                  className="shrink-0 snap-start"
                >
                  <Link
                    href={`/course/${c.slug}`}
                    className="flex h-44 w-60 flex-col justify-between rounded-3xl border border-white/10 bg-ink-2 p-5 transition hover:-translate-y-1 hover:border-gold/60"
                  >
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                      <span style={{ color: c.accent }}>{c.code}</span>
                      <span className="text-mute">{c.college}</span>
                    </div>
                    <div>
                      <p className="font-medium leading-snug">{c.title}</p>
                      <p className="mt-2 truncate text-xs text-paper/45">
                        {c.department} · {c.files} files
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      <section className="mt-16">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-mute">
            Files <span className="text-paper/60">· {resources.length}</span>
          </h2>
          <div className="no-scrollbar flex gap-1 overflow-x-auto">
            {[{ value: "all" as const, label: "All" }, ...RESOURCE_KINDS].map((k) => (
              <button
                key={k.value}
                type="button"
                onClick={() => setKind(k.value)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs transition ${
                  kind === k.value ? "bg-paper text-ink" : "text-paper/60 hover:text-paper"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
        </div>
        {resources.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-white/15 p-10 text-center text-paper/50">
            No files match yet.
          </p>
        ) : (
          resources.map((r) => {
            const c = courseBySlug.get(r.courseSlug);
            return (
              <ResourceRow key={r.id} resource={r} courseCode={c?.code} courseHref={`/course/${r.courseSlug}`} />
            );
          })
        )}
      </section>
    </div>
  );
}
