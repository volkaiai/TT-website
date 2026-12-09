import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { CardGrid, CtaBand, LinkCards, PageHero, Section } from "@/components/ui";
import { CAPABILITIES } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CAPABILITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = CAPABILITIES.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.short } : {};
}

export default async function CapabilityPage({ params }: Props) {
  const { slug } = await params;
  const c = CAPABILITIES.find((x) => x.slug === slug);
  if (!c) notFound();
  const others = CAPABILITIES.filter((x) => x.slug !== c.slug);

  return (
    <>
      <PageHero
        crumbs={[{ href: "/capabilities", label: "Capabilities" }, { href: `/capabilities/${c.slug}`, label: c.title }]}
        eyebrow="Capability"
        title={<>{c.title}<span className="text-grad">.</span></>}
        intro={c.intro}
      />

      <Section tone="white" eyebrow="What it covers" title="How we approach it.">
        <CardGrid items={c.points} cols={2} tone="white" />
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[28px] bg-night p-8 text-white md:p-10">
            <h2 className="text-2xl font-semibold">Where you'll find it in ZEZO</h2>
            <ul className="mt-6 space-y-4">
              {c.inZezo.map((x) => <li key={x} className="flex gap-3 text-white/75"><Check size={19} className="mt-0.5 shrink-0 text-coral" /> {x}</li>)}
            </ul>
          </div>
          <div className="rounded-[28px] border border-line bg-white p-8 md:p-10">
            <h2 className="text-2xl font-semibold">How we work</h2>
            <ul className="mt-6 space-y-4">
              {c.practices.map((x) => <li key={x} className="flex gap-3 text-ink-2"><span className="pixel mt-1.5 shrink-0 !h-2.5 !w-2.5" /> {x}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" eyebrow="More capabilities" title="The rest of what we do.">
        <LinkCards items={others.map((o) => ({ href: `/capabilities/${o.slug}`, title: o.title, body: o.short }))} />
      </Section>

      <CtaBand />
    </>
  );
}
