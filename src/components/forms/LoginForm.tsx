"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const field = "mt-1 h-11 w-full rounded-xl border border-line bg-field px-4 text-fg";

/** Demo only: nothing is sent or stored. Connect a real auth provider here. */
export function LoginForm({ mode = "login" }: { mode?: "login" | "signup" }) {
  const [note, setNote] = useState("");
  const signup = mode === "signup";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNote(`This is a demo. ${signup ? "Registration" : "Sign-in"} is not connected yet.`);
  };
  return (
    <>
      <nav aria-label="Account" className="grid grid-cols-2 gap-1 rounded-full border border-line p-1 text-center text-sm font-semibold">
        {(["login", "signup"] as const).map((m) => (
          <Link key={m} href={`/${m}`} aria-current={m === mode ? "page" : undefined} className={m === mode ? "rounded-full bg-brand py-2 text-white" : "rounded-full py-2 text-muted"}>
            {m === "login" ? "Log in" : "Sign up"}
          </Link>
        ))}
      </nav>
      <h1 className="mt-5 font-heading text-2xl font-semibold text-fg">{signup ? "Create your Flyzan account" : "Log in to Flyzan"}</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        {signup && <label className="block text-sm text-fg">Full name<input required autoComplete="name" className={field} /></label>}
        <label className="block text-sm text-fg">Email<input type="email" required autoComplete="email" className={field} /></label>
        <label className="block text-sm text-fg">Password<input type="password" required minLength={8} autoComplete={signup ? "new-password" : "current-password"} className={field} /></label>
        <button type="submit" className="h-11 w-full rounded-full bg-brand text-sm font-semibold text-white">{signup ? "Sign up" : "Log in"}</button>
        <p role="status" className="text-sm text-muted">{note}</p>
      </form>
    </>
  );
}
