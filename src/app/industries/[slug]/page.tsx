import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Button, CardGrid, CtaBand, LinkCards, PageHero, Section, Steps } from "@/components/ui";
import { INDUSTRIES } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  return i ? { title: `${i.name} — ${i.edition}`, description: i.summary } : {};
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) notFound();
  const Icon = i.icon;
  const others = INDUSTRIES.filter((x) => x.slug !== i.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ href: "/industries", label: "Industries" }, { href: `/industries/${i.slug}`, label: i.name }]}
        eyebrow={`${i.edition} · ${i.name}`}
        title={<span className="text-balance">{i.tagline}</span>}
        intro={i.summary}
      >
        <Button href="/contact">Talk to us about {i.edition}</Button>
        <Button href="/products/zezo-os" variant="ghost">About ZEZO OS</Button>
      </PageHero>

      <div className="mx-auto -mt-4 mb-4 max-w-[1240px] px-5 sm:px-8">
        <div className="flex items-center gap-4 rounded-[20px] border border-line bg-white p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: i.color }}><Icon size={22} /></span>
          <p className="text-[15px] text-ink-2"><strong className="text-navy">{i.edition}</strong> is the {i.name.toLowerCase()} edition of ZEZO OS, built on the shared ZEZO Core OS.</p>
        </div>
      </div>

      <Section eyebrow="The challenge" title="What gets in the way today.">
        <CardGrid items={i.challenges} />
      </Section>

      <Section tone="white" eyebrow={`What ${i.edition} does`} title="Everything the day needs, connected.">
        <CardGrid items={i.features} tone="white" />
      </Section>

      <Section tone="night" eyebrow="A day with ZEZO" title="How it flows, start to finish.">
        <Steps tone="night" items={i.story.map((s) => ({ title: s }))} />
      </Section>

      <Section eyebrow="Included from ZEZO Core OS" title="Modules this edition uses.">
        <ul className="flex flex-wrap gap-3">
          {i.modules.map((m) => (
            <li key={m} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[15px] font-medium">
              <Check size={16} className="text-coral" /> {m}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" eyebrow="Other industries" title="ZEZO for other businesses.">
        <LinkCards items={others.map((o) => ({ href: `/industries/${o.slug}`, meta: o.edition, title: o.name, body: o.tagline, color: o.color }))} />
      </Section>

      <CtaBand title={`Bring ${i.edition} to your business.`} body={`Tell us how your business works today and we'll show you ${i.edition}.`} />
    </>
  );
}
