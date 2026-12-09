import type { Metadata } from "next";
import { CtaBand, LinkCards, PageHero, Section, Steps } from "@/components/ui";
import { INDUSTRIES } from "@/data/content";

export const metadata: Metadata = { title: "Products", description: "TechToly's products: ZEZO OS, the AI-first business operating system, ZEZO Local for Google Business Profile and reviews, and five industry editions." };

export default function Products() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/products", label: "Products" }]}
        eyebrow="Products"
        title={<>One platform, <span className="text-grad">built for each industry.</span></>}
        intro="Everything we make is part of ZEZO — a single operating system for running a business. A shared core handles customers, conversations, AI and automation; editions and modules shape it to each kind of business."
      />

      <Section tone="white" eyebrow="The platform" title="ZEZO OS and its modules">
        <LinkCards items={[
          { href: "/products/zezo-os", meta: "Operating system", title: "ZEZO OS", body: "CRM, unified inbox, AI calling, bookings, automation, campaigns, analytics and billing — one connected command centre for the whole business.", color: "var(--tt-amber)" },
          { href: "/products/zezo-local", meta: "Module", title: "ZEZO Local", body: "Google Business Profile management, a review inbox, AI-drafted replies with approvals and local insights, inside ZEZO.", color: "var(--tt-pink)" },
        ]} />
      </Section>

      <Section eyebrow="Industry editions" title="The same core, shaped to how each business works." intro="Each edition adds the workflows, screens and AI agents a specific industry needs, on top of the shared ZEZO Core OS.">
        <LinkCards items={INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, meta: i.name, title: i.edition, body: i.summary, color: i.color }))} />
      </Section>

      <Section tone="night" eyebrow="How it fits together" title="Core, editions and modules.">
        <Steps tone="night" items={[
          { title: "ZEZO Core OS", body: "The shared layer: one customer record, every channel, AI agents, automation, analytics and billing." },
          { title: "Industry edition", body: "Workflows and screens for a clinic, property firm, hotel, restaurant or salon." },
          { title: "Modules", body: "Focused add-ons such as ZEZO Local that plug into the same record and permissions." },
        ]} />
      </Section>

      <CtaBand title="Want to see ZEZO in your business?" body="Tell us about your business and we'll point you to the right edition." />
    </>
  );
}
