import { NextResponse } from "next/server";

/**
 * Contact form endpoint.
 *
 * Delivers messages by e-mail through Resend's HTTP API when these
 * environment variables are set (see .env.example):
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 *
 * Without them it answers 503 and the form falls back to opening the
 * visitor's own e-mail app with the message pre-filled.
 */

type Payload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  inquiry?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots that fill the hidden field get a silent "success".
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 150);
  const company = clean(body.company, 120);
  const inquiry = clean(body.inquiry, 80) || "General";
  const message = clean(body.message, 3000);

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 422 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid e-mail address." }, { status: 422 });
  if (message.length < 10) return NextResponse.json({ error: "Please write a slightly longer message." }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: "E-mail delivery is not configured." }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["E-mail", email],
    ["Company", company || "—"],
    ["Enquiry", inquiry],
  ];
  const html = `
    <h2 style="font-family:Georgia,serif;color:#12261b">New portfolio enquiry</h2>
    <table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="color:#6b7280">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry — ${inquiry} — ${name}`,
        html,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ error: "Message could not be sent. Please use e-mail or WhatsApp." }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact send failed", err);
    return NextResponse.json({ error: "Message could not be sent. Please use e-mail or WhatsApp." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
