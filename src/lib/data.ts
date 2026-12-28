import rawData from "@/data/site-data.json";

export interface EventItem {
  slug: string;
  academicYear: string;
  slNo: number;
  title: string;
  type: string;
  date: string;
  participants: number | string | null;
  domain: string;
  impact: string;
  summary: string;
  location: string;
  beneficiaries: string | null;
  reportUrl: string;
  hasExtractedReport: boolean;
  photos: string[];
  detailedParagraphs?: string[];
  sdgs?: string[];
  verificationFlags?: string[];
  sourceSlide: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  academicYear: string;
  domain: string;
  date: string;
  slug: string;
}

export interface LeaderMember {
  designation: string;
  name: string;
  department: string;
  year: string;
  email: string;
}

export const siteData = rawData;

export const events: EventItem[] = rawData.events as EventItem[];
export const galleryItems: GalleryItem[] = rawData.gallery as GalleryItem[];

export const DOMAIN_META: Record<
  string,
  { slug: string; sdg: string; summary: string; color: string }
> = {
  Education: {
    slug: "education",
    sdg: "SDG 4 · Quality Education",
    summary:
      "Career guidance, school environment enrichment, communication workshops, and back-to-school essential drives for government and community schools.",
    color: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20",
  },
  Environment: {
    slug: "environment",
    sdg: "SDG 13 & 15 · Climate & Life on Land",
    summary:
      "Eco-friendly Ganeshotsav clay idol campaigns, plastic-free drives, wildlife safety against Chinese manja, water conservation, and stray animal welfare.",
    color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20",
  },
  "Gender Equality": {
    slug: "gender-equality",
    sdg: "SDG 5 · Gender Equality",
    summary:
      "Personal safety, self-respect, confidence-building, and equality awareness sessions conducted with school students across Hyderabad.",
    color: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20",
  },
  "Health, Hygiene & Well-Being": {
    slug: "health-hygiene-well-being",
    sdg: "SDG 3 · Good Health & Well-Being",
    summary:
      "Menstrual health stigma-free workshops, breast cancer awareness, drug-free lifestyle campaigns, digital safety, and seasonal health drives.",
    color: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20",
  },
  "Social Responsibilities": {
    slug: "social-responsibilities",
    sdg: "SDG 10 · Reduced Inequalities",
    summary:
      "Clothing and blanket donation drives, elderly home companionship, cultural fundraising like Voice of Hyderabad, and community care.",
    color: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20",
  },
  "Sustainable Rural Development": {
    slug: "sustainable-rural-development",
    sdg: "SDG 11 · Sustainable Communities",
    summary:
      "Rural outreach, cool-roof painting and claypot donations for summer relief, free public drinking water (Chalivendram), and resource distribution.",
    color: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20",
  },
};

export function getEventBySlug(slug: string): EventItem | undefined {
  return events.find((e) => e.slug === slug);
}

export function getFeaturedEvents(): EventItem[] {
  const preferredSlugs = [
    "ganeshotsav-202627",
    "voice-of-hyderabad-2026-202526",
    "bathukamma-chirunavvulu-202627",
    "swacch-pathashala-202526",
    "rituchakra-202627",
    "cool-roof-painting-and-claypot-donation-202425",
  ];
  const picked = preferredSlugs
    .map((s) => events.find((e) => e.slug === s))
    .filter((e): e is EventItem => Boolean(e));
  if (picked.length >= 6) return picked;
  return events.filter((e) => e.photos.length > 0).slice(0, 6);
}

export function getPublicLeadership(
  ay: "AY_2026_27" | "AY_2025_26" | "AY_2024_25"
): { executiveBody: LeaderMember[]; departmentLeads: LeaderMember[] } {
  const group = rawData.leadership[ay];
  const strip = (m: {
    designation: string;
    name: string;
    department: string;
    year: string;
    email: string;
  }): LeaderMember => ({
    designation: m.designation,
    name: m.name,
    department: m.department,
    year: m.year,
    email: m.email,
  });
  return {
    executiveBody: group.executiveBody.map(strip),
    departmentLeads: group.departmentLeads.map(strip),
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
