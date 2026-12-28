"use client";

import { useState, FormEvent } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

export function ClubAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<"English" | "Telugu" | "Hindi">("English");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    {
      role: "bot",
      text: "Namaste! Ask me about Chaitanya Spandana's 43 events, Voice of Hyderabad, faculty coordinators, or 6 departments.",
    },
  ]);

  async function handleAsk(e: FormEvent) {
    e.preventDefault();
    if (!query.trim() || loading) return;
    const q = query.trim();
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setQuery("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, query: q }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: data.answer ?? data.error ?? "Unable to respond." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Chaitanya Spandana Club Assistant"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-3 text-xs font-semibold text-canvas shadow-lg transition-transform hover:scale-105 hover:bg-terracotta-dark"
        >
          <MessageSquare className="h-4 w-4" />
          Club Assistant
        </button>
      ) : (
        <div className="flex w-80 flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-2xl sm:w-96">
          <div className="flex items-center justify-between border-b border-border bg-terracotta px-4 py-3 text-canvas">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-semibold">Club Assistant</span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as "English" | "Telugu" | "Hindi")
                }
                aria-label="Assistant language"
                className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] text-white focus:outline-none"
              >
                <option value="English" className="text-black">EN</option>
                <option value="Telugu" className="text-black">TE</option>
                <option value="Hindi" className="text-black">HI</option>
              </select>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-line rounded-xl p-3 ${
                  m.role === "user"
                    ? "ml-8 bg-terracotta text-canvas"
                    : "mr-4 border border-border bg-surface text-ink"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <p className="font-mono text-[11px] text-ink-muted">
                Checking verified club records...
              </p>
            )}
          </div>

          <form
            onSubmit={handleAsk}
            className="flex items-center gap-2 border-t border-border bg-canvas p-3"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about events, VOH, faculty..."
              className="flex-1 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-ink focus:border-terracotta focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send question"
              className="rounded-full bg-terracotta p-2 text-canvas hover:bg-terracotta-dark disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
