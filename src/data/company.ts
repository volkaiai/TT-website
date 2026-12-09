// Single source of truth for company facts shown on the site.
// Fields left as null are not rendered — fill them in once confirmed (registered address, CIN, etc).

export const COMPANY = {
  legalName: "TechToly Solutions Private Limited",
  shortName: "TechToly",
  domain: "techtoly.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://techtoly.com",
  tagline: "Software that runs businesses.",
  email: "hello@techtoly.com",
  careersEmail: "careers@techtoly.com",
  country: "India",
  phone: "+91-7860057243",
  phoneHref: "tel:+917860057243",
  address: "604, Royal Appt Kasam Bau, Opp Bachanni Nagar, Malad East, Mumbai, Maharashtra 400097, India",
  postalAddress: {
    streetAddress: "604, Royal Appt Kasam Bau, Opp Bachanni Nagar, Malad East",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400097",
    addressCountry: "IN",
  },
  // TODO: confirm and fill in before launch
  cin: null as string | null,
  linkedin: null as string | null,
};

export type Founder = { name: string; role: string; photo: string; linkedin: string };

export const FOUNDERS: Founder[] = [
  { name: "Kavita Prajapati", role: "CEO & Co-founder", photo: "/team/kavita-prajapati-bw.jpg", linkedin: "https://www.linkedin.com/in/kavita--prajapati/" },
  { name: "Dev Desai", role: "COO & Co-founder", photo: "/team/dev-desai-bw.jpg", linkedin: "https://www.linkedin.com/in/hellodevdesai/" },
];

export const ZEZO_URL = process.env.NEXT_PUBLIC_ZEZO_URL ?? "https://zezo.example";


export type NavLink = { href: string; label: string; note?: string };
export type NavGroup = { label: string; href: string; links: NavLink[] };

export const NAV: NavGroup[] = [
  { label: "Products", href: "/products", links: [
    { href: "/products/zezo-os", label: "ZEZO OS", note: "The AI-first business operating system" },
    { href: "/products/zezo-local", label: "ZEZO Local", note: "Google Business Profile & reviews" },
    { href: "/products", label: "All products", note: "Platform and industry editions" },
  ] },
  { label: "Industries", href: "/industries", links: [
    { href: "/industries/healthcare", label: "Clinics & healthcare", note: "Doctor OS" },
    { href: "/industries/real-estate", label: "Real estate", note: "Real Estate OS" },
    { href: "/industries/hospitality", label: "Hotels & hospitality", note: "Hospitality OS" },
    { href: "/industries/restaurants", label: "Restaurants & cafés", note: "Restaurant OS" },
    { href: "/industries/salons", label: "Salons & spas", note: "Salon OS" },
  ] },
  { label: "Capabilities", href: "/capabilities", links: [
    { href: "/capabilities/product-engineering", label: "Product engineering" },
    { href: "/capabilities/ai-automation", label: "AI agents & automation" },
    { href: "/capabilities/integrations", label: "Integrations" },
    { href: "/capabilities/product-design", label: "Product design" },
  ] },
  { label: "Company", href: "/about", links: [
    { href: "/about", label: "About us", note: "Who we are and why we exist" },
    { href: "/approach", label: "Our approach", note: "How we build" },
    { href: "/trust", label: "Trust & security", note: "How we protect data" },
    { href: "/careers", label: "Careers", note: "Join the team" },
  ] },
];
