"use client";

import { useState, FormEvent } from "react";
import { siteData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import { MapPin, CheckCircle2, AlertCircle, Upload, Sparkles } from "lucide-react";

export function SurveyFormClient() {
  const [surveyorName, setSurveyorName] = useState("");
  const [locationName, setLocationName] = useState("");
  const [latitude, setLatitude] = useState<string>("");
  const [longitude, setLongitude] = useState<string>("");
  const [needCategory, setNeedCategory] = useState(siteData.departments[0]);
  const [priorityScore, setPriorityScore] = useState(3);
  const [beneficiaryCount, setBeneficiaryCount] = useState("");
  const [findings, setFindings] = useState("");
  const [evidenceUrls, setEvidenceUrls] = useState<string[]>([]);
  const [aiAdvice, setAiAdvice] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function detectLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
      },
      () => {}
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/surveys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          surveyorName,
          locationName,
          latitude: latitude ? Number(latitude) : null,
          longitude: longitude ? Number(longitude) : null,
          needCategory,
          priorityScore: Number(priorityScore),
          beneficiaryCount: beneficiaryCount ? Number(beneficiaryCount) : null,
          findings,
          evidenceUrls,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Survey submission failed.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setFindings("");
    } catch {
      setStatus("error");
      setFeedback("Network error.");
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge>Field Survey Intake</Badge>
        <Button type="button" variant="outline" size="sm" onClick={detectLocation}>
          <MapPin className="h-3.5 w-3.5" /> Capture GPS Coordinates
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Surveyor Name *
            </label>
            <input
              type="text"
              required
              value={surveyorName}
              onChange={(e) => setSurveyorName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              School / Village / Home Location *
            </label>
            <input
              type="text"
              required
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder="e.g., ZPHS Kotaguda, Kondapur"
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Department *
            </label>
            <select
              value={needCategory}
              onChange={(e) => setNeedCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm"
            >
              {siteData.departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Priority (1–5)
            </label>
            <input
              type="number"
              min={1}
              max={5}
              value={priorityScore}
              onChange={(e) => setPriorityScore(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Latitude
            </label>
            <input
              type="text"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              placeholder="17.39..."
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Longitude
            </label>
            <input
              type="text"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              placeholder="78.31..."
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-ink-muted">
            Estimated Beneficiaries
          </label>
          <input
            type="number"
            min={0}
            value={beneficiaryCount}
            onChange={(e) => setBeneficiaryCount(e.target.value)}
            placeholder="Optional count"
            className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm sm:w-56"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-ink-muted">
            Survey Findings &amp; Needs Assessment *
          </label>
          <textarea
            required
            rows={4}
            value={findings}
            onChange={(e) => setFindings(e.target.value)}
            placeholder="Document observed infrastructure, health, education, or community needs..."
            className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-terracotta">
            <Upload className="h-3.5 w-3.5" />
            Upload Evidence Photo
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const fd = new FormData();
                fd.append("file", f);
                fd.append("bucket", "survey-evidence");
                const r = await fetch("/api/upload", { method: "POST", body: fd });
                const d = await r.json();
                if (r.ok && d.url) {
                  setEvidenceUrls((prev) => [...prev, d.url]);
                  setFeedback("Evidence photo uploaded.");
                } else {
                  setStatus("error");
                  setFeedback(d.error ?? "Upload failed.");
                }
              }}
            />
          </label>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={async () => {
              if (!findings.trim()) return;
              const r = await fetch("/api/ai", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  mode: "survey_analysis",
                  language: "English",
                  query: `${needCategory} at ${locationName}: ${findings}`,
                }),
              });
              const d = await r.json();
              if (d.answer) setAiAdvice(d.answer);
            }}
          >
            <Sparkles className="h-3.5 w-3.5" /> AI Project Recommendation
          </Button>
          {evidenceUrls.length > 0 && (
            <span className="font-mono text-xs text-ink-muted">
              {evidenceUrls.length} file(s) attached
            </span>
          )}
        </div>

        {aiAdvice && (
          <div className="whitespace-pre-line rounded-xl border border-terracotta/25 bg-terracotta/5 p-4 text-xs text-ink">
            {aiAdvice}
          </div>
        )}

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
          {status === "loading" ? "Submitting..." : "Submit Field Survey"}
        </Button>
      </form>
    </Card>
  );
}
