import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateReplyDraft } from "@/lib/ai/extract";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const draft = await generateReplyDraft(body);
    return NextResponse.json(draft);
  } catch (err) {
    console.error("Draft error:", err);
    return NextResponse.json({ error: "Échec de la génération du brouillon" }, { status: 500 });
  }
}
