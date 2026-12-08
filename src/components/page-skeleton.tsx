export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-6 pb-24 pt-36 md:px-8">
      <div className="h-4 w-40 rounded bg-white/10" />
      <div className="mt-6 h-20 w-2/3 rounded-xl bg-white/10" />
      <div className="mt-16 flex gap-4 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-64 w-72 shrink-0 rounded-3xl bg-white/5" />
        ))}
      </div>
    </div>
  );
}
