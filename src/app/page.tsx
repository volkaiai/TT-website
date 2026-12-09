import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Brackets, PixelField } from "@/components/PixelField";
import { Button, CtaBand, Eyebrow, LinkCards, NumberedList, Section } from "@/components/ui";
import { CAPABILITIES, INDUSTRIES, PRINCIPLES, ZEZO_MODULES } from "@/data/content";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <PixelField cols={14} rows={11} className="pointer-events-none absolute -right-10 top-16 h-[560px] w-auto opacity-25 [mask-image:linear-gradient(to_left,black_35%,transparent_85%)] lg:right-0 lg:h-[640px] lg:opacity-100" />
        <div className="relative mx-auto max-w-[1240px] px-5 pb-24 pt-36 sm:px-8 md:pb-32 md:pt-48">
          <Eyebrow className="rise">TechToly Solutions Private Limited</Eyebrow>
          <h1 className="rise rise-2 mt-6 max-w-[15ch] text-balance text-[3.4rem] font-semibold leading-[0.98] sm:text-7xl lg:text-[6.2rem]">
            We build the software that <span className="text-grad">runs businesses.</span>
          </h1>
          <p className="rise rise-3 mt-8 max-w-xl text-pretty text-lg leading-relaxed text-ink-2 md:text-xl">
            TechToly is a product company. We make AI-first operating software for clinics, property firms, hotels, restaurants and salons — so the people running them can get back to the work only they can do.
          </p>
          <div className="rise rise-4 mt-10 flex flex-wrap gap-3">
            <Button href="/products/zezo-os">Explore ZEZO OS</Button>
            <Button href="/about" variant="ghost">About TechToly</Button>
          </div>
        </div>
      </section>

      {/* PRODUCT */}
      <section className="px-3 sm:px-5">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-night text-white">
          <Brackets className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-auto text-white/[0.04]" />
          <div className="relative mx-auto max-w-[1240px] px-6 py-20 sm:px-10 md:py-28">
            <Eyebrow className="!text-white/50">Our flagship product</Eyebrow>
            <div className="mt-6 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <div>
                <h2 className="text-5xl font-semibold leading-[1.02] md:text-6xl">ZEZO OS<span className="text-amber">.</span></h2>
                <p className="mt-3 font-display text-2xl text-white/80 md:text-3xl">One operating system. Every business.</p>
                <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-white/65">
                  ZEZO connects every part of running a business — the customer record, the WhatsApp thread, the call, the booking, the invoice and the review — and puts AI agents to work across all of it.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button href="/products/zezo-os" variant="light">See how ZEZO works</Button>
                  <Link href="/products/zezo-local" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-semibold hover:bg-white/10">ZEZO Local <ArrowRight size={16} /></Link>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-[20px] bg-white/10 sm:grid-cols-3 lg:grid-cols-2">
                {ZEZO_MODULES.slice(0, 8).map(({ icon: Icon, title }) => (
                  <li key={title} className="flex items-center gap-3 bg-night px-5 py-5 text-[15px] font-medium">
                    {Icon && <Icon size={18} className="shrink-0 text-coral" />} {title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <Section eyebrow="Industries" title={<>An edition for <span className="text-grad">every kind of business.</span></>} intro="Each ZEZO edition is shaped to how a specific industry works, on top of the same shared core.">
        <LinkCards items={INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, meta: i.edition, title: i.name, body: i.tagline, color: i.color }))} />
        <Link href="/industries" className="mt-10 inline-flex items-center gap-2 font-semibold text-navy hover:gap-3">All industries <ArrowRight size={16} /></Link>
      </Section>

      {/* APPROACH */}
      <Section tone="white" eyebrow="How we build" title={<>Fewer tools. More time. <span className="text-grad">Real outcomes.</span></>}>
        <NumberedList items={PRINCIPLES} />
        <Link href="/approach" className="mt-12 inline-flex items-center gap-2 font-semibold text-navy hover:gap-3">Read our approach <ArrowRight size={16} /></Link>
      </Section>

      {/* CAPABILITIES */}
      <Section eyebrow="What we do" title="Everything under one roof, from first line of code to first customer.">
        <LinkCards items={CAPABILITIES.map((c) => ({ href: `/capabilities/${c.slug}`, title: c.title, body: c.short }))} />
      </Section>

      <CtaBand />
    </>
  );
}
