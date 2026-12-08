import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { candidate, planks } from "@/content/agenda";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import { Marquee } from "@/components/motion/marquee";
import { Reveal, SplitWords } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "The Agenda",
  description: `${candidate.name} for ${candidate.office}: ${candidate.slogan}`,
};

export default function AgendaPage() {
  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-36">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[50vw] rounded-full bg-leaf/15 blur-[140px]" />
        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">
            {candidate.name} · for {candidate.office}
          </p>
          <h1 className="mt-6 font-display text-[14vw] leading-[0.85] md:text-[10rem]">
            <SplitWords text="Access for all." />
            <br />
            <em className="text-gold">
              <SplitWords text="Excellence for each." delay={0.2} />
            </em>
          </h1>
          <Reveal from="left" delay={0.4}>
            <p className="mt-10 max-w-2xl text-lg text-paper/70">{candidate.intro}</p>
          </Reveal>
        </div>
      </section>

      <HorizontalScroll
        header={
          <div className="mb-10 px-6 md:px-12">
            <p className="font-mono text-xs uppercase tracking-widest text-mute">The agenda</p>
            <h2 className="mt-2 font-display text-5xl md:text-7xl">Six planks. One promise.</h2>
          </div>
        }
      >
        {planks.map((p) => (
          <article
            key={p.number}
            className={`flex h-[60vh] w-[84vw] shrink-0 flex-col justify-between rounded-[2rem] p-8 sm:w-[60vw] md:w-[40vw] md:p-10 ${
              p.status === "live" ? "bg-gold text-ink" : "border border-white/10 bg-ink-2"
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-7xl leading-none opacity-30">{p.number}</span>
              <span
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${
                  p.status === "live" ? "bg-ink text-gold" : "border border-white/15 text-paper/60"
                }`}
              >
                {p.status === "live" ? "● Live now" : "Planned"}
              </span>
            </div>
            <div>
              <h3 className="font-display text-4xl leading-tight md:text-5xl">{p.title}</h3>
              <p className={`mt-3 ${p.status === "live" ? "text-ink/70" : "text-paper/60"}`}>{p.summary}</p>
              <ul className="mt-6 space-y-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm">
                    <Check className={`mt-0.5 size-4 shrink-0 ${p.status === "live" ? "" : "text-gold"}`} />
                    {pt}
                  </li>
                ))}
              </ul>
              {p.status === "live" && (
                <Link href="/search" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-paper">
                  Try it now <ArrowUpRight className="size-4" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </HorizontalScroll>

      <section className="border-y border-white/10 py-10 font-display text-5xl text-paper/80 md:text-7xl">
        <Marquee
          items={["Vote Sebastian Egeh", "SRC President", candidate.slogan]}
          separator={<span className="mx-2 inline-block size-3 rounded-full bg-gold" />}
        />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 md:px-8">
        <Reveal from="up">
          <h2 className="max-w-4xl font-display text-5xl leading-[0.95] md:text-7xl">
            Judge the agenda by what is <em className="text-gold">already built.</em>
          </h2>
          <p className="mt-6 max-w-xl text-paper/65">
            Kusasa was built before a single vote was cast. Use it this semester,
            then decide what the rest of this agenda is worth.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/search" className="rounded-full bg-gold px-6 py-3 font-medium text-ink transition hover:scale-[1.03]">
              Find your course
            </Link>
            <Link href="/colleges" className="rounded-full border border-white/15 px-6 py-3 transition hover:border-gold hover:text-gold">
              Browse colleges
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
