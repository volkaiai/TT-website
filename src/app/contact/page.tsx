import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs, Eyebrow } from "@/components/ui";
import { COMPANY } from "@/data/company"; // ZEZO_URL: re-enable with the ZEZO demo link below

export const metadata: Metadata = { title: "Contact", description: `Contact ${COMPANY.legalName}.` };

export default function Contact() {
  return (
    <section className="mx-auto grid max-w-[1240px] gap-14 px-5 pb-28 pt-36 sm:px-8 md:pt-44 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <Breadcrumbs items={[{ href: "/contact", label: "Contact" }]} />
        <Eyebrow className="rise">Contact</Eyebrow>
        <h1 className="rise rise-2 mt-5 text-balance text-5xl font-semibold leading-[1.02] md:text-6xl">Let&apos;s <span className="text-grad">talk.</span></h1>
        <p className="rise rise-3 mt-6 max-w-md text-lg leading-relaxed text-ink-2">Partnerships, press, investment or anything else about {COMPANY.shortName}. For a ZEZO demo, pick &quot;ZEZO OS&quot; as the topic.</p>
        {/* Re-enable when the ZEZO website is live:
        For a ZEZO demo, the <a href={ZEZO_URL} target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-coral decoration-2 underline-offset-4">ZEZO site</a> is the fastest route. */}
        <ul className="rise rise-4 mt-10 space-y-3">
          <li>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-navy/30">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><Mail size={18} /></span>
              <span><span className="block text-sm text-ink-3">Email</span><span className="font-semibold">{COMPANY.email}</span></span>
            </a>
          </li>
          <li>
            <a href={COMPANY.phoneHref} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-navy/30">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><Phone size={18} /></span>
              <span><span className="block text-sm text-ink-3">Phone</span><span className="font-semibold">{COMPANY.phone}</span></span>
            </a>
          </li>
          <li>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`} target="_blank" rel="noopener" className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 hover:border-navy/30">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><MapPin size={18} /></span>
              <span><span className="block text-sm text-ink-3">Office</span><span className="block font-semibold leading-snug">{COMPANY.legalName}</span><span className="mt-0.5 block text-[15px] leading-relaxed text-ink-2">{COMPANY.address}</span></span>
            </a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}
