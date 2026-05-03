import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, phone, industry, message } = body;

    if (!email) {
      return NextResponse.json({ error: "Email requis" }, { status: 400 });
    }

    const supabase = await createClient();
    const { error } = await supabase.from("demo_requests").insert({
      name,
      company,
      email,
      phone,
      industry,
      message,
    });

    if (error) {
      console.error("Demo request error:", error);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}
