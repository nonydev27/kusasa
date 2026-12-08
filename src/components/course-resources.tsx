"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { PublicResource } from "@/lib/data";
import { RESOURCE_KINDS, type ResourceKind } from "@/lib/types";
import { ResourceRow } from "./resource-row";

export function CourseResources({ resources }: { resources: PublicResource[] }) {
  const kinds = RESOURCE_KINDS.filter((k) => resources.some((r) => r.kind === k.value));
  const [active, setActive] = useState<ResourceKind | "all">("all");
  const tabs = [{ value: "all" as const, label: "Everything" }, ...kinds];
  const shown = active === "all" ? resources : resources.filter((r) => r.kind === active);

  if (resources.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/15 p-12 text-center">
        <p className="font-display text-3xl">Nothing here yet.</p>
        <p className="mt-2 text-paper/55">
          Have past questions for this course? Send them to your course rep and they will be up within the week.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
        {tabs.map((t) => {
          const count = t.value === "all" ? resources.length : resources.filter((r) => r.kind === t.value).length;
          return (
            <button
              key={t.value}
              type="button"
              onClick={() => setActive(t.value)}
              className="relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors"
            >
              {active === t.value && (
                <motion.span
                  layoutId="kind-pill"
                  className="absolute inset-0 rounded-full bg-paper"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className={`relative ${active === t.value ? "text-ink" : "text-paper/70 hover:text-paper"}`}>
                {t.label} <span className="opacity-50">{count}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {shown.map((r) => (
              <ResourceRow key={r.id} resource={r} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
