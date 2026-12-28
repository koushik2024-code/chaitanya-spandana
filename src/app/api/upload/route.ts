import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  ALLOWED_IMAGE_MIMES,
  MAX_UPLOAD_BYTES,
  checkRateLimit,
  getClientIp,
} from "@/lib/security";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`upload:${ip}`, 12, 60_000).allowed) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase Storage is not configured yet." },
        { status: 503 }
      );
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required to upload files." },
        { status: 401 }
      );
    }

    const form = await req.formData();
    const file = form.get("file");
    const bucket = String(form.get("bucket") ?? "survey-evidence");
    if (!["survey-evidence", "event-media", "financial-receipts"].includes(bucket)) {
      return NextResponse.json({ error: "Invalid storage bucket." }, { status: 400 });
    }
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing file." }, { status: 400 });
    }
    if (!ALLOWED_IMAGE_MIMES.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, and WebP images are allowed." },
        { status: 400 }
      );
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "File exceeds 5 MB limit." },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "png";
    const path = `${user.id}/${Date.now()}.${ext}`;
    const bytes = new Uint8Array(await file.arrayBuffer());

    const { error } = await supabase.storage
      .from(bucket)
      .upload(path, bytes, { contentType: file.type, upsert: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return NextResponse.json({ ok: true, url: data.publicUrl }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 400 });
  }
}
