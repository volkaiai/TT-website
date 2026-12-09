import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { CardGrid, NumberedList, PageHero, Section, Steps } from "@/components/ui";
import { CAREER_AREAS, CAREER_REASONS, HIRING_STEPS } from "@/data/content";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = { title: "Careers", description: `Work at ${COMPANY.shortName} on ZEZO OS — engineering, product and design, customer success and growth.` };

export default function Careers() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "Company" }, { href: "/careers", label: "Careers" }]}
        eyebrow="Careers"
        title={<>Build software people <span className="text-grad">run their day on.</span></>}
        intro="We're a small, product-first team. Everyone ships, everyone talks to customers, and the work shows up in real businesses within weeks."
      />
      <Section tone="white" eyebrow="Why TechToly" title="What it's like to work here.">
        <NumberedList items={CAREER_REASONS} />
      </Section>
      <Section eyebrow="Teams" title="Where you could fit.">
        <CardGrid items={CAREER_AREAS} cols={2} />
      </Section>
      <Section tone="white" eyebrow="Hiring process" title="Simple, respectful and quick.">
        <Steps items={HIRING_STEPS} />
      </Section>
      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28">
        <div className="rounded-[32px] bg-night px-8 py-14 text-white md:px-14">
          <h2 className="max-w-xl text-balance text-3xl font-semibold md:text-4xl">No open role that fits? Write to us anyway.</h2>
          <p className="mt-4 max-w-xl text-white/65">Tell us what you&apos;ve built and what you&apos;d like to build here. Include a link to your work — a repo, a portfolio or a product you shipped.</p>
          <a href={`mailto:${COMPANY.careersEmail}`} className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 font-semibold text-navy hover:bg-mist">
            <Mail size={17} /> {COMPANY.careersEmail}
          </a>
        </div>
      </section>
    </>
  );
}
