import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { isAdmin } from "@/lib/auth";
import { getLibrary } from "@/lib/data";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center text-mute">Loading…</div>}>
      <Gate />
    </Suspense>
  );
}

async function Gate() {
  if (!(await isAdmin())) redirect("/admin/login");
  const lib = await getLibrary();
  return <Dashboard lib={lib} />;
}
