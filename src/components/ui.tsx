import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import clsx from "clsx";
import type { Item } from "@/data/content";
import { Brackets } from "./PixelField";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={clsx("flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3", className)}>
      <span className="pixel !h-2 !w-2" /> {children}
    </p>
  );
}

export function Button({ href, children, variant = "primary", external }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" | "light"; external?: boolean }) {
  const cls = clsx(
    "group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors",
    variant === "primary" && "bg-navy text-white hover:bg-navy-2",
    variant === "ghost" && "border border-navy/15 bg-white text-navy hover:border-navy/40",
    variant === "light" && "bg-white text-navy hover:bg-mist",
  );
  const Icon = external ? ArrowUpRight : ArrowRight;
  const inner = <>{children}<Icon size={16} className="transition-transform group-hover:translate-x-0.5" /></>;
  return external
    ? <a href={href} target="_blank" rel="noopener" className={cls}>{inner}</a>
    : <Link href={href} className={cls}>{inner}</Link>;
}

export type Crumb = { href: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="rise mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-3">
        <li><Link href="/" className="hover:text-navy">Home</Link></li>
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            <ChevronRight size={13} />
            {i === items.length - 1 ? <span aria-current="page" className="text-ink-2">{c.label}</span> : <Link href={c.href} className="hover:text-navy">{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs, children }: { eyebrow: string; title: React.ReactNode; intro: string; crumbs?: Crumb[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <Brackets className="pointer-events-none absolute -right-20 top-24 h-[380px] w-auto text-navy/[0.035] max-md:hidden" />
      <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-32 sm:px-8 md:pb-20 md:pt-40">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <Eyebrow className="rise">{eyebrow}</Eyebrow>
        <h1 className="rise rise-2 mt-5 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] md:text-7xl">{title}</h1>
        <p className="rise rise-3 mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 md:text-xl">{intro}</p>
        {children && <div className="rise rise-4 mt-10 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

/** Standard content section. `tone` alternates the background between sections. */
export function Section({ id, eyebrow, title, intro, tone = "paper", children, className }: { id?: string; eyebrow?: string; title?: React.ReactNode; intro?: string; tone?: "paper" | "white" | "night"; children?: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={clsx("scroll-mt-20", tone === "white" && "border-y border-line bg-white", tone === "night" && "bg-night text-white", className)}>
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28">
        {eyebrow && <Eyebrow className={tone === "night" ? "!text-white/50" : undefined}>{eyebrow}</Eyebrow>}
        {title && <h2 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] md:text-5xl">{title}</h2>}
        {intro && <p className={clsx("mt-5 max-w-2xl text-pretty text-lg leading-relaxed", tone === "night" ? "text-white/65" : "text-ink-2")}>{intro}</p>}
        {children && <div className={title || intro || eyebrow ? "mt-14" : undefined}>{children}</div>}
      </div>
    </section>
  );
}

export function CardGrid({ items, cols = 3, tone = "paper" }: { items: Item[]; cols?: 2 | 3; tone?: "paper" | "white" | "night" }) {
  return (
    <ul className={clsx("grid gap-5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")}>
      {items.map(({ icon: Icon, title, body }) => (
        <li key={title} className={clsx("rounded-[24px] p-7 md:p-8", tone === "night" ? "border border-white/10 bg-white/[0.04]" : tone === "white" ? "border border-line bg-paper" : "border border-line bg-white")}>
          {Icon && <span className={clsx("grid h-11 w-11 place-items-center rounded-xl", tone === "night" ? "bg-white/10 text-coral" : "bg-navy text-white")}><Icon size={19} /></span>}
          <h3 className={clsx("text-lg font-semibold", Icon && "mt-6")}>{title}</h3>
          <p className={clsx("mt-2 text-pretty leading-relaxed", tone === "night" ? "text-white/60" : "text-ink-2")}>{body}</p>
        </li>
      ))}
    </ul>
  );
}

export function NumberedList({ items }: { items: Item[] }) {
  return (
    <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
      {items.map((p, i) => (
        <li key={p.title}>
          <span className="font-display text-sm font-semibold text-ink-3">{String(i + 1).padStart(2, "0")}</span>
          <div className="mt-3 h-px bg-line"><div className="bg-grad h-px" style={{ width: `${((i + 1) / items.length) * 100}%` }} /></div>
          <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
          <p className="mt-2.5 text-pretty leading-relaxed text-ink-2">{p.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Steps({ items, tone = "paper" }: { items: { title: string; body?: string }[]; tone?: "paper" | "night" }) {
  return (
    <ol className="relative grid gap-4 md:grid-flow-col md:auto-cols-fr">
      {items.map((s, i) => (
        <li key={s.title} className={clsx("relative rounded-[20px] p-6", tone === "night" ? "border border-white/10 bg-white/[0.04]" : "border border-line bg-white")}>
          <span className="bg-grad grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-bold text-white">{i + 1}</span>
          <h3 className="mt-5 text-[17px] font-semibold leading-snug">{s.title}</h3>
          {s.body && <p className={clsx("mt-2 text-[15px] leading-relaxed", tone === "night" ? "text-white/60" : "text-ink-2")}>{s.body}</p>}
        </li>
      ))}
    </ol>
  );
}

export function LinkCards({ items }: { items: { href: string; title: string; body: string; meta?: string; color?: string; external?: boolean }[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => {
        const inner = (
          <>
            {c.color && <span className="block h-1.5 w-10 rounded-full" style={{ background: c.color }} />}
            {c.meta && <span className={clsx("block text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3", c.color && "mt-5")}>{c.meta}</span>}
            <span className="mt-2 block font-display text-2xl font-semibold">{c.title}</span>
            <span className="mt-2 block leading-relaxed text-ink-2">{c.body}</span>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy">Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
          </>
        );
        const cls = "group flex h-full flex-col rounded-[24px] border border-line bg-white p-7 transition-[border-color,box-shadow] hover:border-navy/25 hover:shadow-[0_24px_60px_-30px_rgba(30,21,99,0.3)] md:p-8";
        return <li key={c.href}>{c.external ? <a href={c.href} target="_blank" rel="noopener" className={cls}>{inner}</a> : <Link href={c.href} className={cls}>{inner}</Link>}</li>;
      })}
    </ul>
  );
}

export function CtaBand({ title = "Let's build what's next for your business.", body = "Partnerships, product questions or a role on the team — we read every message." }: { title?: string; body?: string }) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28">
      <div className="bg-grad relative overflow-hidden rounded-[32px] px-8 py-14 text-navy md:px-16 md:py-20">
        <Brackets className="pointer-events-none absolute -bottom-16 right-6 h-72 w-auto text-white/25" />
        <h2 className="relative max-w-2xl text-balance text-4xl font-semibold leading-[1.05] md:text-6xl">{title}</h2>
        <p className="relative mt-5 max-w-lg text-lg text-navy/80">{body}</p>
        <div className="relative mt-9 flex flex-wrap gap-3">
          <Button href="/contact">Get in touch</Button>
          <Link href="/careers" className="inline-flex items-center rounded-full border border-navy/30 px-6 py-3.5 text-[15px] font-semibold hover:bg-white/20">See careers</Link>
        </div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="prose-tt mx-auto max-w-[760px] px-5 pb-24 sm:px-8">{children}</div>;
}
