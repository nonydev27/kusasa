"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Native horizontal scroller with snap, drag-to-scroll and arrow controls. */
export function Rail({
  children,
  title,
  aside,
}: {
  children: ReactNode;
  title?: ReactNode;
  aside?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const nudge = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {(title || aside) && (
        <div className="mb-5 flex items-end justify-between gap-4 px-6 md:px-12">
          <div>{title}</div>
          <div className="flex items-center gap-3">
            {aside}
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                aria-label="Scroll left"
                onClick={() => nudge(-1)}
                disabled={edges.start}
                className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-gold hover:text-gold disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-inherit"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll right"
                onClick={() => nudge(1)}
                disabled={edges.end}
                className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-gold hover:text-gold disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-inherit"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
      <div
        ref={ref}
        onScroll={update}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !ref.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) d.moved = true;
          ref.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          setTimeout(() => (drag.current = null));
        }}
        onPointerLeave={() => (drag.current = null)}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:scroll-px-12 md:px-12 [&>*]:snap-start"
      >
        {children}
      </div>
    </div>
  );
}
