import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { Logo } from "@/components/logo";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gold p-12 text-ink md:flex md:flex-col md:justify-between">
        <Logo className="text-3xl" />
        <p className="font-display text-7xl leading-[0.9]">
          Every file you upload is <em>one less panic</em> the night before.
        </p>
        <p className="font-mono text-xs uppercase tracking-widest text-ink/60">Kusasa · Admin</p>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <Logo className="mb-12 text-3xl md:hidden" />
          <h1 className="font-display text-5xl">Sign in</h1>
          <p className="mt-2 text-paper/55">Course reps and the Kusasa team only.</p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
