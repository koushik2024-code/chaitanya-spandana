import { NextResponse } from "next/server";
import { z } from "zod";
import { siteData, events } from "@/lib/data";
import { checkRateLimit, getClientIp } from "@/lib/security";

const AiRequestSchema = z.object({
  mode: z.enum(["assistant", "survey_analysis", "report_draft"]).default("assistant"),
  language: z.enum(["English", "Telugu", "Hindi"]).default("English"),
  query: z.string().trim().min(2).max(2000),
});

function groundedSearch(query: string): string {
  const q = query.toLowerCase();
  const matches = events
    .filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.domain.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.impact.toLowerCase().includes(q)
    )
    .slice(0, 4);

  const lines: string[] = [];
  if (q.includes("faculty") || q.includes("coordinator") || q.includes("contact")) {
    lines.push(
      `Faculty Coordinators (Slide 1): ${siteData.facultyCoordinators
        .map((f) => `${f.name} (${f.department}, ${f.email})`)
        .join("; ")}. Club email: ${siteData.organisation.email}.`
    );
  }
  if (q.includes("president") || q.includes("team") || q.includes("lead")) {
    const pres = siteData.leadership.AY_2026_27.executiveBody[0];
    lines.push(
      `AY 2026–27 President (Slide 3): ${pres.name} (${pres.department}, Year ${pres.year}).`
    );
  }
  if (q.includes("voice") || q.includes("voh") || q.includes("singer")) {
    lines.push(
      `Voice of Hyderabad: VOH'26 provided a stage for 370 aspiring singers (Slide 11); VOH'25 was a National-level edition (Slide 12); next edition planned in Q3 (Feb–Apr 2027, Slide 13).`
    );
  }
  if (matches.length > 0) {
    lines.push(
      "Matching Verified Events:\n" +
        matches
          .map(
            (m) =>
              `- ${m.title} (AY ${m.academicYear}, ${m.date}, ${m.location}, Slide ${m.sourceSlide}): ${m.impact}`
          )
          .join("\n")
    );
  }
  if (lines.length === 0) {
    lines.push(
      `Chaitanya Spandana (est. ${siteData.organisation.establishedDate}, CBIT Hyderabad) has conducted ${siteData.consolidatedEventStats.total.total} charitable events across 6 departments: ${siteData.departments.join(", ")}.`
    );
  }
  return lines.join("\n\n");
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`ai:${ip}`, 15, 60_000).allowed) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const raw = await req.json();
    const parsed = AiRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid AI request." },
        { status: 400 }
      );
    }

    const { mode, language, query } = parsed.data;
    const context = groundedSearch(query);
    const geminiKey = process.env.GEMINI_API_KEY;

    if (!geminiKey) {
      return NextResponse.json({
        ok: true,
        provider: "local-grounded-index",
        answer: `${context}\n\n(Note: Set GEMINI_API_KEY in .env.local to enable generative ${language} synthesis and automated ${mode.replace("_", " ")} drafting.)`,
      });
    }

    const systemInstruction = `You are the official Chaitanya Spandana (CBIT Hyderabad) assistant. Answer ONLY using the verified club records provided below. Never invent statistics, dates, or names. Respond in ${language}.`;
    const userPrompt = `Mode: ${mode}\nVerified Records:\n${context}\n\nUser Query:\n${query}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: `${systemInstruction}\n\n${userPrompt}` }] }],
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({
        ok: true,
        provider: "local-grounded-index",
        answer: context,
      });
    }

    const json = await res.json();
    const text =
      json?.candidates?.[0]?.content?.parts?.[0]?.text ?? context;

    return NextResponse.json({
      ok: true,
      provider: "gemini-2.5-flash",
      answer: text,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
