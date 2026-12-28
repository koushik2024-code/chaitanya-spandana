import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  SurveySchema,
  checkRateLimit,
  getClientIp,
  writeAuditLog,
} from "@/lib/security";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`surveys:${ip}`, 15, 60_000).allowed) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const raw = await req.json();
    const parsed = SurveySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid survey payload." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase is not configured. Configure .env.local to store surveys." },
        { status: 503 }
      );
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please sign in via /dashboard to submit a field survey." },
        { status: 401 }
      );
    }

    const d = parsed.data;
    const { data, error } = await supabase
      .from("community_surveys")
      .insert({
        submitted_by: user.id,
        surveyor_name: d.surveyorName,
        location_name: d.locationName,
        latitude: d.latitude ?? null,
        longitude: d.longitude ?? null,
        need_category: d.needCategory,
        priority_score: d.priorityScore,
        beneficiary_count: d.beneficiaryCount ?? null,
        findings: d.findings,
        evidence_urls: d.evidenceUrls,
        status: "submitted",
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    await writeAuditLog("survey_submitted", "community_surveys", data?.id ?? null, {
      location: d.locationName,
      category: d.needCategory,
    });

    return NextResponse.json(
      { ok: true, id: data?.id, message: "Field survey submitted for faculty review." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
