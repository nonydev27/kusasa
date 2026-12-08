"use client";

import { useActionState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-10 space-y-4">
      <label className="block">
        <span className="font-mono text-xs uppercase tracking-widest text-mute">Password</span>
        <input
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 outline-none transition focus:border-gold"
        />
      </label>
      {state?.error && <p className="text-sm text-ember">{state.error}</p>}
      <button
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 font-medium text-ink transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <>Enter <ArrowRight className="size-4" /></>}
      </button>
    </form>
  );
}
