"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "./logo";

const links = [
  { href: "/colleges", label: "Colleges" },
  { href: "/search", label: "Search" },
  { href: "/agenda", label: "The Agenda" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setScrolled(y > 24);
  });

  if (pathname.startsWith("/admin")) return null;

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8"
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-2.5 transition-colors duration-500 ${
          scrolled
            ? "border-white/10 bg-ink/70 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="relative rounded-full px-4 py-1.5 text-sm text-paper/80 transition-colors hover:text-paper"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95"
        >
          <Search className="size-4" />
          <span className="hidden sm:inline">Find a course</span>
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="ml-2 grid size-9 place-items-center rounded-full border border-white/15 md:hidden"
        >
          <Menu className="size-4" />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-gold p-6 text-ink md:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid size-10 place-items-center rounded-full bg-ink text-paper"
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-auto space-y-2">
              {[{ href: "/", label: "Home" }, ...links].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="font-display text-6xl leading-tight">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 font-mono text-xs uppercase tracking-widest text-ink/60">Sebastian Egeh · SRC President</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
