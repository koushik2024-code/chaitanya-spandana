"use client";

import { useState, FormEvent } from "react";
import { siteData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle } from "lucide-react";

export function RecruitmentFormClient() {
  const [applicantName, setApplicantName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [department, setDepartment] = useState("CSE");
  const [studyYear, setStudyYear] = useState("II");
  const [email, setEmail] = useState("");
  const [preferredDomain, setPreferredDomain] = useState(siteData.departments[0]);
  const [statement, setStatement] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/recruitment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicantName,
          rollNo,
          department,
          studyYear,
          email,
          preferredDomain,
          statement,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Submission failed.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setStatement("");
    } catch {
      setStatus("error");
      setFeedback("Network error.");
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              CBIT Roll Number *
            </label>
            <input
              type="text"
              required
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              placeholder="1601..."
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm font-mono"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Branch *
            </label>
            <input
              type="text"
              required
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Year *
            </label>
            <select
              value={studyYear}
              onChange={(e) => setStudyYear(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm"
            >
              <option value="I">I</option>
              <option value="II">II</option>
              <option value="III">III</option>
              <option value="IV">IV</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Preferred Department *
            </label>
            <select
              value={preferredDomain}
              onChange={(e) => setPreferredDomain(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm"
            >
              {siteData.departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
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

        <div>
          <label className="block text-xs font-semibold uppercase text-ink-muted">
            Why do you want to join Chaitanya Spandana? *
          </label>
          <textarea
            required
            rows={4}
            value={statement}
            onChange={(e) => setStatement(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
          />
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
          {status === "loading" ? "Submitting..." : "Submit Application"}
        </Button>
      </form>
    </Card>
  );
}
