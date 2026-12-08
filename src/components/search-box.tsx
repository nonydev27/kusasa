"use client";

import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBox({
  defaultValue = "",
  placeholder = "Try “COE 252”, “Thermodynamics” or “Law of Contract”",
  size = "lg",
}: {
  defaultValue?: string;
  placeholder?: string;
  size?: "lg" | "md";
}) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue);

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className={`group flex w-full items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] pl-5 pr-2 backdrop-blur transition focus-within:border-gold/70 focus-within:bg-white/[0.07] ${
        size === "lg" ? "py-2 text-lg" : "py-1.5 text-base"
      }`}
    >
      <Search className="size-5 shrink-0 text-mute transition group-focus-within:text-gold" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label="Search courses and resources"
        className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-paper/35"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-gold"
      >
        <span className="hidden sm:inline">Search</span> <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
