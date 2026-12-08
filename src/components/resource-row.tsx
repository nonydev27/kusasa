import { Download, FileText } from "lucide-react";
import Link from "next/link";
import type { PublicResource } from "@/lib/data";
import { kindLabel } from "@/lib/types";

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function ResourceRow({
  resource,
  courseCode,
  courseHref,
}: {
  resource: PublicResource;
  courseCode?: string;
  courseHref?: string;
}) {
  return (
    <div className="group flex items-center gap-4 border-b border-white/10 py-4 transition hover:bg-white/[0.03] md:px-3">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-gold">
        <FileText className="size-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{resource.title}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 font-mono text-xs uppercase tracking-wider text-mute">
          {courseCode && courseHref && (
            <Link href={courseHref} className="text-paper/70 hover:text-gold">
              {courseCode}
            </Link>
          )}
          <span>{kindLabel(resource.kind)}</span>
          {resource.year && <span>{resource.year}</span>}
          <span>{formatBytes(resource.size)}</span>
          <span>{resource.downloads} downloads</span>
        </p>
      </div>
      <a
        href={`/api/files/${resource.id}`}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm transition group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
      >
        <Download className="size-4" />
        <span className="hidden sm:inline">Download</span>
      </a>
    </div>
  );
}
