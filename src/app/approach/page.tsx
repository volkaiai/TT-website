import type { Metadata } from "next";
import { CardGrid, CtaBand, NumberedList, PageHero, Section, Steps } from "@/components/ui";
import { PRINCIPLES, PROCESS } from "@/data/content";

export const metadata: Metadata = { title: "Our approach", description: "How TechToly builds software: the principles behind ZEZO, our product process and the quality bar we hold ourselves to." };

export default function Approach() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "Company" }, { href: "/approach", label: "Our approach" }]}
        eyebrow="Our approach"
        title={<>Fewer tools. More time. <span className="text-grad">Real outcomes.</span></>}
        intro="We build software for people who don't have time for software. That shapes every decision we make — what we build, how we build it and what we refuse to ship."
      />
      <Section tone="white" eyebrow="Principles" title="Four ideas behind everything we make.">
        <NumberedList items={PRINCIPLES} />
      </Section>
      <Section eyebrow="Process" title="How an idea becomes a product." intro="Every ZEZO capability moves through the same five stages, from sitting with real users to improving what has shipped.">
        <Steps items={PROCESS} />
      </Section>
      <Section tone="night" eyebrow="Our quality bar" title="What 'done' means here.">
        <CardGrid tone="night" items={[
          { title: "It works on a phone", body: "Every core flow is usable on a mid-range phone over a patchy connection." },
          { title: "It fails honestly", body: "When something goes wrong, users see what happened and what to do — never a fake success." },
          { title: "It's tested", body: "Services ship with automated tests that run on every change." },
          { title: "It's accessible", body: "Keyboard navigation, readable contrast and reduced-motion support are not optional." },
          { title: "It's secure by default", body: "Permissions are checked on the server and secrets never reach the browser." },
          { title: "It's explained", body: "Clear copy, labelled AI content and documentation for anything that's not obvious." },
        ]} />
      </Section>
      <CtaBand />
    </>
  );
}
