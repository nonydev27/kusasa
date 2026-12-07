"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div className="space-y-4">
          <Logo className="text-4xl" />
          <p className="max-w-sm text-sm leading-relaxed text-paper/60">
            Kusasa means <em className="font-display text-base text-paper">tomorrow</em>.
            A free library of past questions, notes and slides for every
            course on campus, built so no student walks into an exam unprepared.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-mute">Explore</p>
          <ul className="space-y-2 text-paper/80">
            <li><Link className="hover:text-gold" href="/colleges">Colleges</Link></li>
            <li><Link className="hover:text-gold" href="/search">Search</Link></li>
            <li><Link className="hover:text-gold" href="/agenda">The Agenda</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-mute">Contribute</p>
          <ul className="space-y-2 text-paper/80">
            <li><Link className="hover:text-gold" href="/admin">Admin upload</Link></li>
          </ul>
        </div>
      </div>
      <div className="pointer-events-none select-none overflow-hidden whitespace-nowrap pb-4 font-display text-[22vw] leading-[0.8] text-white/[0.04]">
        kusasa
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 px-6 py-6 text-xs text-mute md:flex-row md:px-8">
        <p>© Kusasa. Free, forever, for students.</p>
        <p>An initiative of the Sebastian Egeh for SRC President campaign.</p>
      </div>
    </footer>
  );
}
