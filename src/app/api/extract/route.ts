import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { extractRFQ } from "@/lib/ai/extract";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  try {
    const { text } = await request.json();
    if (!text || text.trim().length < 10) {
      return NextResponse.json({ error: "Texte trop court pour l'extraction" }, { status: 400 });
    }

    const result = await extractRFQ(text);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Extract error:", err);
    return NextResponse.json({ error: "Échec de l'extraction IA" }, { status: 500 });
  }
}
