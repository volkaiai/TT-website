import type { Metadata } from "next";
import { Button, CardGrid, CtaBand, LinkCards, PageHero, Section, Steps } from "@/components/ui";
import { INDUSTRIES, ZEZO_AI, ZEZO_FLOW, ZEZO_MODULES } from "@/data/content";
// import { ZEZO_URL } from "@/data/company"; // re-enable when the ZEZO website is live

export const metadata: Metadata = { title: "ZEZO OS", description: "ZEZO OS is an AI-first business operating system: CRM, unified inbox, AI calling, bookings, automation, campaigns, analytics and billing in one place." };

export default function ZezoOS() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/products", label: "Products" }, { href: "/products/zezo-os", label: "ZEZO OS" }]}
        eyebrow="Flagship product"
        title={<>ZEZO OS. <span className="text-grad">One operating system. Every business.</span></>}
        intro="Most growing businesses run on a dozen apps that don't talk to each other, plus a phone full of WhatsApp chats. ZEZO replaces that patchwork with one connected system — and puts AI agents to work across all of it."
      >
        {/* Re-enable when the ZEZO website is live:
        <Button href={ZEZO_URL} external>Visit the ZEZO website</Button> */}
        <Button href="/contact">Talk to us</Button>
      </PageHero>

      <Section tone="white" eyebrow="Modules" title="Everything a business runs on, sharing one record." intro="Each module works on its own and gets better with the others, because they all read and write the same customer record.">
        <CardGrid items={ZEZO_MODULES} tone="white" />
      </Section>

      <Section eyebrow="How it works" title="From first message to finished job, without the gaps.">
        <Steps items={ZEZO_FLOW} />
      </Section>

      <Section tone="night" eyebrow="AI agents" title="AI that does the busywork — with a person in charge." intro="ZEZO's agents handle the repetitive work of answering, booking and drafting. Owners decide what they can do on their own and what needs approval.">
        <CardGrid items={ZEZO_AI} cols={2} tone="night" />
      </Section>

      <Section eyebrow="Editions" title="Built for your industry." intro="Choose the edition made for your kind of business. Every edition runs on the same ZEZO Core OS.">
        <LinkCards items={INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, meta: i.name, title: i.edition, body: i.tagline, color: i.color }))} />
      </Section>

      <Section tone="white" eyebrow="Platform" title="Built to be trusted with a business.">
        <CardGrid tone="white" items={[
          { title: "Role-based access", body: "Owners, managers and staff see and do only what their role allows, across one business or many." },
          { title: "Works on any device", body: "A responsive web app for the desk, the floor and the owner's phone — no installs to manage." },
          { title: "Connected to your tools", body: "WhatsApp, Google, payments and calendars through official provider APIs." },
        ]} />
        <p className="mt-10 text-ink-2">Read more about how we protect data on our <a href="/trust" className="font-semibold text-navy underline decoration-coral decoration-2 underline-offset-4">Trust &amp; security</a> page.</p>
      </Section>

      <CtaBand title="See ZEZO OS for your business." body="Tell us how your business runs today and we'll show you what ZEZO would change." />
    </>
  );
}
