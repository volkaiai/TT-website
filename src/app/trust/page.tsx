import type { Metadata } from "next";
import { CardGrid, CtaBand, PageHero, Section } from "@/components/ui";
import { TRUST } from "@/data/content";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = { title: "Trust & security", description: "How TechToly protects business data in ZEZO: encrypted credentials, role-based permissions, approvals, tenant isolation and official APIs." };

export default function Trust() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "Company" }, { href: "/trust", label: "Trust & security" }]}
        eyebrow="Trust & security"
        title={<>Your business data <span className="text-grad">stays your business.</span></>}
        intro="Businesses trust ZEZO with their customers, conversations and public reputation. These are the safeguards we build in from the start."
      />
      <Section tone="white" eyebrow="Safeguards" title="How we protect data in ZEZO.">
        <CardGrid items={TRUST} tone="white" />
      </Section>
      <Section eyebrow="Our commitments" title="What we promise.">
        <ul className="grid gap-5 md:grid-cols-2">
          {[
            ["Your data is yours", "We use customer data to provide the service to that customer. We do not sell it."],
            ["Least access", "We request only the permissions a feature needs, and explain why we need them."],
            ["People decide", "AI suggests; people approve anything that goes out in a business's name."],
            ["Tell us about issues", `If you believe you've found a security issue, email ${COMPANY.email} and we'll respond promptly.`],
          ].map(([t, b]) => (
            <li key={t} className="rounded-[24px] border border-line bg-white p-8">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{b}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-ink-2">For how this website handles personal information, see our <a href="/legal/privacy" className="font-semibold text-navy underline decoration-coral decoration-2 underline-offset-4">privacy policy</a>.</p>
      </Section>
      <CtaBand title="Questions about security?" body="We're happy to walk your team through how ZEZO handles data." />
    </>
  );
}
