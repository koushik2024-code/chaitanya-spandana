import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/security";

const IntakeSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  role: z.enum(["partner", "sponsor", "contact", "volunteer"]).default("contact"),
  organization: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(10).max(2000),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`intake:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  try {
    const raw = await req.json();
    const parsed = IntakeSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input." },
        { status: 400 }
      );
    }

    const { name, email, role, organization, message } = parsed.data;
    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Database is not configured yet. Please email chaitanya.spandana27@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("volunteers").insert({
      full_name: name,
      email,
      interest_type: role,
      organization: organization || null,
      notes: message,
      status: "pending",
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to save submission right now." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        storedInSupabase: true,
        message:
          "Thank you for reaching out to Chaitanya Spandana. Your inquiry has been recorded.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
