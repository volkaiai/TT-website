import type { Metadata, Viewport } from "next";
import { Figtree, Outfit } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { COMPANY, FOUNDERS } from "@/data/company";
import "./globals.css";

const display = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

const description = "TechToly Solutions builds AI-first software that runs businesses, starting with ZEZO OS: one operating system for customers, conversations, bookings and automation.";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: { default: `${COMPANY.shortName} — ${COMPANY.tagline}`, template: `%s | ${COMPANY.shortName}` },
  description,
  openGraph: { type: "website", siteName: COMPANY.shortName, title: `${COMPANY.shortName} — ${COMPANY.tagline}`, description, images: ["/brand/techtoly-logo.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#fbfaf8", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.legalName,
  alternateName: COMPANY.shortName,
  url: COMPANY.url,
  logo: `${COMPANY.url}/brand/techtoly-logo.png`,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: { "@type": "PostalAddress", ...COMPANY.postalAddress },
  founder: FOUNDERS.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role, sameAs: f.linkedin })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
