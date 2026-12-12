"use client";

import { useState, useEffect, FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  ShieldCheck,
  Database,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Lock,
  Search,
  Upload,
} from "lucide-react";

type ModuleKey =
  | "schools"
  | "orphanages"
  | "old_age_homes"
  | "projects"
  | "initiatives"
  | "events"
  | "volunteers"
  | "gallery_items"
  | "team_members";

const MODULES: { key: ModuleKey; label: string; sensitive?: boolean }[] = [
  { key: "projects", label: "Projects" },
  { key: "initiatives", label: "Initiatives" },
  { key: "events", label: "Events" },
  { key: "gallery_items", label: "Gallery" },
  { key: "team_members", label: "Team" },
  { key: "volunteers", label: "Volunteers", sensitive: true },
  { key: "schools", label: "Schools", sensitive: true },
  { key: "orphanages", label: "Orphanages", sensitive: true },
  { key: "old_age_homes", label: "Old-Age Homes", sensitive: true },
];

export function AdminDashboardClient() {
  const supabase = createClient();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeModule, setActiveModule] = useState<ModuleKey>("projects");
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [search, setSearch] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newMeta, setNewMeta] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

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
        setRole(prof?.role ?? "viewer");
      }
    });
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !userEmail) return;
    loadModule(activeModule);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeModule, userEmail]);

  async function loadModule(mod: ModuleKey) {
    if (!supabase) return;
    const { data, error } = await supabase
      .from(mod)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (!error && data) {
      setRows(data);
    } else {
      setRows([]);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setAuthError("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setAuthError(error.message);
      return;
    }
    setUserEmail(data.user.email ?? null);
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setRole(null);
    setRows([]);
  }

  async function handleQuickAdd(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !newTitle.trim()) return;
    setStatusMsg("");
    let payload: Record<string, unknown> = {};
    if (activeModule === "schools" || activeModule === "orphanages" || activeModule === "old_age_homes") {
      payload = { name: newTitle.trim(), location: newMeta.trim() || "Hyderabad" };
    } else if (activeModule === "projects") {
      const slug = newTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
      payload = {
        slug,
        title: newTitle.trim(),
        academic_year: "2026-27",
        event_date: new Date().toISOString().slice(0, 10),
        impact_summary: newMeta.trim() || "Pending summary",
        is_approved: false,
      };
    } else if (activeModule === "events") {
      payload = {
        title: newTitle.trim(),
        academic_year: "2026-27",
        event_date: newMeta.trim() || "TBD",
        is_approved: false,
      };
    } else if (activeModule === "initiatives") {
      const slug = newTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
      payload = {
        name: newTitle.trim(),
        slug,
        sdg_tag: "UN SDG",
        description: newMeta.trim() || "Initiative description",
      };
    } else if (activeModule === "team_members") {
      payload = {
        full_name: newTitle.trim(),
        designation: newMeta.trim() || "Volunteer",
        role_group: "executive",
        department: "CSE",
        academic_year: "2026-27",
      };
    } else if (activeModule === "gallery_items") {
      payload = {
        caption: newTitle.trim(),
        image_url: newMeta.trim() || "/images/events/ganeshotsav-202627-1.png",
        academic_year: "2026-27",
        is_approved: false,
      };
    }

    const { error } = await supabase.from(activeModule).insert(payload);
    if (error) {
      setStatusMsg(`Error: ${error.message}`);
    } else {
      setNewTitle("");
      setNewMeta("");
      setStatusMsg("Record added.");
      loadModule(activeModule);
    }
  }

  async function toggleApproval(id: string, current: boolean) {
    if (!supabase) return;
    await supabase
      .from(activeModule)
      .update({ is_approved: !current })
      .eq("id", id);
    loadModule(activeModule);
  }

  async function deleteRecord(id: string) {
    if (!supabase) return;
    await supabase.from(activeModule).delete().eq("id", id);
    loadModule(activeModule);
  }

  async function handlePhotoUpload(file: File) {
    if (!supabase) return;
    const ext = file.name.split(".").pop() ?? "png";
    const path = `uploads/${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("event-media")
      .upload(path, file, { upsert: false });
    if (error) {
      setStatusMsg(`Upload failed: ${error.message}`);
      return;
    }
    const { data } = supabase.storage.from("event-media").getPublicUrl(path);
    setNewMeta(data.publicUrl);
    setStatusMsg("Photo uploaded to Supabase Storage.");
  }

  if (!supabase) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8">
        <div className="flex items-start gap-3">
          <Database className="mt-1 h-6 w-6 text-terracotta" />
          <div>
            <h2 className="font-serif text-3xl text-ink">
              Supabase Configuration Required
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{" "}
              <code>.env.local</code> and run{" "}
              <code>supabase/migrations/001_initial_schema.sql</code> to enable
              authenticated admin management for all 9 modules (Schools,
              Orphanages, Old-Age Homes, Projects, Initiatives, Events,
              Volunteers, Gallery, Team).
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {MODULES.map((m) => (
                <div
                  key={m.key}
                  className="flex items-center justify-between rounded-xl border border-border bg-canvas p-3.5 text-xs"
                >
                  <span className="font-medium text-ink">{m.label}</span>
                  {m.sensitive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 font-mono text-[10px] text-rose-800">
                      <Lock className="h-3 w-3" /> RLS Protected
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-sage">
                      Approval Gate
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!userEmail) {
    return (
      <form
        onSubmit={handleLogin}
        className="mx-auto max-w-md space-y-5 rounded-2xl border border-border bg-surface-elevated p-8"
      >
        <div className="flex items-center gap-2 text-terracotta">
          <ShieldCheck className="h-5 w-5" />
          <span className="font-mono text-xs uppercase tracking-wider">
            Staff Authentication
          </span>
        </div>
        <h2 className="font-serif text-3xl text-ink">Admin Sign In</h2>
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm"
          />
        </div>
        {authError && <p className="text-xs text-rose-700">{authError}</p>}
        <button
          type="submit"
          className="w-full rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-terracotta-dark"
        >
          Sign In
        </button>
      </form>
    );
  }

  const filteredRows = rows.filter((r) =>
    JSON.stringify(r).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
        <div>
          <p className="font-mono text-xs text-ink-muted">
            Signed in as <strong className="text-ink">{userEmail}</strong> ·
            Role: <strong className="text-sage">{role}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-ink hover:border-ink"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {MODULES.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setActiveModule(m.key)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeModule === m.key
                ? "bg-terracotta text-canvas"
                : "border border-border bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            {m.sensitive && <Lock className="h-3 w-3" />}
            {m.label}
          </button>
        ))}
      </div>

      {activeModule !== "volunteers" && (
        <form
          onSubmit={handleQuickAdd}
          className="grid gap-3 rounded-2xl border border-border bg-surface-elevated p-5 sm:grid-cols-3"
        >
          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Name / Title"
            className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={newMeta}
            onChange={(e) => setNewMeta(e.target.value)}
            placeholder="Location / Summary / Image URL"
            className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-terracotta px-4 py-2 text-xs font-semibold text-canvas hover:bg-terracotta-dark"
            >
              <Plus className="h-4 w-4" /> Add Record
            </button>
            {activeModule === "gallery_items" && (
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-border px-3 py-2 text-xs font-medium text-ink hover:bg-surface">
                <Upload className="h-3.5 w-3.5" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handlePhotoUpload(f);
                  }}
                />
              </label>
            )}
          </div>
          {statusMsg && (
            <p className="sm:col-span-3 text-xs text-sage">{statusMsg}</p>
          )}
        </form>
      )}

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${activeModule} records...`}
          className="w-full rounded-xl border border-border bg-canvas py-2.5 pl-10 pr-4 text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-surface font-mono uppercase text-ink-muted">
            <tr>
              <th className="px-4 py-3">Record</th>
              <th className="px-4 py-3">Details</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-ink-muted">
                  No records in this table yet.
                </td>
              </tr>
            ) : (
              filteredRows.map((r) => {
                const id = String(r.id);
                const label = String(
                  r.title ?? r.name ?? r.full_name ?? r.caption ?? id
                );
                const approved =
                  typeof r.is_approved === "boolean" ? r.is_approved : null;
                return (
                  <tr key={id}>
                    <td className="px-4 py-3 font-medium text-ink">{label}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-ink-muted">
                      {String(
                        r.location ??
                          r.email ??
                          r.academic_year ??
                          r.designation ??
                          ""
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {approved !== null && (
                          <button
                            type="button"
                            onClick={() => toggleApproval(id, approved)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] ${
                              approved
                                ? "bg-sage-light text-sage"
                                : "bg-surface text-ink-muted"
                            }`}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {approved ? "Approved" : "Pending"}
                          </button>
                        )}
                        {role === "admin" && (
                          <button
                            type="button"
                            onClick={() => deleteRecord(id)}
                            aria-label="Delete record"
                            className="rounded-lg p-1.5 text-rose-700 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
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
    </div>
  );
}
