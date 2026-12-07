import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-baseline gap-0.5 font-display text-2xl tracking-tight ${className}`}
      aria-label="Kusasa home"
    >
      <span>kusasa</span>
      <span className="inline-block size-2 rounded-full bg-gold transition-transform duration-500 group-hover:translate-x-1.5" />
    </Link>
  );
}
