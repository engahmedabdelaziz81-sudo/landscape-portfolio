"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Loader2, Send, TriangleAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const inquiryTypes = [
  "Landscape construction",
  "Softscape maintenance",
  "Irrigation systems",
  "Resort / hotel landscaping",
  "Project management",
  "BOQ & cost estimation",
  "Employment opportunity",
  "Other",
];

const fieldClass =
  "w-full rounded-xl border border-forest-900/15 bg-ivory px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-soft/50 transition-colors focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15";

function buildMailto(data: Record<string, string>) {
  const subject = `Portfolio enquiry — ${data.inquiry || "General"}`;
  const body = [
    `Name: ${data.name}`,
    `E-mail: ${data.email}`,
    data.company ? `Company: ${data.company}` : "",
    `Enquiry: ${data.inquiry}`,
    "",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }

      // 503 = e-mail delivery not configured on the server: hand over to the visitor's mail app.
      if (res.status === 503) {
        window.location.href = buildMailto(data);
        setStatus("mailto");
        return;
      }

      const json = (await res.json().catch(() => ({}))) as { error?: string };
      setError(json.error ?? "Something went wrong. Please try again or use e-mail / WhatsApp.");
      setStatus("error");
    } catch {
      window.location.href = buildMailto(data);
      setStatus("mailto");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="grid gap-5" aria-describedby="form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-forest-900">
            Full name <span className="text-sand-600">*</span>
          </label>
          <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-forest-900">
            E-mail <span className="text-sand-600">*</span>
          </label>
          <input id="email" name="email" type="email" required maxLength={150} autoComplete="email" className={fieldClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-forest-900">
            Company <span className="text-ink-soft/60">(optional)</span>
          </label>
          <input id="company" name="company" maxLength={120} autoComplete="organization" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="inquiry" className="mb-2 block text-sm font-medium text-forest-900">
            Enquiry type
          </label>
          <div className="relative">
            <select id="inquiry" name="inquiry" defaultValue={inquiryTypes[0]} className={cn(fieldClass, "appearance-none pr-10")}>
              {inquiryTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-soft"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-forest-900">
          Message <span className="text-sand-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          placeholder="Tell me about the project, location and timeline…"
          className={cn(fieldClass, "resize-y")}
        />
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={buttonClasses("primary", "sm:w-auto")}>
          {status === "sending" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <Send className="size-4" aria-hidden />
          )}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        <div id="form-status" role="status" aria-live="polite" className="text-sm">
          {status === "sent" && (
            <p className="flex items-center gap-2 text-forest-700">
              <CheckCircle2 className="size-4" aria-hidden /> Thank you — your message was sent.
            </p>
          )}
          {status === "mailto" && (
            <p className="flex items-center gap-2 text-forest-700">
              <CheckCircle2 className="size-4" aria-hidden /> Your e-mail app opened with the message ready to send.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-red-700">
              <TriangleAlert className="size-4" aria-hidden /> {error}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
