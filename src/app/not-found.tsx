import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-6 pt-24 md:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-mute">404</p>
      <h1 className="mt-4 font-display text-7xl leading-[0.9] md:text-9xl">
        This page <em className="text-gold">skipped class.</em>
      </h1>
      <div className="mt-10 flex gap-3">
        <Link href="/search" className="rounded-full bg-gold px-6 py-3 font-medium text-ink">Search courses</Link>
        <Link href="/" className="rounded-full border border-white/15 px-6 py-3">Go home</Link>
      </div>
    </div>
  );
}
