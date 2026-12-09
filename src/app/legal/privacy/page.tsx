import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/ui";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = { title: "Privacy policy", description: `How ${COMPANY.legalName} handles personal information on ${COMPANY.domain}.` };

// NOTE: starting draft — have it reviewed by legal counsel before launch.
const UPDATED = "9 December 2026";

export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ href: "/legal/privacy", label: "Privacy policy" }]} eyebrow="Legal" title="Privacy policy" intro={`Last updated ${UPDATED}. This policy explains how ${COMPANY.legalName} ("TechToly", "we") handles personal information collected through ${COMPANY.domain}.`} />
      <Prose>
        <h2>Who we are</h2>
        <p>{COMPANY.legalName} is a company registered in {COMPANY.country}{`, with its office at ${COMPANY.address}`}. We are the data fiduciary for personal information collected through this website. Our products, including ZEZO OS, have their own terms and privacy notices.</p>

        <h2>What we collect</h2>
        <ul>
          <li><strong>Information you give us</strong> — your name, company, email address and message when you use our contact form or email us, and anything you send us when applying for a role.</li>
          <li><strong>Technical information</strong> — basic data your browser sends when you visit, such as IP address, browser type and the pages requested, kept in server logs for security and reliability.</li>
        </ul>
        <p>We do not use advertising trackers on this website.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry and keep a record of our conversation.</li>
          <li>To consider your application if you apply for a role.</li>
          <li>To keep this website secure, working and free from abuse.</li>
          <li>To meet our legal obligations.</li>
        </ul>
        <p>We process your information on the basis of your consent when you submit it to us, and for the legitimate uses permitted by applicable law, including India&apos;s Digital Personal Data Protection Act, 2023.</p>

        <h2>Who we share it with</h2>
        <p>We do not sell personal information. We share it only with service providers that help us run this website and our communications (for example hosting and email providers), under obligations to protect it, or where required by law.</p>

        <h2>How long we keep it</h2>
        <p>We keep enquiries and applications for as long as needed for the purpose they were sent, and then delete them unless we must keep them longer by law.</p>

        <h2>Your rights</h2>
        <p>You can ask us to access, correct or erase your personal information, withdraw consent you have given, or raise a grievance. Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> and we will respond within the time required by law.</p>

        <h2>Security</h2>
        <p>We use reasonable technical and organisational measures to protect personal information. No method of transmission over the internet is completely secure.</p>

        <h2>Changes</h2>
        <p>We may update this policy. The date at the top shows when it last changed.</p>

        <h2>Contact</h2>
        <p>Questions about this policy: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.</p>
      </Prose>
    </>
  );
}
