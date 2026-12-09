import type { Metadata } from "next";
import { Button, CardGrid, CtaBand, PageHero, Section, Steps } from "@/components/ui";
import { ZEZO_LOCAL_FEATURES } from "@/data/content";

export const metadata: Metadata = { title: "ZEZO Local", description: "ZEZO Local brings Google Business Profile management, a review inbox, AI-drafted replies with approvals and local insights into ZEZO OS." };

export default function ZezoLocal() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/products", label: "Products" }, { href: "/products/zezo-local", label: "ZEZO Local" }]}
        eyebrow="ZEZO OS module"
        title={<>ZEZO Local. <span className="text-grad">Be found, be trusted, reply faster.</span></>}
        intro="For most local businesses, the Google profile is the real front door. ZEZO Local manages it from inside ZEZO — profiles, reviews, replies and insights for every location — with no separate app and no separate login."
      >
        <Button href="/contact">Ask about ZEZO Local</Button>
        <Button href="/products/zezo-os" variant="ghost">Explore ZEZO OS</Button>
      </PageHero>

      <Section tone="white" eyebrow="What it does" title="Everything about your Google presence, in one place.">
        <CardGrid items={ZEZO_LOCAL_FEATURES} tone="white" />
      </Section>

      <Section eyebrow="How a review is handled" title="From new review to published reply.">
        <Steps items={[
          { title: "A review arrives", body: "New Google reviews sync into the review inbox for the right location." },
          { title: "AI drafts a reply", body: "A suggested reply is written in the business's tone, using the reply settings it has chosen." },
          { title: "The right person approves", body: "Approval rules decide who must review a reply — for example, every reply under four stars." },
          { title: "The reply is published", body: "The approved reply is posted to Google and recorded on the activity log." },
        ]} />
      </Section>

      <Section tone="night" eyebrow="Built responsibly" title="Official APIs, clear status, no shortcuts.">
        <CardGrid tone="night" items={[
          { title: "Official Google APIs only", body: "ZEZO Local connects through Google's Business Profile APIs with the owner's consent. No scraping." },
          { title: "Credentials kept server-side", body: "Google access is encrypted at rest and never exposed in the browser." },
          { title: "Honest connection health", body: "If Google access needs attention, the integration health page says so plainly." },
        ]} />
      </Section>

      <CtaBand title="Bring your Google profile into ZEZO." body="Tell us how many locations you manage and we'll walk you through ZEZO Local." />
    </>
  );
}
