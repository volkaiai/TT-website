import type { Metadata } from "next";
import { Button, CardGrid, CtaBand, LinkCards, NumberedList, PageHero, Section } from "@/components/ui";
import { Founders } from "@/components/Founders";
import { VALUES } from "@/data/content";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = { title: "About us", description: `About ${COMPANY.legalName}, the company behind ZEZO OS.` };

export default function About() {
  const facts: [string, string][] = [
    ["Legal name", COMPANY.legalName],
    ["Website", COMPANY.domain],
    ["Flagship product", "ZEZO OS"],
    ["Founders", "Kavita Prajapati (CEO) · Dev Desai (COO)"],
    ["Office", COMPANY.address],
    ["Phone", COMPANY.phone],
    ...(COMPANY.cin ? [["CIN", COMPANY.cin] as [string, string]] : []),
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "About us" }]}
        eyebrow="About us"
        title={<>The team behind <span className="text-grad">ZEZO OS.</span></>}
        intro="TechToly Solutions Private Limited is a product company and the parent company of ZEZO. We build AI-first operating software for the businesses that keep cities running — clinics, property firms, hotels, restaurants and salons."
      >
        <Button href="/products/zezo-os">Our product</Button>
        <Button href="/careers" variant="ghost">Join us</Button>
      </PageHero>

      <Section tone="white" eyebrow="Our story" title="Why we started.">
        <div className="grid gap-10 text-lg leading-relaxed text-ink-2 lg:grid-cols-2 lg:gap-16">
          <p className="text-pretty">Look behind the counter of almost any growing business and you'll find the same thing: a booking app, a billing app, a spreadsheet of customers, a separate tool for reviews — and a phone full of WhatsApp chats holding it all together. The owner is the integration.</p>
          <p className="text-pretty">We started TechToly to fix that. Instead of adding one more app, we're building the system underneath them all: one customer record, every conversation in one place, and AI agents that take on the repetitive work so the people running the business can focus on their customers.</p>
        </div>
      </Section>

      <Section id="founders" eyebrow="Leadership" title={<>Meet the <span className="text-grad">founders.</span></>} intro="TechToly is led by its two co-founders, who run the company day to day and stay close to the businesses that use ZEZO.">
        <Founders />
      </Section>

      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">Mission</p>
            <p className="mt-4 text-balance font-display text-3xl font-medium leading-snug">Give every growing business the operating software that only large enterprises used to afford — with AI doing the busywork.</p>
            <p className="mt-12 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">Vision</p>
            <p className="mt-4 text-balance font-display text-3xl font-medium leading-snug">A world where running a small business means serving customers, not managing software.</p>
          </div>
          <dl className="divide-y divide-line self-start rounded-[24px] border border-line bg-paper">
            {facts.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:justify-between">
                <dt className="text-sm text-ink-3">{k}</dt>
                <dd className="font-medium sm:max-w-[60%] sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section eyebrow="What we value" title="How we work together.">
        <NumberedList items={VALUES} />
      </Section>

      <Section tone="night" eyebrow="What we build" title="One product, done properly.">
        <CardGrid tone="night" items={[
          { title: "ZEZO Core OS", body: "The shared operating layer: CRM, inbox, AI agents, automation, analytics and billing." },
          { title: "Five industry editions", body: "Doctor, Real Estate, Hospitality, Restaurant and Salon OS, each shaped to its industry." },
          { title: "ZEZO Local", body: "Google Business Profile, reviews and local presence, managed from inside ZEZO." },
        ]} />
      </Section>

      <Section eyebrow="Learn more" title="Keep exploring.">
        <LinkCards items={[
          { href: "/approach", title: "Our approach", body: "The principles and process behind everything we build." },
          { href: "/trust", title: "Trust & security", body: "How we protect the businesses that rely on ZEZO." },
          { href: "/careers", title: "Careers", body: "Help us build the software that runs businesses." },
        ]} />
      </Section>

      <CtaBand />
    </>
  );
}
