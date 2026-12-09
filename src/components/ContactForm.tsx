"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";

export const TOPICS = [
  { value: "partnership", label: "Partnership" },
  { value: "zezo", label: "ZEZO OS" },
  { value: "careers", label: "Careers" },
  { value: "press", label: "Press & media" },
  { value: "other", label: "Something else" },
];

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string; fields?: Record<string, string> };

const field = "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-ink-3/70 focus:border-navy";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "sending" });
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (r.ok) return setState({ kind: "sent" });
      const j = await r.json().catch(() => ({}));
      if (r.status === 422) return setState({ kind: "error", message: "Please check the highlighted fields.", fields: j.fields });
      setState({ kind: "error", message: `We couldn't send this right now. Please email ${COMPANY.email} instead.` });
    } catch {
      setState({ kind: "error", message: `Network error. Please email ${COMPANY.email} instead.` });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="flex flex-col items-start justify-center rounded-[28px] border border-line bg-white p-10" role="status">
        <CheckCircle2 className="text-coral" size={36} />
        <h2 className="mt-5 text-3xl font-semibold">Message received.</h2>
        <p className="mt-3 text-ink-2">Thanks for writing to {COMPANY.shortName}. Someone from the team will reply by email.</p>
      </div>
    );
  }

  const err = state.kind === "error" ? state.fields ?? {} : {};
  return (
    <form onSubmit={onSubmit} className="rounded-[28px] border border-line bg-white p-7 shadow-[0_30px_80px_-40px_rgba(30,21,99,0.25)] md:p-10" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Name<input name="name" required autoComplete="name" className={field} aria-invalid={!!err.name} /></label>
        <label className="text-sm font-medium">Company<input name="company" autoComplete="organization" className={field} placeholder="Optional" /></label>
        <label className="text-sm font-medium sm:col-span-2">Work email<input name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!err.email} /></label>
        <label className="text-sm font-medium sm:col-span-2">Topic
          <select name="topic" defaultValue="partnership" className={field}>{TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">Message<textarea name="message" required rows={5} className={field} aria-invalid={!!err.message} /></label>
      </div>
      {state.kind === "error" && <p className="mt-5 rounded-xl bg-pink/10 px-4 py-3 text-sm text-[#a3166e]" role="alert">{state.message}</p>}
      <button disabled={state.kind === "sending"} className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy-2 disabled:opacity-60">
        {state.kind === "sending" ? "Sending…" : <>Send message <ArrowRight size={16} /></>}
      </button>
    </form>
  );
}
