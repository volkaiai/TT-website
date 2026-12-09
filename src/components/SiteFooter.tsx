import Link from "next/link";
import { Logo } from "./Logo";
import { COMPANY, NAV } from "@/data/company"; // ZEZO_URL: re-enable with the footer link below

export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
        <div>
          <Logo tone="light" height={30} />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">{COMPANY.tagline} We design, build and run AI-first software for growing businesses.</p>
          <ul className="mt-6 space-y-2 text-[15px]">
            <li><a href={`mailto:${COMPANY.email}`} className="font-semibold text-white hover:text-coral">{COMPANY.email}</a></li>
            <li><a href={COMPANY.phoneHref} className="font-semibold text-white hover:text-coral">{COMPANY.phone}</a></li>
            <li className="max-w-xs pt-1 text-[14px] leading-relaxed text-white/55">{COMPANY.address}</li>
          </ul>
        </div>
        {NAV.map((g) => (
          <div key={g.label}>
            <h2 className="text-sm font-semibold text-white">{g.label}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/60">
              {g.links.map((l) => <li key={l.href + l.label}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
              {g.label === "Company" && <li><Link href="/contact" className="hover:text-white">Contact</Link></li>}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 text-[13px] text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.{COMPANY.cin && ` CIN ${COMPANY.cin}.`}</span>
          <span className="flex flex-wrap gap-5">
            <Link href="/legal/privacy" className="hover:text-white">Privacy policy</Link>
            <Link href="/legal/terms" className="hover:text-white">Terms of use</Link>
            {/* Re-enable when the ZEZO website is live:
            <a href={ZEZO_URL} target="_blank" rel="noopener" className="hover:text-white">ZEZO OS ↗</a> */}
            {COMPANY.linkedin && <a href={COMPANY.linkedin} target="_blank" rel="noopener" className="hover:text-white">LinkedIn ↗</a>}
          </span>
        </div>
      </div>
    </footer>
  );
}
