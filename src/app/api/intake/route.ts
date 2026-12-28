import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const role = String(body.role ?? "volunteer").trim();
    const organization = String(body.organization ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–120 characters)." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!["volunteer", "partner", "sponsor", "contact"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid inquiry category." },
        { status: 400 }
      );
    }
    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { error: "Message must be between 10 and 2000 characters." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();
    if (supabase) {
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
    }

    return NextResponse.json(
      {
        ok: true,
        storedInSupabase: Boolean(supabase),
        message:
          "Thank you for reaching out to Chaitanya Spandana. Your submission has been recorded.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
