import Link from "next/link";

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-widest text-mute">
      {items.map((it, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-2 text-white/20">/</span>}
          {it.href ? (
            <Link href={it.href} className="transition hover:text-gold">
              {it.label}
            </Link>
          ) : (
            <span className="text-paper/80">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
