"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useMemo, useRef, useState, useTransition } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileUp,
  Library as LibraryIcon,
  Loader2,
  LogOut,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { Library } from "@/lib/data";
import { RESOURCE_KINDS, kindLabel, type ResourceKind } from "@/lib/types";
import { Logo } from "@/components/logo";
import { formatBytes } from "@/components/resource-row";
import {
  addCourse,
  addDepartment,
  deleteCourse,
  deleteResource,
  logout,
  uploadResources,
  type ActionState,
} from "./actions";

const TABS = [
  { id: "upload", label: "Upload", icon: Upload },
  { id: "library", label: "Library", icon: LibraryIcon },
  { id: "catalog", label: "Courses & departments", icon: Plus },
] as const;
type Tab = (typeof TABS)[number]["id"];

const field =
  "w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-gold";
const label = "font-mono text-[11px] uppercase tracking-widest text-mute";

export function Dashboard({ lib }: { lib: Library }) {
  const [tab, setTab] = useState<Tab>("upload");
  const [dir, setDir] = useState(1);
  const go = (t: Tab) => {
    setDir(TABS.findIndex((x) => x.id === t) > TABS.findIndex((x) => x.id === tab) ? 1 : -1);
    setTab(t);
  };

  const downloads = lib.resources.reduce((n, r) => n + r.downloads, 0);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="rounded-full bg-gold/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-gold">
              admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="rounded-full px-3 py-1.5 text-sm text-paper/70 hover:text-paper">
              View site <ExternalLink className="ml-1 inline size-3.5" />
            </Link>
            <form action={logout}>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm hover:border-ember hover:text-ember">
                <LogOut className="size-3.5" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
          {[
            ["Files", lib.resources.length],
            ["Downloads", downloads],
            ["Courses", lib.courses.length],
            ["Departments", lib.departments.length],
          ].map(([l, v]) => (
            <div key={l} className="bg-ink-2 px-5 py-4">
              <dt className={label}>{l}</dt>
              <dd className="mt-1 font-display text-4xl">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 inline-flex rounded-full border border-white/10 bg-ink-2 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => go(t.id)}
              className="relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"
            >
              {tab === t.id && (
                <motion.span
                  layoutId="admin-tab"
                  className="absolute inset-0 rounded-full bg-paper"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}
              <t.icon className={`relative size-4 ${tab === t.id ? "text-ink" : "text-paper/60"}`} />
              <span className={`relative hidden sm:inline ${tab === t.id ? "text-ink" : "text-paper/70"}`}>
                {t.label}
              </span>
            </button>
          ))}
        </div>

        <div className="relative mt-8 overflow-hidden">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={tab}
              custom={dir}
              initial={{ x: dir * 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -80, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {tab === "upload" && <UploadPanel lib={lib} />}
              {tab === "library" && <LibraryPanel lib={lib} />}
              {tab === "catalog" && <CatalogPanel lib={lib} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Upload ───────────────────────── */

type Pending = { key: string; file: File; title: string; kind: ResourceKind; year: string };

function guessKind(name: string): ResourceKind {
  const n = name.toLowerCase();
  if (/sol(ution)?s?|answer|marking/.test(n)) return "solutions";
  if (/\.pptx?$|slide/.test(n)) return "slides";
  if (/note|lecture|handout/.test(n)) return "lecture-notes";
  if (/assign|homework|tutorial|problem.?set/.test(n)) return "assignment";
  if (/book|textbook|manual/.test(n)) return "textbook";
  return "past-question";
}

function guessYear(name: string) {
  return name.match(/(?:19|20)\d{2}/)?.[0] ?? "";
}

function prettyTitle(name: string) {
  return name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}

function UploadPanel({ lib }: { lib: Library }) {
  const [college, setCollege] = useState(lib.colleges[0]?.slug ?? "");
  const [dept, setDept] = useState("");
  const [course, setCourse] = useState("");
  const [quick, setQuick] = useState("");
  const [files, setFiles] = useState<Pending[]>([]);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, action, pending] = useActionState<ActionState, FormData>(async (prev, fd) => {
    const res = await uploadResources(prev, fd);
    if (res?.ok) setFiles([]);
    return res;
  }, null);
  const [, startTransition] = useTransition();

  const depts = lib.departments.filter((d) => d.collegeSlug === college);
  const courses = lib.courses.filter((c) => c.departmentSlug === dept);
  const selected = lib.courses.find((c) => c.slug === course);

  const quickMatches = useMemo(() => {
    const q = quick.toLowerCase().replace(/\s+/g, "");
    if (!q) return [];
    return lib.courses
      .filter((c) => (c.code + c.title).toLowerCase().replace(/\s+/g, "").includes(q))
      .slice(0, 6);
  }, [quick, lib.courses]);

  const pickCourse = (slug: string) => {
    const c = lib.courses.find((x) => x.slug === slug);
    if (!c) return;
    const d = lib.departments.find((x) => x.slug === c.departmentSlug);
    if (d) {
      setCollege(d.collegeSlug);
      setDept(d.slug);
    }
    setCourse(slug);
    setQuick("");
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    // copy now: the FileList is live and is emptied when the input resets
    const picked = Array.from(list);
    setFiles((prev) => [
      ...prev,
      ...picked.map((file) => ({
        key: `${file.name}-${file.size}-${Math.random()}`,
        file,
        title: prettyTitle(file.name),
        kind: guessKind(file.name),
        year: guessYear(file.name),
      })),
    ]);
  };

  const update = (key: string, patch: Partial<Pending>) =>
    setFiles((prev) => prev.map((p) => (p.key === key ? { ...p, ...patch } : p)));

  const submit = () => {
    const fd = new FormData();
    fd.set("course", course);
    for (const p of files) {
      fd.append("files", p.file);
      fd.append("titles", p.title);
      fd.append("kinds", p.kind);
      fd.append("years", p.year);
    }
    startTransition(() => action(fd));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
      {/* step 1: course */}
      <section className="space-y-5 rounded-3xl border border-white/10 bg-ink-2 p-6">
        <h2 className="font-display text-3xl">1. Which course?</h2>

        <div className="relative">
          <label className={label}>Quick find</label>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mute" />
            <input
              value={quick}
              onChange={(e) => setQuick(e.target.value)}
              placeholder="Type a code, e.g. coe252"
              className={`${field} pl-9`}
            />
          </div>
          {quickMatches.length > 0 && (
            <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-white/15 bg-ink-3 shadow-2xl">
              {quickMatches.map((c) => (
                <li key={c.slug}>
                  <button
                    type="button"
                    onClick={() => pickCourse(c.slug)}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-white/10"
                  >
                    <span className="font-mono text-gold">{c.code}</span> {c.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <span className={label}>College</span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lib.colleges.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => {
                  setCollege(c.slug);
                  setDept("");
                  setCourse("");
                }}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  college === c.slug ? "border-transparent text-ink" : "border-white/15 text-paper/70 hover:text-paper"
                }`}
                style={college === c.slug ? { background: c.accent } : undefined}
              >
                {c.short}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className={label}>Department</span>
          <select
            value={dept}
            onChange={(e) => {
              setDept(e.target.value);
              setCourse("");
            }}
            className={`${field} mt-2`}
          >
            <option value="">Choose…</option>
            {depts.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={label}>Course</span>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            disabled={!dept}
            className={`${field} mt-2 disabled:opacity-40`}
          >
            <option value="">{dept ? "Choose…" : "Pick a department first"}</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.code} · {c.title}
              </option>
            ))}
          </select>
        </label>

        {selected && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl border border-gold/40 bg-gold/10 p-4"
          >
            <p className="font-mono text-xs text-gold">{selected.code}</p>
            <p className="mt-1 font-medium">{selected.title}</p>
            <p className="mt-1 text-xs text-paper/50">
              Level {selected.level} · Semester {selected.semester} ·{" "}
              {lib.resources.filter((r) => r.courseSlug === selected.slug).length} files already
            </p>
          </motion.div>
        )}
      </section>

      {/* step 2: files */}
      <section className="space-y-5 rounded-3xl border border-white/10 bg-ink-2 p-6">
        <h2 className="font-display text-3xl">2. Drop the files</h2>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            addFiles(e.dataTransfer.files);
          }}
          className={`flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
            drag ? "border-gold bg-gold/10" : "border-white/15 hover:border-white/30"
          }`}
        >
          <FileUp className={`size-10 transition ${drag ? "scale-110 text-gold" : "text-mute"}`} />
          <span className="font-medium">Drag files here, or click to browse</span>
          <span className="text-xs text-paper/45">
            PDF, Word, PowerPoint, images or zip · up to 50 MB each · many at once
          </span>
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.webp,.zip"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />

        <AnimatePresence initial={false}>
          {files.map((p) => (
            <motion.div
              key={p.key}
              layout
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              className="grid gap-3 rounded-2xl border border-white/10 bg-ink p-4 md:grid-cols-[1fr_10rem_6rem_auto]"
            >
              <div className="min-w-0">
                <input
                  value={p.title}
                  onChange={(e) => update(p.key, { title: e.target.value })}
                  className={field}
                  aria-label="Title"
                />
                <p className="mt-1 truncate text-xs text-paper/40">
                  {p.file.name} · {formatBytes(p.file.size)}
                </p>
              </div>
              <select
                value={p.kind}
                onChange={(e) => update(p.key, { kind: e.target.value as ResourceKind })}
                className={field}
                aria-label="Type"
              >
                {RESOURCE_KINDS.map((k) => (
                  <option key={k.value} value={k.value}>
                    {k.label}
                  </option>
                ))}
              </select>
              <input
                value={p.year}
                onChange={(e) => update(p.key, { year: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                placeholder="Year"
                inputMode="numeric"
                className={field}
                aria-label="Year"
              />
              <button
                type="button"
                aria-label="Remove"
                onClick={() => setFiles((prev) => prev.filter((x) => x.key !== p.key))}
                className="grid size-10 place-items-center self-start rounded-xl text-paper/50 hover:bg-white/10 hover:text-ember"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Feedback state={state} />
          <button
            type="button"
            onClick={submit}
            disabled={pending || !course || files.length === 0}
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-ink transition hover:brightness-110 disabled:opacity-40"
          >
            {pending ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
            {pending ? "Uploading…" : `Publish ${files.length || ""} file${files.length === 1 ? "" : "s"}`}
          </button>
        </div>
      </section>
    </div>
  );
}

function Feedback({ state }: { state: ActionState }) {
  if (!state) return null;
  return (
    <motion.p
      key={state.ok ?? state.error}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`inline-flex items-center gap-2 text-sm ${state.ok ? "text-leaf" : "text-ember"}`}
    >
      {state.ok && <CheckCircle2 className="size-4" />}
      {state.ok ?? state.error}
    </motion.p>
  );
}

/* ───────────────────────── Library ───────────────────────── */

function LibraryPanel({ lib }: { lib: Library }) {
  const [q, setQ] = useState("");
  const [busy, startTransition] = useTransition();
  const [removing, setRemoving] = useState<string | null>(null);
  const course = useMemo(() => new Map(lib.courses.map((c) => [c.slug, c])), [lib.courses]);

  const rows = lib.resources.filter((r) => {
    const c = course.get(r.courseSlug);
    return `${r.title} ${c?.code} ${c?.title} ${r.year}`.toLowerCase().includes(q.toLowerCase());
  });

  return (
    <section className="rounded-3xl border border-white/10 bg-ink-2 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl">Everything published</h2>
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mute" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter…" className={`${field} pl-9`} />
        </div>
      </div>
      {rows.length === 0 ? (
        <p className="mt-8 text-paper/50">No files yet. Head to Upload to add the first ones.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className={label}>
              <tr className="border-b border-white/10">
                <th className="py-3 font-normal">Title</th>
                <th className="py-3 font-normal">Course</th>
                <th className="py-3 font-normal">Type</th>
                <th className="py-3 font-normal">Year</th>
                <th className="py-3 font-normal">Size</th>
                <th className="py-3 font-normal">↓</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={`border-b border-white/5 ${removing === r.id && busy ? "opacity-30" : ""}`}>
                  <td className="max-w-xs truncate py-3 pr-4">
                    <a href={`/api/files/${r.id}`} className="hover:text-gold">
                      {r.title}
                    </a>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-gold">{course.get(r.courseSlug)?.code}</td>
                  <td className="py-3 pr-4 text-paper/70">{kindLabel(r.kind)}</td>
                  <td className="py-3 pr-4 text-paper/70">{r.year ?? "—"}</td>
                  <td className="py-3 pr-4 text-paper/70">{formatBytes(r.size)}</td>
                  <td className="py-3 pr-4 text-paper/70">{r.downloads}</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      aria-label={`Delete ${r.title}`}
                      onClick={() => {
                        if (!confirm(`Delete “${r.title}”? This cannot be undone.`)) return;
                        setRemoving(r.id);
                        startTransition(() => deleteResource(r.id));
                      }}
                      className="rounded-lg p-2 text-paper/40 hover:bg-ember/15 hover:text-ember"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/* ───────────────────────── Catalog ───────────────────────── */

function CatalogPanel({ lib }: { lib: Library }) {
  const [courseState, courseAction, coursePending] = useActionState(addCourse, null);
  const [deptState, deptAction, deptPending] = useActionState(addDepartment, null);
  const [college, setCollege] = useState(lib.colleges[0]?.slug ?? "");
  const [filter, setFilter] = useState("");
  const [, startTransition] = useTransition();

  const deptsByCollege = lib.colleges.map((c) => ({
    college: c,
    depts: lib.departments.filter((d) => d.collegeSlug === c.slug),
  }));
  const deptName = new Map(lib.departments.map((d) => [d.slug, d.name]));
  const filtered = lib.courses.filter((c) =>
    `${c.code} ${c.title} ${deptName.get(c.departmentSlug)}`.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form action={courseAction} className="space-y-4 rounded-3xl border border-white/10 bg-ink-2 p-6">
        <h2 className="font-display text-3xl">Add a course</h2>
        <label className="block">
          <span className={label}>Department</span>
          <select name="department" required className={`${field} mt-2`} defaultValue="">
            <option value="" disabled>
              Choose…
            </option>
            {deptsByCollege.map(({ college, depts }) => (
              <optgroup key={college.slug} label={college.name}>
                {depts.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-[8rem_1fr] gap-3">
          <label className="block">
            <span className={label}>Code</span>
            <input name="code" required placeholder="COE 252" className={`${field} mt-2 uppercase`} />
          </label>
          <label className="block">
            <span className={label}>Title</span>
            <input name="title" required placeholder="Data Structures" className={`${field} mt-2`} />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className={label}>Level</span>
            <select name="level" className={`${field} mt-2`} defaultValue="100">
              {[100, 200, 300, 400, 500, 600].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={label}>Semester</span>
            <select name="semester" className={`${field} mt-2`} defaultValue="1">
              <option value="1">First</option>
              <option value="2">Second</option>
            </select>
          </label>
        </div>
        <div className="flex items-center justify-between gap-4">
          <Feedback state={courseState} />
          <button
            disabled={coursePending}
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:bg-gold disabled:opacity-50"
          >
            {coursePending ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />} Add course
          </button>
        </div>
      </form>

      <form action={deptAction} className="space-y-4 rounded-3xl border border-white/10 bg-ink-2 p-6">
        <h2 className="font-display text-3xl">Add a department</h2>
        <div>
          <span className={label}>College</span>
          <input type="hidden" name="college" value={college} />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lib.colleges.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCollege(c.slug)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  college === c.slug ? "border-transparent text-ink" : "border-white/15 text-paper/70"
                }`}
                style={college === c.slug ? { background: c.accent } : undefined}
              >
                {c.short}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className={label}>Department name</span>
          <input name="name" required placeholder="Telecommunication Engineering" className={`${field} mt-2`} />
        </label>
        <div className="flex items-center justify-between gap-4">
          <Feedback state={deptState} />
          <button
            disabled={deptPending}
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:bg-gold disabled:opacity-50"
          >
            {deptPending ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />} Add department
          </button>
        </div>
      </form>

      <section className="rounded-3xl border border-white/10 bg-ink-2 p-6 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl">All courses ({lib.courses.length})</h2>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mute" />
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter…" className={`${field} pl-9`} />
          </div>
        </div>
        <ul className="mt-6 max-h-[28rem] divide-y divide-white/5 overflow-y-auto">
          {filtered.map((c) => (
            <li key={c.slug} className="flex items-center gap-4 py-2.5 text-sm">
              <span className="w-24 shrink-0 font-mono text-xs text-gold">{c.code}</span>
              <span className="min-w-0 flex-1 truncate">{c.title}</span>
              <span className="hidden truncate text-xs text-paper/40 md:block">{deptName.get(c.departmentSlug)}</span>
              <span className="w-10 text-right text-xs text-paper/40">{c.level}</span>
              <button
                type="button"
                aria-label={`Delete ${c.code}`}
                onClick={() => {
                  const n = lib.resources.filter((r) => r.courseSlug === c.slug).length;
                  if (!confirm(`Delete ${c.code}${n ? ` and its ${n} files` : ""}?`)) return;
                  startTransition(() => deleteCourse(c.slug));
                }}
                className="rounded-lg p-1.5 text-paper/30 hover:bg-ember/15 hover:text-ember"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
