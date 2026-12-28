import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  RecruitmentSchema,
  checkRateLimit,
  getClientIp,
} from "@/lib/security";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`recruit:${ip}`, 10, 60_000).allowed) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const raw = await req.json();
    const parsed = RecruitmentSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid application." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase is not configured. Configure .env.local to accept recruitment applications." },
        { status: 503 }
      );
    }

    const d = parsed.data;
    const { error } = await supabase.from("recruitment_applications").insert({
      applicant_name: d.applicantName,
      roll_no: d.rollNo,
      department: d.department,
      study_year: d.studyYear,
      email: d.email,
      preferred_domain: d.preferredDomain,
      statement: d.statement,
      status: "applied",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { ok: true, message: "Application submitted to Chaitanya Spandana HR team." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
