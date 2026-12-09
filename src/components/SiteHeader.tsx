"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { NAV } from "@/data/company";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setOpen(false); setMenu(null); }, [path]);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    h(); window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(null); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  const active = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header className={clsx("fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-300", scrolled || open || menu ? "border-b border-line bg-paper/90 backdrop-blur-xl" : "border-b border-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="TechToly home" className="shrink-0"><Logo height={26} priority /></Link>
        <nav aria-label="Main" className="hidden flex-1 items-center gap-0.5 text-[15px] font-medium text-ink-2 lg:flex">
          {NAV.map((g) => (
            <div key={g.label} className="relative" onMouseEnter={() => setMenu(g.label)} onMouseLeave={() => setMenu(null)}>
              <button
                aria-expanded={menu === g.label} aria-haspopup="true"
                onClick={() => setMenu(menu === g.label ? null : g.label)}
                className={clsx("flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors hover:text-navy", (active(g.href) || g.links.some((l) => active(l.href))) && "text-navy")}
              >
                {g.label} <ChevronDown size={14} className={clsx("transition-transform", menu === g.label && "rotate-180")} />
              </button>
              {menu === g.label && (
                <div className="absolute left-0 top-full pt-2.5">
                  <ul className="w-[340px] rounded-[20px] border border-line bg-white p-2 shadow-[0_24px_60px_-24px_rgba(30,21,99,0.3)]">
                    {g.links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href} className="block rounded-[14px] px-4 py-3 hover:bg-mist">
                          <span className="block text-[15px] font-semibold text-navy">{l.label}</span>
                          {l.note && <span className="block text-[13px] text-ink-3">{l.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link href="/contact" className="ml-auto hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-2 lg:inline-flex">
          Get in touch <ArrowRight size={15} />
        </Link>
        <button className="ml-auto rounded-full p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-paper px-5 pb-8 pt-4 lg:hidden">
          {NAV.map((g) => (
            <div key={g.label} className="border-b border-line py-4">
              <Link href={g.href} className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">{g.label}</Link>
              <ul className="mt-2">
                {g.links.map((l) => <li key={l.href + l.label}><Link href={l.href} className="block py-2 text-[17px] font-medium">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
          <Link href="/contact" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 font-semibold text-white">Get in touch <ArrowRight size={16} /></Link>
        </nav>
      )}
    </header>
  );
}
