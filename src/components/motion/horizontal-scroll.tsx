"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Pins a section and converts vertical scrolling into horizontal travel
 * of its track. Section height is derived from the track's overflow so the
 * slide speed always feels the same.
 */
export function HorizontalScroll({
  children,
  header,
  className = "",
}: {
  children: ReactNode;
  header?: ReactNode;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {header}
        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 px-6 md:px-12">
          {children}
        </motion.div>
        <div className="mx-6 mt-10 h-px bg-white/10 md:mx-12">
          <motion.div style={{ width: bar }} className="h-px bg-gold" />
        </div>
      </div>
    </section>
  );
}
