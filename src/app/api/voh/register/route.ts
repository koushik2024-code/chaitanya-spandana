import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  VohRegistrationSchema,
  checkRateLimit,
  getClientIp,
} from "@/lib/security";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`voh:${ip}`, 10, 60_000).allowed) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const raw = await req.json();
    const parsed = VohRegistrationSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid registration." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Supabase is not configured yet. Configure .env.local to enable live VOH registrations.",
        },
        { status: 503 }
      );
    }

    const d = parsed.data;
    const { data, error } = await supabase
      .from("voh_registrations")
      .insert({
        participant_name: d.participantName,
        email: d.email,
        phone: d.phone,
        college_or_city: d.collegeOrCity,
        category: d.category,
        audition_media_url: d.auditionMediaUrl || null,
        payment_reference: d.paymentReference || null,
        payment_status: "pending",
      })
      .select("id, qr_token")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        ok: true,
        id: data?.id,
        qrToken: data?.qr_token,
        message:
          "Registration recorded! Present your QR pass at the audition check-in desk.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
