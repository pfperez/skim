import { createClient } from "@supabase/supabase-js";
import { summarize } from "@/lib/summarize";
import { NextRequest } from "next/server";

// Vercel Cron / external scheduler calls this with a Bearer token to prevent abuse.
// Set CRON_SECRET in your environment variables.
export async function GET(request: NextRequest) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!
  );

  // TODO: replace with real RSS feed articles once sources are confirmed
  const articles: Array<{
    title: string;
    description: string;
    source: string;
    section: "world" | "business" | "politics" | "culture";
    url: string;
  }> = [];

  let saved = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const article of articles) {
    try {
      const result = await summarize(article);

      if (result.skip) {
        skipped++;
        continue;
      }

      const { error } = await supabase.from("stories").upsert(
        {
          url: article.url,
          section: article.section,
          headline: result.headline,
          lead: result.lead,
          body: result.body,
          why_it_matters: result.why_it_matters,
          sources: [article.source],
          published_at: new Date().toISOString(),
        },
        { onConflict: "url" }
      );

      if (error) throw new Error(error.message);
      saved++;
    } catch (err) {
      errors.push(
        `${article.url}: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  return Response.json({ ok: true, saved, skipped, errors });
}
