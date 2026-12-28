import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase/server";

// In-memory sliding-window rate limiter (per server instance)
const buckets = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  limit = 20,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= limit) {
    buckets.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }
  timestamps.push(now);
  buckets.set(key, timestamps);
  return { allowed: true, remaining: limit - timestamps.length };
}

export function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export const SurveySchema = z.object({
  surveyorName: z.string().min(2).max(120),
  locationName: z.string().min(2).max(200),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  needCategory: z.enum([
    "Education",
    "Environment",
    "Gender Equality",
    "Health, Hygiene & Well-Being",
    "Social Responsibilities",
    "Sustainable Rural Development",
  ]),
  priorityScore: z.number().int().min(1).max(5),
  beneficiaryCount: z.number().int().min(0).max(50000).optional().nullable(),
  findings: z.string().min(15).max(3000),
  evidenceUrls: z.array(z.string().url()).max(6).default([]),
});

export const VohRegistrationSchema = z.object({
  participantName: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().regex(/^[0-9+\-\s]{8,16}$/, "Invalid phone number"),
  collegeOrCity: z.string().min(2).max(160),
  category: z.enum(["Classical", "Light Music", "Western", "Fusion / Folk"]),
  auditionMediaUrl: z.string().url().optional().or(z.literal("")),
  paymentReference: z.string().max(100).optional().or(z.literal("")),
});

export const RecruitmentSchema = z.object({
  applicantName: z.string().min(2).max(120),
  rollNo: z.string().min(6).max(20),
  department: z.string().min(2).max(40),
  studyYear: z.enum(["I", "II", "III", "IV"]),
  email: z.string().email().max(160),
  preferredDomain: z.string().min(2).max(80),
  statement: z.string().min(15).max(1500),
});

export const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export async function writeAuditLog(
  action: string,
  entityType: string,
  entityId: string | null,
  details: Record<string, unknown> = {}
) {
  const supabase = await createServerSupabase();
  if (!supabase) return;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  await supabase.from("audit_logs").insert({
    actor_id: user.id,
    actor_email: user.email ?? null,
    action,
    entity_type: entityType,
    entity_id: entityId,
    details,
  });
}
