import { mutateDb, openUpload } from "@/lib/db";

export async function GET(_req: Request, ctx: RouteContext<"/api/files/[id]">) {
  const { id } = await ctx.params;

  const resource = await mutateDb((db) => {
    const r = db.resources.find((x) => x.id === id);
    if (r) r.downloads += 1;
    return r ? { ...r } : null;
  });
  if (!resource) return new Response("Not found", { status: 404 });

  let body: Buffer;
  try {
    body = await openUpload(resource.storedName);
  } catch {
    return new Response("File missing", { status: 404 });
  }

  const safeName = resource.fileName.replace(/[^\w.\- ()]/g, "_");
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": resource.mime || "application/octet-stream",
      "Content-Length": String(body.length),
      "Content-Disposition": `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(resource.fileName)}`,
      "Cache-Control": "no-store",
    },
  });
}
