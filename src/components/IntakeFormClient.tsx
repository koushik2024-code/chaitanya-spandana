"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

export function IntakeFormClient({
  defaultRole = "contact",
}: {
  defaultRole?: "partner" | "sponsor" | "contact";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(defaultRole);
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, organization, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Submission failed.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Full Name *
          </label>
          <input
            id="contact-name" name="name" autoComplete="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Email Address *
          </label>
          <input
            id="contact-email" name="email" autoComplete="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-role" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Interest Type *
          </label>
          <select id="contact-role" name="role"
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "partner" | "sponsor" | "contact")
            }
            className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
          >
            <option value="contact">General Inquiry</option>
            <option value="partner">NGO / School / Community Partner</option>
            <option value="sponsor">Event Sponsorship</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-organization" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Department / Organisation
          </label>
          <input id="contact-organization" name="organization" autoComplete="organization"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g., CSE III / NGO Name"
            className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Message *
        </label>
        <textarea id="contact-message" name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how you would like to contribute or collaborate..."
          className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="flex items-center gap-2 rounded-xl bg-sage-light p-4 text-sm text-sage">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-terracotta-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Submitting..." : "Submit Inquiry"}
      </button>
    </form>
  );
}
