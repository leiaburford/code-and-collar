import { sql } from "@/lib/db";
import { json } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const sponsors = await sql<{
    id: string;
    firm_name: string;
    tagline: string;
    cta_label: string;
    emblem: string;
    is_sample: boolean;
  }>("select id, firm_name, tagline, cta_label, emblem, is_sample from sponsors where active = true order by sort_order asc");
  return json({
    sponsors: sponsors.map((sponsor) => ({
      id: sponsor.id,
      firmName: sponsor.firm_name,
      tagline: sponsor.tagline,
      ctaLabel: sponsor.cta_label,
      emblem: sponsor.emblem,
      sample: sponsor.is_sample,
    })),
  });
}
