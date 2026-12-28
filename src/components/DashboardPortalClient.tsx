"use client";

import { useState, useEffect, FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import {
  ShieldCheck,
  Database,
  LogOut,
  CheckCircle2,
  Lock,
  ClipboardList,
  Mic2,
  Users,
  FileEdit,
  Activity,
  Briefcase,
  QrCode,
} from "lucide-react";

type Role = "member" | "lead" | "executive" | "faculty" | "admin" | "viewer";

type PortalTab =
  | "projects"
  | "tasks"
  | "surveys"
  | "voh"
  | "recruitment"
  | "sponsors"
  | "ledger"
  | "alumni"
  | "cms"
  | "audit"
  | "beneficiaries";

const TABS: {
  id: PortalTab;
  label: string;
  minRoles: Role[];
  icon: typeof ClipboardList;
}[] = [
  { id: "projects", label: "Project Lifecycle", minRoles: ["lead", "executive", "faculty", "admin"], icon: ClipboardList },
  { id: "tasks", label: "Tasks & Attendance", minRoles: ["member", "lead", "executive", "faculty", "admin"], icon: QrCode },
  { id: "surveys", label: "Surveys & Approvals", minRoles: ["member", "lead", "executive", "faculty", "admin"], icon: ClipboardList },
  { id: "voh", label: "VOH Judging & Passes", minRoles: ["lead", "executive", "faculty", "admin"], icon: Mic2 },
  { id: "recruitment", label: "Recruitment", minRoles: ["executive", "faculty", "admin"], icon: Users },
  { id: "sponsors", label: "Sponsors CRM", minRoles: ["executive", "faculty", "admin"], icon: Briefcase },
  { id: "ledger", label: "Financial Ledger", minRoles: ["executive", "faculty", "admin"], icon: Activity },
  { id: "alumni", label: "Alumni", minRoles: ["executive", "faculty", "admin"], icon: Users },
  { id: "cms", label: "CMS Editor", minRoles: ["executive", "faculty", "admin"], icon: FileEdit },
  { id: "audit", label: "Audit Logs", minRoles: ["faculty", "admin"], icon: ShieldCheck },
  { id: "beneficiaries", label: "Beneficiary DBs", minRoles: ["lead", "executive", "faculty", "admin"], icon: Lock },
];

const TABLE_FOR_TAB: Record<PortalTab, string> = {
  projects: "projects",
  tasks: "project_tasks",
  surveys: "community_surveys",
  voh: "voh_registrations",
  recruitment: "recruitment_applications",
  sponsors: "sponsorship_deals",
  ledger: "financial_ledger",
  alumni: "alumni",
  cms: "cms_blocks",
  audit: "audit_logs",
  beneficiaries: "schools",
};

export function DashboardPortalClient() {
  const supabase = createClient();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [role, setRole] = useState<Role>("viewer");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [authMsg, setAuthMsg] = useState("");
  const [activeTab, setActiveTab] = useState<PortalTab>("tasks");
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);

  // CMS quick editor state
  const [cmsKey, setCmsKey] = useState("home_announcement");
  const [cmsTitle, setCmsTitle] = useState("");
  const [cmsBody, setCmsBody] = useState("");
  const [actionMsg, setActionMsg] = useState("");

  // Quick-create & AI drafter state
  const [quickA, setQuickA] = useState("");
  const [quickB, setQuickB] = useState("");
  const [quickC, setQuickC] = useState("");
  const [aiNotes, setAiNotes] = useState("");
  const [aiDraft, setAiDraft] = useState("");

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        setUserEmail(data.user.email ?? null);
        const { data: prof } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();
        setRole((prof?.role as Role) ?? "member");
      }
    });
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !userEmail) return;
    loadTabRows(activeTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, userEmail]);

  async function loadTabRows(tab: PortalTab) {
    if (!supabase) return;
    setLoadingRows(true);
    const table = TABLE_FOR_TAB[tab];
    const orderCol = tab === "cms" ? "updated_at" : "created_at";
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order(orderCol, { ascending: false })
      .limit(50);
    setRows(!error && data ? data : []);
    setLoadingRows(false);
  }

  async function handleAuth(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setAuthMsg("");
    if (authMode === "login") {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setAuthMsg(error.message);
        return;
      }
      setUserEmail(data.user.email ?? null);
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
      if (error) {
        setAuthMsg(error.message);
        return;
      }
      setAuthMsg("Account created. Check your email for verification, then sign in.");
      setAuthMode("login");
    }
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setRole("viewer");
    setRows([]);
  }

  async function updateRowStatus(table: string, id: string, patch: Record<string, unknown>) {
    if (!supabase) return;
    setActionMsg("");
    const { error } = await supabase.from(table).update(patch).eq("id", id);
    if (error) {
      setActionMsg(`Permission or validation error: ${error.message}`);
    } else {
      setActionMsg("Record updated.");
      loadTabRows(activeTab);
    }
  }

  async function handleSaveCms(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setActionMsg("");
    const { error } = await supabase.from("cms_blocks").upsert({
      key: cmsKey.trim(),
      section: "public",
      title: cmsTitle.trim(),
      content_json: { text: cmsBody.trim() },
      is_published: true,
      updated_at: new Date().toISOString(),
    });
    if (error) {
      setActionMsg(`CMS Error: ${error.message}`);
    } else {
      setActionMsg(`Saved CMS block "${cmsKey}".`);
      setCmsTitle("");
      setCmsBody("");
      loadTabRows("cms");
    }
  }

  if (!supabase) {
    return (
      <Card className="p-8">
        <div className="flex items-start gap-4">
          <Database className="mt-1 h-7 w-7 shrink-0 text-terracotta" />
          <div>
            <Badge variant="warning">Supabase Connection Required</Badge>
            <h2 className="mt-3 font-serif text-3xl text-ink">
              Operating System Portal Ready for Supabase Credentials
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              To activate live authentication, RBAC (`member`, `lead`, `executive`, `faculty`, `admin`), CMS editing, and encrypted beneficiary records, add{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>{" "}
              (and Vercel Environment Variables), then run both migrations:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 font-mono text-xs text-ink">
              <li>supabase/migrations/001_initial_schema.sql</li>
              <li>supabase/migrations/002_operating_system_schema.sql</li>
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {TABS.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center gap-2 rounded-xl border border-border bg-surface p-3 text-xs font-medium text-ink"
                >
                  <t.icon className="h-4 w-4 text-terracotta" />
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (!userEmail) {
    return (
      <Card className="mx-auto max-w-md p-8">
        <div className="flex items-center justify-between">
          <Badge>CBIT Chaitanya Spandana Auth</Badge>
          <button
            type="button"
            onClick={() =>
              setAuthMode(authMode === "login" ? "signup" : "login")
            }
            className="text-xs font-semibold text-terracotta hover:underline"
          >
            {authMode === "login" ? "Create Member Account" : "Back to Sign In"}
          </button>
        </div>

        <h2 className="mt-4 font-serif text-3xl text-ink">
          {authMode === "login" ? "Portal Sign In" : "Member Registration"}
        </h2>

        <form onSubmit={handleAuth} className="mt-6 space-y-4">
          {authMode === "signup" && (
            <div>
              <label className="block text-xs font-semibold uppercase text-ink-muted">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold uppercase text-ink-muted">
              Email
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
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
            />
          </div>
          {authMsg && <p className="text-xs text-terracotta">{authMsg}</p>}
          <Button type="submit" className="w-full">
            {authMode === "login" ? "Sign In to Portal" : "Register"}
          </Button>
        </form>
      </Card>
    );
  }

  const visibleTabs = TABS.filter(
    (t) => role === "admin" || t.minRoles.includes(role)
  );

  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="success">Authenticated</Badge>
          <span className="font-mono text-xs text-ink">
            {userEmail} · Role: <strong className="uppercase">{role}</strong>
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </Button>
      </Card>

      <div className="flex flex-wrap gap-2">
        {visibleTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === t.id
                ? "bg-terracotta text-white"
                : "border border-border bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            <t.icon className="h-3.5 w-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {actionMsg && (
        <div className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-2.5 text-xs text-ink">
          {actionMsg}
        </div>
      )}

      {activeTab === "projects" && (
        <Card className="p-6">
          <h3 className="font-serif text-2xl text-ink">Create Project Proposal</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const slug = quickA.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
              const { error } = await supabase.from("projects").insert({
                slug,
                title: quickA.trim(),
                academic_year: "2026-27",
                event_date: quickB.trim() || new Date().toISOString().slice(0, 10),
                impact_summary: quickC.trim() || "Proposed community initiative",
                is_approved: false,
              });
              setActionMsg(error ? error.message : "Project proposal created.");
              if (!error) {
                setQuickA("");
                setQuickB("");
                setQuickC("");
                loadTabRows("projects");
              }
            }}
            className="mt-4 grid gap-3 sm:grid-cols-4"
          >
            <input
              type="text"
              required
              value={quickA}
              onChange={(e) => setQuickA(e.target.value)}
              placeholder="Project title *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={quickB}
              onChange={(e) => setQuickB(e.target.value)}
              placeholder="Planned date (DD.MM.YYYY)"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={quickC}
              onChange={(e) => setQuickC(e.target.value)}
              placeholder="Objective / impact summary *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <Button type="submit" size="sm">Create Proposal</Button>
          </form>
        </Card>
      )}

      {activeTab === "voh" && (
        <Card className="p-6">
          <h3 className="font-serif text-2xl text-ink">Judge Scoring Console</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const { error } = await supabase.from("voh_scores").insert({
                registration_id: quickA.trim(),
                judge_name: userEmail ?? "Judge",
                round_number: Number(quickB) || 1,
                pitch_score: Number(quickC) || 8,
                rhythm_score: Number(quickC) || 8,
                expression_score: Number(quickC) || 8,
              });
              setActionMsg(error ? error.message : "Judge score recorded.");
              if (!error) {
                setQuickA("");
                setQuickB("");
                setQuickC("");
              }
            }}
            className="mt-4 grid gap-3 sm:grid-cols-4"
          >
            <input
              type="text"
              required
              value={quickA}
              onChange={(e) => setQuickA(e.target.value)}
              placeholder="Registration ID (UUID) *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs font-mono"
            />
            <input
              type="number"
              min={1}
              max={4}
              value={quickB}
              onChange={(e) => setQuickB(e.target.value)}
              placeholder="Round (1–4)"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="number"
              min={0}
              max={10}
              value={quickC}
              onChange={(e) => setQuickC(e.target.value)}
              placeholder="Score (0–10)"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <Button type="submit" size="sm">Submit Score</Button>
          </form>
        </Card>
      )}

      {activeTab === "tasks" && (
        <Card className="p-6">
          <h3 className="font-serif text-2xl text-ink">Assign Project Task</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const { error } = await supabase.from("project_tasks").insert({
                project_slug: quickA.trim() || "ganeshotsav-202627",
                title: quickB.trim(),
                assignee_email: quickC.trim() || null,
              });
              setActionMsg(error ? error.message : "Task assigned.");
              if (!error) {
                setQuickB("");
                loadTabRows("tasks");
              }
            }}
            className="mt-4 grid gap-3 sm:grid-cols-4"
          >
            <input
              type="text"
              value={quickA}
              onChange={(e) => setQuickA(e.target.value)}
              placeholder="Project slug (e.g. ganeshotsav-202627)"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={quickB}
              onChange={(e) => setQuickB(e.target.value)}
              placeholder="Task title *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="email"
              value={quickC}
              onChange={(e) => setQuickC(e.target.value)}
              placeholder="Assignee email"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <Button type="submit" size="sm">Add Task</Button>
          </form>
        </Card>
      )}

      {activeTab === "sponsors" && (
        <Card className="p-6">
          <h3 className="font-serif text-2xl text-ink">Add Sponsor Deal</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const { error } = await supabase.from("sponsorship_deals").insert({
                organization: quickA.trim(),
                contact_name: quickB.trim(),
                amount_inr: Number(quickC) || 0,
              });
              setActionMsg(error ? error.message : "Sponsor deal added.");
              if (!error) {
                setQuickA("");
                setQuickB("");
                setQuickC("");
                loadTabRows("sponsors");
              }
            }}
            className="mt-4 grid gap-3 sm:grid-cols-4"
          >
            <input
              type="text"
              required
              value={quickA}
              onChange={(e) => setQuickA(e.target.value)}
              placeholder="Organisation *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={quickB}
              onChange={(e) => setQuickB(e.target.value)}
              placeholder="Contact person *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="number"
              min={0}
              value={quickC}
              onChange={(e) => setQuickC(e.target.value)}
              placeholder="Amount (INR)"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <Button type="submit" size="sm">Save Sponsor</Button>
          </form>
        </Card>
      )}

      {activeTab === "ledger" && (
        <Card className="p-6">
          <h3 className="font-serif text-2xl text-ink">Record Ledger Entry</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const { error } = await supabase.from("financial_ledger").insert({
                academic_year: "2026-27",
                entry_type: quickA === "income" ? "income" : "expense",
                category: quickB.trim() || "Event Logistics",
                amount_inr: Number(quickC) || 0,
              });
              setActionMsg(error ? error.message : "Ledger entry logged for faculty approval.");
              if (!error) {
                setQuickB("");
                setQuickC("");
                loadTabRows("ledger");
              }
            }}
            className="mt-4 grid gap-3 sm:grid-cols-4"
          >
            <select
              value={quickA || "expense"}
              onChange={(e) => setQuickA(e.target.value)}
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              type="text"
              required
              value={quickB}
              onChange={(e) => setQuickB(e.target.value)}
              placeholder="Category *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <input
              type="number"
              min={0}
              required
              value={quickC}
              onChange={(e) => setQuickC(e.target.value)}
              placeholder="Amount (INR) *"
              className="rounded-xl border border-border bg-canvas px-3 py-2 text-xs"
            />
            <Button type="submit" size="sm">Submit Entry</Button>
          </form>
        </Card>
      )}

      {activeTab === "cms" && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-serif text-2xl text-ink">
              AI Event Report Drafter
            </h3>
            <div className="mt-3 flex flex-col gap-3">
              <textarea
                rows={3}
                value={aiNotes}
                onChange={(e) => setAiNotes(e.target.value)}
                placeholder="Paste event date, venue, volunteer count, and key activities..."
                className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs"
              />
              <div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    if (!aiNotes.trim()) return;
                    const r = await fetch("/api/ai", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        mode: "report_draft",
                        language: "English",
                        query: aiNotes,
                      }),
                    });
                    const d = await r.json();
                    if (d.answer) setAiDraft(d.answer);
                  }}
                >
                  Generate Structured Report Draft
                </Button>
              </div>
              {aiDraft && (
                <pre className="whitespace-pre-wrap rounded-xl border border-border bg-surface p-4 font-sans text-xs text-ink">
                  {aiDraft}
                </pre>
              )}
            </div>
          </Card>
        <Card className="p-6">
          <h3 className="font-serif text-2xl text-ink">
            Publish CMS Content Block
          </h3>
          <form onSubmit={handleSaveCms} className="mt-4 grid gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              value={cmsKey}
              onChange={(e) => setCmsKey(e.target.value)}
              placeholder="Block Key (e.g., home_announcement)"
              className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={cmsTitle}
              onChange={(e) => setCmsTitle(e.target.value)}
              placeholder="Headline / Title"
              className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm"
            />
            <Button type="submit">Save &amp; Publish</Button>
            <textarea
              rows={2}
              required
              value={cmsBody}
              onChange={(e) => setCmsBody(e.target.value)}
              placeholder="Published content text..."
              className="sm:col-span-3 rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm"
            />
          </form>
        </Card>
        </div>
      )}

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-surface font-mono uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Record</th>
                <th className="px-4 py-3">Status / Details</th>
                <th className="px-4 py-3">Workflow Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loadingRows ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-ink-muted">
                    Loading records...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-ink-muted">
                    No records found in {TABLE_FOR_TAB[activeTab]}.
                  </td>
                </tr>
              ) : (
                rows.map((r) => {
                  const id = String(r.id ?? r.key ?? "");
                  const label = String(
                    r.title ??
                      r.participant_name ??
                      r.applicant_name ??
                      r.location_name ??
                      r.organization ??
                      r.full_name ??
                      r.name ??
                      r.action ??
                      id
                  );
                  const status = String(
                    r.status ?? r.approval_status ?? r.payment_status ?? r.stage ?? ""
                  );
                  return (
                    <tr key={id}>
                      <td className="px-4 py-3 font-medium text-ink">{label}</td>
                      <td className="px-4 py-3 font-mono text-ink-muted">
                        {status || String(r.academic_year ?? r.created_at ?? "")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {activeTab === "projects" &&
                            (role === "faculty" || role === "admin") && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  updateRowStatus("projects", id, {
                                    is_approved: true,
                                  })
                                }
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Approve &amp; Publish
                              </Button>
                            )}
                          {activeTab === "voh" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  updateRowStatus("voh_registrations", id, {
                                    checked_in: true,
                                    payment_status: "verified",
                                    certificate_code: `VOH26-${id.slice(0, 6).toUpperCase()}`,
                                  })
                                }
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Verify &amp; Check-In
                              </Button>
                            </>
                          )}
                          {activeTab === "surveys" &&
                            (role === "faculty" || role === "admin") && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  updateRowStatus("community_surveys", id, {
                                    status: "approved",
                                  })
                                }
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Faculty Approve
                              </Button>
                            )}
                          {activeTab === "ledger" &&
                            (role === "faculty" || role === "admin") && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  updateRowStatus("financial_ledger", id, {
                                    approval_status: "faculty_approved",
                                  })
                                }
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Approve Expense
                              </Button>
                            )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
