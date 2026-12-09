import type { Metadata } from "next";
import { CtaBand, LinkCards, NumberedList, PageHero, Section } from "@/components/ui";
import { CAPABILITIES, PRINCIPLES } from "@/data/content";

export const metadata: Metadata = { title: "Capabilities", description: "What TechToly does in-house: product engineering, AI agents and automation, integrations and product design." };

export default function Capabilities() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/capabilities", label: "Capabilities" }]}
        eyebrow="Capabilities"
        title={<>Everything under one roof, <span className="text-grad">from code to customer.</span></>}
        intro="We don't outsource the hard parts. Engineering, AI, integrations and design all happen inside TechToly, by the same team that talks to our customers."
      />
      <Section tone="white">
        <LinkCards items={CAPABILITIES.map((c) => ({ href: `/capabilities/${c.slug}`, title: c.title, body: c.short }))} />
      </Section>
      <Section eyebrow="Principles" title="What guides the work.">
        <NumberedList items={PRINCIPLES} />
      </Section>
      <CtaBand title="Interested in working with us?" body="We're open to partnerships with businesses and technology providers that share how we build." />
    </>
  );
}
