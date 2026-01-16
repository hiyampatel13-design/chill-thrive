// 👇 THIS LINE KEEPS THE DATA FRESH
export const dynamic = 'force-dynamic'; 

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET() {
  try {
    const { data: rows, error } = await supabase
      .from("awareness_content")
      .select("*")
      .order("id", { ascending: true });

    if (error) throw error;

    const heroRow = rows.find((r) => r.slug === "hero");
    const sectionRows = rows.filter((r) => r.slug !== "hero");

    const formattedData = {
      hero: {
        title: heroRow?.title || "Awareness",
        intro: heroRow?.description || "",
      },
      sections: sectionRows.map((r) => ({
        id: r.id,
        slug: r.slug,
        title: r.title,
        desc: r.description,
        video: r.video_url,
      })),
    };

    return NextResponse.json(formattedData, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}

// 👇 THIS IS THE UPDATED SAVE FUNCTION 👇
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. CREATE A "KEEP LIST"
    // We make a list of all the Slugs that are currently on the screen.
    const slugsToKeep = body.sections.map((section: any) => section.slug);
    slugsToKeep.push("hero"); // IMPORTANT: Always keep the Hero section!

    // 2. DELETE THE GHOSTS 👻
    // Tell Supabase: "Delete any row where the slug is NOT in our Keep List"
    const deleteOp = await supabase
      .from("awareness_content")
      .delete()
      .not("slug", "in", `(${slugsToKeep.map((s: string) => `"${s}"`).join(',')})`); 

    if (deleteOp.error) {
       console.error("Delete error:", deleteOp.error);
       // We continue anyway to ensure saves happen, but check console if issues persist
    }

    // 3. SAVE THE HERO
    await supabase.from("awareness_content").upsert({ 
        slug: "hero",
        title: body.hero.title, 
        description: body.hero.intro 
    }, { onConflict: "slug" });

    // 4. SAVE THE SECTIONS
    for (const section of body.sections) {
      await supabase.from("awareness_content").upsert({
          slug: section.slug,
          title: section.title,
          description: section.desc,
          video_url: section.video,
        }, { onConflict: "slug" });
    }

    return NextResponse.json({ message: "Saved and Cleaned!" });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}