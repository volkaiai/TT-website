import { NextResponse } from "next/server";

// INTEGRATION POINT for company enquiries.
// Set CONTACT_WEBHOOK_URL to forward messages (a CRM lead webhook, Zapier hook or inbox service).
// Until it is set this endpoint answers 503, so the site never shows a fake "message sent".

const TOPICS = ["partnership", "zezo", "careers", "press", "other"];

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "invalid_json" }, { status: 400 }); }
  const s = (k: string, max = 200) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  const data = { name: s("name"), company: s("company"), email: s("email"), topic: s("topic"), message: s("message", 5000) };
  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "invalid";
  if (!TOPICS.includes(data.topic)) errors.topic = "invalid";
  if (data.message.length < 10) errors.message = "too_short";
  if (Object.keys(errors).length) return NextResponse.json({ error: "validation", fields: errors }, { status: 422 });

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  try {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source: "techtoly-website", at: new Date().toISOString() }) });
    if (!r.ok) return NextResponse.json({ error: "upstream", status: r.status }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "upstream_unreachable" }, { status: 502 });
  }
}
