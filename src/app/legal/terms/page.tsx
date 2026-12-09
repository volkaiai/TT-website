import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/ui";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = { title: "Terms of use", description: `Terms of use for ${COMPANY.domain}.` };

// NOTE: starting draft — have it reviewed by legal counsel before launch.
const UPDATED = "9 December 2026";

export default function Terms() {
  return (
    <>
      <PageHero crumbs={[{ href: "/legal/terms", label: "Terms of use" }]} eyebrow="Legal" title="Terms of use" intro={`Last updated ${UPDATED}. These terms apply to your use of ${COMPANY.domain}, operated by ${COMPANY.legalName}.`} />
      <Prose>
        <h2>Using this website</h2>
        <p>By using this website you agree to these terms. If you do not agree, please do not use it. These terms cover this website only; our products, including ZEZO OS, are provided under separate agreements.</p>

        <h2>Content</h2>
        <p>The content on this website is provided for general information about {COMPANY.shortName} and our products. Product features described here may change, and some may be in preview or available only in certain editions. Nothing on this website is an offer or a binding commitment.</p>

        <h2>Intellectual property</h2>
        <p>The TechToly and ZEZO names, logos, designs, text and other content on this website belong to {COMPANY.legalName} or its licensors. You may not copy, modify or use them for commercial purposes without our written permission.</p>

        <h2>Acceptable use</h2>
        <ul>
          <li>Do not attempt to disrupt, overload or gain unauthorised access to this website or our systems.</li>
          <li>Do not use the contact form to send spam, unlawful or harmful content.</li>
          <li>Do not scrape or copy the website in bulk by automated means.</li>
        </ul>

        <h2>Links to other websites</h2>
        <p>This website may link to other websites, including our product sites and third-party services. We are not responsible for the content or practices of websites we do not control.</p>

        <h2>Liability</h2>
        <p>This website is provided &quot;as is&quot;. To the extent permitted by law, {COMPANY.shortName} is not liable for any loss arising from your use of, or inability to use, this website.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India. Courts in India will have jurisdiction over any dispute arising from them.</p>

        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. See also our <a href="/legal/privacy">privacy policy</a>.</p>
      </Prose>
    </>
  );
}
