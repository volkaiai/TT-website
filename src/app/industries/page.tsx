import type { Metadata } from "next";
import { CtaBand, LinkCards, PageHero, Section } from "@/components/ui";
import { INDUSTRIES } from "@/data/content";

export const metadata: Metadata = { title: "Industries", description: "ZEZO editions for clinics, real estate, hotels, restaurants and salons — each built on one AI-first operating system." };

export default function Industries() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/industries", label: "Industries" }]}
        eyebrow="Industries"
        title={<>Made for the businesses <span className="text-grad">that run on people.</span></>}
        intro="Clinics, property firms, hotels, restaurants and salons share the same problems: too many calls, too many tools and too little time. Each ZEZO edition solves them in the language of that industry."
      />
      <Section tone="white">
        <LinkCards items={INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, meta: i.edition, title: i.name, body: i.summary, color: i.color }))} />
      </Section>
      <Section eyebrow="What every edition shares" title="The same strong core underneath." intro="Every edition includes the ZEZO Core OS: one customer record, a unified inbox for WhatsApp and calls, AI agents with approvals, workflow automation, analytics and billing." />
      <CtaBand title="Don't see your industry?" body="ZEZO Core OS works for any service business. Tell us about yours." />
    </>
  );
}
