// Page content for the TechToly site. Product facts mirror the ZEZO product site (apps/site/src/data/industries.ts)
// and docs/ — keep them in step when the product changes. No invented customers, numbers or certifications.

import type { LucideIcon } from "lucide-react";
import {
  Bot, BrainCircuit, Building2, Cable, CalendarCheck, ChartNoAxesColumn, Code2, Hotel, KeyRound, Layers,
  LayoutDashboard, MapPin, Megaphone, MessageCircle, MessagesSquare, Palette, PhoneCall, Receipt, Scissors,
  ShieldCheck, Star, Stethoscope, UserCheck, Users, UtensilsCrossed, Workflow,
} from "lucide-react";

export type Item = { icon?: LucideIcon; title: string; body: string };

/* ───────────────────────── ZEZO OS ───────────────────────── */

export const ZEZO_MODULES: Item[] = [
  { icon: Users, title: "CRM & contacts", body: "One record per customer, shared by every module — every call, message, booking, invoice and review attached to the same person." },
  { icon: MessageCircle, title: "Unified inbox", body: "WhatsApp, voice, email and SMS land in one inbox, assigned to the right person with the full customer history beside it." },
  { icon: PhoneCall, title: "AI calling", body: "An AI receptionist that answers calls around the clock, books against real availability and hands over to a person when it should." },
  { icon: CalendarCheck, title: "Bookings & scheduling", body: "Appointments, site visits, tables and rooms on calendars tied to real staff and resources, with automatic reminders." },
  { icon: Workflow, title: "Workflow automation", body: "When something happens — a new lead, a missed call, a completed visit — workflows follow up, assign tasks and notify the team." },
  { icon: Megaphone, title: "Campaigns", body: "Targeted WhatsApp, SMS and email campaigns built from the customer record, not from a spreadsheet export." },
  { icon: ChartNoAxesColumn, title: "Analytics", body: "Revenue, conversion, response times and retention on one dashboard, filtered by location, team or channel." },
  { icon: Receipt, title: "Billing & payments", body: "Invoices, packages, memberships and UPI payments, reconciled against the customer and the service delivered." },
  { icon: MapPin, title: "Local & reviews", body: "Google Business Profile, reviews and local SEO managed from inside ZEZO through the ZEZO Local module." },
];

export const ZEZO_FLOW = [
  { title: "Every channel arrives in one place", body: "Calls, WhatsApp messages, portal enquiries and web forms are captured into the unified inbox and matched to a customer record." },
  { title: "AI agents respond with your knowledge", body: "Agents answer questions, qualify leads and book time using the business's own services, prices and availability." },
  { title: "Workflows act on every event", body: "Each booking, payment or status change triggers the next step: a reminder, a task, a follow-up or a review request." },
  { title: "People approve what matters", body: "Anything public-facing or financial waits in an approval queue so the team stays in control of what goes out." },
  { title: "One dashboard shows the whole business", body: "Because every module shares the same record, reporting is live and complete without exports or manual stitching." },
];

export const ZEZO_AI: Item[] = [
  { icon: PhoneCall, title: "AI receptionist", body: "Answers calls and WhatsApp messages 24×7, books appointments and captures details for the team." },
  { icon: MessagesSquare, title: "AI sales agent", body: "Replies to enquiries in under a minute, qualifies interest and schedules the next step." },
  { icon: Star, title: "AI review replies", body: "Drafts on-brand responses to Google reviews for a person to approve, edit or reject." },
  { icon: UserCheck, title: "Human approval built in", body: "Every agent works within permissions and approval rules set by the business owner." },
];

export const ZEZO_LOCAL_FEATURES: Item[] = [
  { icon: Cable, title: "Google Business Profile connection", body: "Connect Google accounts securely, map each location to a ZEZO business and monitor connection health." },
  { icon: LayoutDashboard, title: "Profile management", body: "Keep hours, categories, contact details and attributes accurate across every location from one screen." },
  { icon: Star, title: "Review inbox", body: "All Google reviews in one place with filters for rating, reply status and location, synced on a schedule." },
  { icon: Bot, title: "AI-drafted replies", body: "Suggested replies written in the business's tone, with rules for when a person must approve before posting." },
  { icon: ShieldCheck, title: "Approval queue", body: "Replies and profile changes move through review by role, so nothing is published without the right sign-off." },
  { icon: ChartNoAxesColumn, title: "Local insights", body: "Calls, direction requests and profile views over time, alongside review trends, by location." },
];

/* ───────────────────────── Industries ───────────────────────── */

export type Industry = {
  slug: string;
  name: string;
  edition: string;
  icon: LucideIcon;
  color: string;
  tagline: string;
  summary: string;
  challenges: Item[];
  features: Item[];
  story: string[];
  modules: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "healthcare", name: "Clinics & healthcare", edition: "Doctor OS", icon: Stethoscope, color: "#0f7c94",
    tagline: "Your clinic. Connected and intelligent.",
    summary: "Patients, appointments, consultations, prescriptions and follow-ups in one system — with an AI receptionist that answers every call and WhatsApp message, even after hours.",
    challenges: [
      { title: "Missed calls are missed patients", body: "Front desks juggle walk-ins and phones at the same time. Calls after hours or during rush go unanswered and the patient books elsewhere." },
      { title: "History lives in too many places", body: "Notes, prescriptions and reports sit across paper files, chat threads and separate software, so doctors walk into visits without context." },
      { title: "Follow-ups depend on memory", body: "Reminders for reviews, repeat visits and test results are manual, and they slip when the clinic is busy." },
    ],
    features: [
      { icon: PhoneCall, title: "AI receptionist for calls and WhatsApp", body: "Answers questions, books the right doctor and slot, and confirms on WhatsApp automatically." },
      { icon: CalendarCheck, title: "Appointments and consultation queue", body: "Doctor-wise calendars and a live queue so the front desk and consultation rooms stay in sync." },
      { icon: Users, title: "Patient records and visit history", body: "Every visit, note and prescription on one patient timeline, visible before the consultation starts." },
      { icon: MessageCircle, title: "Prescriptions on WhatsApp", body: "Prescriptions and instructions sent to the patient's phone the moment the visit is closed." },
      { icon: Workflow, title: "Follow-up and review reminders", body: "Automatic reminders for follow-up visits, and review requests after a good experience." },
      { icon: ChartNoAxesColumn, title: "Doctor dashboard and revenue", body: "Consultations, revenue and no-show rates by doctor and by day." },
    ],
    story: ["A patient calls after hours", "The AI receptionist books the right doctor", "WhatsApp confirms and reminds", "The doctor sees history before the visit", "The prescription and follow-up go out automatically"],
    modules: ["CRM & contacts", "AI calling", "Bookings & scheduling", "Unified inbox", "Workflow automation", "Analytics"],
  },
  {
    slug: "real-estate", name: "Real estate", edition: "Real Estate OS", icon: Building2, color: "#2f7a5b",
    tagline: "Properties, customers and deals in one place.",
    summary: "Inventory, buyers, site visits and deals — with an AI sales agent that replies to every portal enquiry in under a minute.",
    challenges: [
      { title: "Leads go cold in minutes", body: "Portal enquiries arrive at all hours. The first broker to respond usually wins, and slow replies lose buyers." },
      { title: "Inventory and CRM don't talk", body: "Unit availability sits in one sheet, buyer interest in another, so matching the right property to the right buyer is guesswork." },
      { title: "No view of the pipeline", body: "Site visits, negotiations and closures are tracked in personal phones, so managers can't see what will close this month." },
    ],
    features: [
      { icon: Layers, title: "Property and unit inventory", body: "Projects, towers and units with live status, pricing and media, ready to share." },
      { icon: Users, title: "Buyer, seller and investor CRM", body: "Requirements, budgets and preferences captured once and matched to inventory automatically." },
      { icon: Bot, title: "AI enquiry handling", body: "Every enquiry gets an instant, informed reply that qualifies the buyer and suggests matching units." },
      { icon: CalendarCheck, title: "Site visit scheduling", body: "Visits booked against agent availability, with reminders and directions sent on WhatsApp." },
      { icon: Workflow, title: "Follow-up automation", body: "Sequences that keep every lead warm after a visit, without relying on an agent's memory." },
      { icon: ChartNoAxesColumn, title: "Sales pipeline and deals", body: "Stage-by-stage pipeline with expected value, so forecasts come from data, not guesses." },
    ],
    story: ["A buyer enquires on a portal", "The AI sales agent qualifies and recommends", "A site visit is booked", "The deal moves through the pipeline", "Sales are tracked on one dashboard"],
    modules: ["CRM & contacts", "Unified inbox", "Bookings & scheduling", "Workflow automation", "Campaigns", "Analytics"],
  },
  {
    slug: "hospitality", name: "Hotels & hospitality", edition: "Hospitality OS", icon: Hotel, color: "#8a3f6b",
    tagline: "Guest experiences and hotel operations, connected.",
    summary: "Reservations, front desk, rooms, housekeeping and guest messaging — with an AI receptionist that takes bookings around the clock.",
    challenges: [
      { title: "Direct bookings slip away", body: "Guests who message or call directly wait for a reply and end up booking through an aggregator — at a commission." },
      { title: "Front desk and housekeeping out of step", body: "Room status is passed along by phone and paper, so check-ins wait on rooms that are already clean." },
      { title: "Guests are strangers every time", body: "Preferences and past stays aren't recorded anywhere the next shift can see." },
    ],
    features: [
      { icon: CalendarCheck, title: "Reservations and room calendar", body: "A live calendar of rooms and rates, with direct bookings captured from every channel." },
      { icon: UserCheck, title: "Check-in and check-out", body: "Fast front-desk flows with ID capture, room assignment and settlement in one place." },
      { icon: Layers, title: "Room status and housekeeping", body: "Housekeeping tasks triggered on check-out, with room status visible to the front desk instantly." },
      { icon: Users, title: "Guest profiles and preferences", body: "Every stay, request and preference remembered for the next visit." },
      { icon: PhoneCall, title: "AI receptionist", body: "Answers availability questions and takes bookings on calls and WhatsApp, day and night." },
      { icon: ChartNoAxesColumn, title: "Occupancy and revenue analytics", body: "Occupancy, ADR and revenue by room type and channel, updated live." },
    ],
    story: ["A guest asks about rooms on WhatsApp", "The AI checks availability and books", "Check-in assigns a clean room", "Housekeeping is triggered at check-out", "Revenue and occupancy update live"],
    modules: ["CRM & contacts", "AI calling", "Bookings & scheduling", "Billing & payments", "Analytics", "Local & reviews"],
  },
  {
    slug: "restaurants", name: "Restaurants & cafés", edition: "Restaurant OS", icon: UtensilsCrossed, color: "#c4501b",
    tagline: "Orders, customers and the kitchen, connected.",
    summary: "Tables, menu, orders, kitchen display and delivery — with an AI assistant that takes orders and bookings on WhatsApp.",
    challenges: [
      { title: "Orders arrive from everywhere", body: "Dine-in, phone, WhatsApp and delivery apps each have their own screen, and the kitchen pays for the confusion." },
      { title: "Regulars are invisible", body: "There's no record of who comes back, what they order or when they last visited, so loyalty is left to chance." },
      { title: "Peak hours are guesswork", body: "Without clean sales data by hour and item, staffing and purchasing are planned on instinct." },
    ],
    features: [
      { icon: LayoutDashboard, title: "Floor plan and tables", body: "A live floor plan with table status, reservations and waitlist." },
      { icon: Receipt, title: "Menu and pricing", body: "One menu with variants, modifiers and channel-specific pricing." },
      { icon: MessagesSquare, title: "Live orders across channels", body: "Dine-in, takeaway, WhatsApp and delivery orders in a single queue." },
      { icon: UtensilsCrossed, title: "Kitchen display system", body: "Orders routed to the right station and marked ready without paper tickets." },
      { icon: Star, title: "Customer CRM and loyalty", body: "Know your regulars, reward them, and bring lapsed guests back with targeted offers." },
      { icon: ChartNoAxesColumn, title: "Sales and peak-hour analytics", body: "Sales by item, hour and channel to plan staff and stock." },
    ],
    story: ["A table is seated", "The order reaches the kitchen display", "The kitchen marks it ready", "Payment is settled by UPI", "Sales update on the dashboard"],
    modules: ["CRM & contacts", "Unified inbox", "Billing & payments", "Campaigns", "Analytics", "Local & reviews"],
  },
  {
    slug: "salons", name: "Salons & spas", edition: "Salon OS", icon: Scissors, color: "#a8457a",
    tagline: "Appointments, staff and client experiences in one place.",
    summary: "Appointments, stylists, services, memberships and payments — with an AI receptionist that books against real stylist availability.",
    challenges: [
      { title: "The phone never stops", body: "Stylists stop mid-service to answer calls and messages, and double bookings happen when the book is on paper." },
      { title: "Clients don't come back on time", body: "Without reminders tied to the service cycle, regular clients drift to a competitor." },
      { title: "Packages are hard to track", body: "Memberships and prepaid packages are tracked manually, leading to disputes and lost revenue." },
    ],
    features: [
      { icon: CalendarCheck, title: "Appointment calendar by stylist", body: "Every stylist's day in one view, with service durations and buffers built in." },
      { icon: Users, title: "Client profiles and preferences", body: "Service history, products used and notes on every client." },
      { icon: Layers, title: "Services and packages", body: "Service menus, combos and prepaid packages with balances tracked automatically." },
      { icon: Star, title: "Memberships and loyalty", body: "Memberships, points and rewards linked to every visit and payment." },
      { icon: PhoneCall, title: "AI receptionist", body: "Books on calls and WhatsApp against real availability, so stylists keep working." },
      { icon: ChartNoAxesColumn, title: "Revenue and retention analytics", body: "Revenue per stylist, rebooking rate and client retention at a glance." },
    ],
    story: ["A client books on WhatsApp", "The right stylist is assigned", "The service is checked in and completed", "Payment and loyalty points are recorded", "A rebooking and review request follow"],
    modules: ["CRM & contacts", "AI calling", "Bookings & scheduling", "Billing & payments", "Campaigns", "Local & reviews"],
  },
];

/* ───────────────────────── Capabilities ───────────────────────── */

export type Capability = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  intro: string;
  points: Item[];
  inZezo: string[];
  practices: string[];
};

export const CAPABILITIES: Capability[] = [
  {
    slug: "product-engineering", icon: Code2, title: "Product engineering",
    short: "Full-stack platforms, designed and engineered in-house from data model to interface.",
    intro: "Every line of ZEZO is written by our own team. We build multi-tenant web platforms that stay fast, safe and maintainable as they grow from a prototype to thousands of businesses.",
    points: [
      { icon: Layers, title: "Modular architecture", body: "A modular monolith in one TypeScript codebase: clear module boundaries without the overhead of premature microservices." },
      { icon: KeyRound, title: "Multi-tenant by design", body: "Tenant isolation, role-based permissions and business-level scoping are enforced on the server on every request." },
      { icon: Workflow, title: "Event-driven core", body: "Business events flow through a reliable outbox and background workers, so automations and integrations never block the user." },
      { icon: LayoutDashboard, title: "Interfaces that work at the counter", body: "Responsive, accessible interfaces tested against the reality of a busy front desk on a mid-range phone." },
    ],
    inZezo: ["The ZEZO OS dashboard and its five industry editions", "The ZEZO Local module and its service package", "The ZEZO product website and this company site"],
    practices: ["TypeScript end to end, strict mode", "Automated tests on every service, run on every change", "Ports-and-adapters design so providers can be swapped", "Small, reviewed changes shipped often"],
  },
  {
    slug: "ai-automation", icon: BrainCircuit, title: "AI agents & automation",
    short: "Voice and chat agents, AI drafting and workflow automation wired into real operations.",
    intro: "We put AI where it removes real work — answering, qualifying, booking, drafting and following up — and we wrap it in permissions and approvals so the business stays in control.",
    points: [
      { icon: PhoneCall, title: "Voice and chat agents", body: "Agents that answer calls and WhatsApp messages using the business's own services, prices and availability." },
      { icon: Bot, title: "AI drafting", body: "Suggested replies to reviews and messages written in the business's tone, ready for a person to approve." },
      { icon: Workflow, title: "Workflow automation", body: "Triggers, conditions and actions that turn everyday events into follow-ups, tasks and notifications." },
      { icon: UserCheck, title: "Human in the loop", body: "Approval queues, role rules and audit trails for anything public-facing or financial." },
    ],
    inZezo: ["AI receptionist and AI sales agent across the editions", "AI-drafted Google review replies with approval rules in ZEZO Local", "Workflow automation in ZEZO Core OS"],
    practices: ["AI behind a provider interface, never hard-wired to one model", "Clear labels on AI-generated content", "Approvals by default for anything published", "Measured by time saved and outcomes, not novelty"],
  },
  {
    slug: "integrations", icon: Cable, title: "Integrations",
    short: "WhatsApp, Google Business Profile, calendars, payments and the tools businesses already use.",
    intro: "A business operating system is only as good as what it connects to. We build integrations that are resilient to outages, honest about their status and careful with credentials.",
    points: [
      { icon: MessageCircle, title: "Messaging and voice", body: "WhatsApp, voice, SMS and email providers behind one messaging layer, so channels can be added without rewiring the product." },
      { icon: MapPin, title: "Google Business Profile", body: "OAuth connection, location mapping, reviews and insights through Google's official APIs." },
      { icon: Receipt, title: "Payments", body: "UPI and payment gateway flows reconciled against invoices and customers." },
      { icon: ShieldCheck, title: "Built to fail safely", body: "Timeouts, retries with back-off, rate-limit budgets and health reporting on every connection." },
    ],
    inZezo: ["Google Business Profile connection and sync in ZEZO Local", "Provider interfaces for messaging, voice, email, SMS, payments and AI", "Webhooks in and out of the ZEZO platform"],
    practices: ["Credentials encrypted at rest and never sent to the browser", "Official APIs only — no scraping", "Connection health shown to the user, not hidden", "Mock and live modes clearly separated and labelled"],
  },
  {
    slug: "product-design", icon: Palette, title: "Product design",
    short: "Research-led interface and brand design for software that busy people actually use.",
    intro: "We design for the receptionist at 9 a.m., the owner checking numbers at night and the manager on the move. Good design here means fewer clicks and fewer mistakes.",
    points: [
      { icon: Users, title: "Grounded in operations", body: "We map the real workflow of each industry before we draw a single screen." },
      { icon: Palette, title: "One design system", body: "Shared tokens and components keep every module and edition consistent and quick to build." },
      { icon: LayoutDashboard, title: "Mobile-first", body: "Every core flow works on a phone, because that is where many businesses run." },
      { icon: ShieldCheck, title: "Accessible by default", body: "Keyboard support, contrast and reduced-motion preferences are part of the definition of done." },
    ],
    inZezo: ["The ZEZO OS interface and its edition-specific accents", "The ZEZO brand and product website", "The TechToly identity and this site"],
    practices: ["Prototype first, then build", "Design tokens shared between product and marketing", "Copy written as carefully as code", "Test with the people who will use it"],
  },
];

/* ───────────────────────── Company ───────────────────────── */

export const PRINCIPLES: Item[] = [
  { title: "One system, not ten tools", body: "Customers, conversations, bookings and billing belong in one place. We build products that replace the patchwork, not add to it." },
  { title: "AI where it earns its place", body: "Agents that answer, follow up and draft — measured by the hours they give back, not by how clever the demo looks." },
  { title: "People stay in charge", body: "Anything that speaks for a business in public, or moves money, waits for a human yes. Automation with an approval step built in." },
  { title: "Built for how business runs here", body: "WhatsApp-first, mobile-first and priced for growing businesses in India — then ready for everywhere else." },
];

export const PROCESS = [
  { title: "Understand", body: "We sit with the people doing the work — front desks, sales teams, kitchens — and map how the day actually runs." },
  { title: "Prototype", body: "We build a clickable version of the product before the backend, so real users can react to it early." },
  { title: "Build", body: "We engineer in small, tested increments behind clear interfaces, so each piece can ship on its own." },
  { title: "Launch carefully", body: "New capabilities start in a clearly labelled mock or preview mode, then go live once they are proven." },
  { title: "Improve", body: "We watch how features are used, talk to customers and keep refining what matters most to them." },
];

export const VALUES: Item[] = [
  { title: "Own the outcome", body: "We measure our work by what changes for the business using it — calls answered, bookings kept, hours saved." },
  { title: "Craft over volume", body: "Fewer features, finished properly. Every screen should make sense to someone running a front desk at 9 a.m." },
  { title: "Earn trust slowly", body: "Customer data is theirs. We ask for the least access we need and keep humans in the loop on anything public." },
  { title: "Be honest about status", body: "If an integration is down or a feature is in preview, the product says so. No fake success screens." },
];

export const TRUST: Item[] = [
  { icon: KeyRound, title: "Credentials stay on the server", body: "Access tokens and secrets for connected services are encrypted at rest with AES-256-GCM and are never sent to the browser or included in API responses." },
  { icon: UserCheck, title: "Role-based permissions", body: "Every action is checked on the server against the user's role and the businesses they are allowed to manage. Unknown sessions are refused, not guessed." },
  { icon: ShieldCheck, title: "Approvals for public actions", body: "Review replies, profile changes and other public-facing actions can require approval by role before anything is published." },
  { icon: Layers, title: "Tenant isolation", body: "Each business's data is scoped to that business. The platform is designed with database row-level security as a further layer of protection." },
  { icon: Cable, title: "Official APIs only", body: "We integrate through providers' official APIs and follow their policies — no scraping, no automated claims of ownership." },
  { icon: ChartNoAxesColumn, title: "Transparent status", body: "Connection health, sync status and mock-versus-live data are shown in the product, so teams always know what they are looking at." },
];

export const CAREER_REASONS: Item[] = [
  { title: "Real ownership", body: "You own features end to end — from talking to the customer to shipping and measuring the result." },
  { title: "Work that ships", body: "Small teams and short cycles mean your work reaches real businesses in weeks, not quarters." },
  { title: "Hard, useful problems", body: "AI agents, integrations and multi-tenant systems that have to work for a clinic on a Monday morning." },
  { title: "Learn across the stack", body: "Product, design, engineering and customer success sit together. Everyone sees the whole picture." },
];

export const CAREER_AREAS: Item[] = [
  { icon: Code2, title: "Engineering", body: "TypeScript, Next.js and Node across a monorepo — product features, integrations and the AI layer." },
  { icon: Palette, title: "Product & design", body: "Turn messy real-world operations into screens a busy receptionist understands in seconds." },
  { icon: Users, title: "Customer success", body: "Onboard businesses onto ZEZO, learn how they work, and bring that back to the product team." },
  { icon: Megaphone, title: "Growth", body: "Tell the ZEZO story to clinics, property firms, hotels, restaurants and salons." },
];

export const HIRING_STEPS = [
  { title: "Write to us", body: "Send a short note and links to work you're proud of." },
  { title: "Intro conversation", body: "A 30-minute call about you, us and what you'd like to work on." },
  { title: "Practical exercise", body: "A short task close to the real work, sized to respect your time — no trick puzzles." },
  { title: "Meet the team", body: "Talk with the people you'd work with every day, then we decide together." },
];
