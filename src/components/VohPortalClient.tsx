"use client";

import { useState, FormEvent } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import { Mic2, QrCode, CheckCircle2, AlertCircle, Award } from "lucide-react";

export function VohPortalClient() {
  const [participantName, setParticipantName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [collegeOrCity, setCollegeOrCity] = useState("");
  const [category, setCategory] = useState("Light Music");
  const [auditionMediaUrl, setAuditionMediaUrl] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrToken, setQrToken] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/voh/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantName,
          email,
          phone,
          collegeOrCity,
          category,
          auditionMediaUrl,
          paymentReference,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Registration failed.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      if (data.qrToken) {
        setQrToken(data.qrToken);
        const url = await QRCode.toDataURL(`VOH:${data.qrToken}`);
        setQrDataUrl(url);
      }
    } catch {
      setStatus("error");
      setFeedback("Network error.");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <Card className="p-6 sm:p-8 lg:col-span-7">
        <div className="flex items-center gap-2">
          <Mic2 className="h-5 w-5 text-terracotta" />
          <h2 className="font-serif text-3xl text-ink">
            Participant Registration &amp; Audition
          </h2>
        </div>
        <p className="mt-2 text-xs text-ink-muted">
          Submit your details, audition link, and UPI/payment reference. Once
          verified by the executive team, your QR pass activates for round
          check-in and certificate issuance.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                Participant Name *
              </label>
              <input
                type="text"
                required
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                Phone *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                College / City *
              </label>
              <input
                type="text"
                required
                value={collegeOrCity}
                onChange={(e) => setCollegeOrCity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm"
              >
                <option value="Classical">Classical</option>
                <option value="Light Music">Light Music</option>
                <option value="Western">Western</option>
                <option value="Fusion / Folk">Fusion / Folk</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                Audition Video/Audio URL
              </label>
              <input
                type="url"
                value={auditionMediaUrl}
                onChange={(e) => setAuditionMediaUrl(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                UPI / Payment Reference
              </label>
              <input
                type="text"
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
                placeholder="UTR / Transaction ID"
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm font-mono"
              />
            </div>
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 rounded-xl bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Registering..." : "Register for Voice of Hyderabad"}
          </Button>
        </form>
      </Card>

      <div className="space-y-6 lg:col-span-5">
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-terracotta" />
            <h3 className="font-serif text-2xl text-ink">QR Audition Pass</h3>
          </div>
          {qrDataUrl ? (
            <div className="mt-4 flex flex-col items-center rounded-2xl border border-border bg-surface p-5">
              <img src={qrDataUrl} alt="VOH QR Pass" className="h-44 w-44 rounded-xl bg-white p-2" />
              <p className="mt-3 font-mono text-xs text-ink">{qrToken}</p>
              <Badge variant="success" className="mt-2">
                Pass Generated
              </Badge>
            </div>
          ) : (
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Your scannable QR attendance pass will appear here immediately
              after registration is saved.
            </p>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-terracotta" />
            <h3 className="font-serif text-2xl text-ink">
              Judging &amp; Certificates
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
            Judges score participants across Pitch (0–10), Rhythm (0–10), and
            Expression (0–10) in Rounds 1–4 inside the{" "}
            <a href="/dashboard" className="font-semibold text-terracotta hover:underline">
              Staff Portal
            </a>
            . Verified finalists receive unique certificate codes.
          </p>
          {qrToken && (
            <div className="mt-4 rounded-xl border border-border bg-surface p-4 text-center print:border-2 print:border-black">
              <p className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                Chaitanya Spandana · CBIT Hyderabad
              </p>
              <p className="mt-1 font-serif text-xl text-ink">
                Certificate of Participation
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Awarded to <strong>{participantName || "Participant"}</strong> ({category})
              </p>
              <p className="mt-1 font-mono text-[10px] text-ink-muted">
                Pass ID: {qrToken}
              </p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="mt-3 print:hidden"
                onClick={() => window.print()}
              >
                Print / Save PDF Certificate
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
