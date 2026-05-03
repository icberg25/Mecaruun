import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, industry, employees_range, main_rfq_email, monthly_rfq_volume } = body;

    if (!name) {
      return NextResponse.json({ error: "Nom de l'organisation requis" }, { status: 400 });
    }

    // Create organization
    const { data: org, error: orgError } = await supabase
      .from("organizations")
      .insert({ name, industry, employees_range, main_rfq_email, monthly_rfq_volume })
      .select()
      .single();

    if (orgError || !org) {
      return NextResponse.json({ error: "Impossible de créer l'organisation" }, { status: 500 });
    }

    // Add user as owner_admin
    const { error: memberError } = await supabase.from("organization_members").insert({
      organization_id: org.id,
      user_id: user.id,
      role: "owner_admin",
    });

    if (memberError) {
      return NextResponse.json({ error: "Impossible d'associer l'utilisateur" }, { status: 500 });
    }

    return NextResponse.json({ success: true, organization_id: org.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}
