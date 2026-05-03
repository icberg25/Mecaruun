"use client";

import { useEffect, useState } from "react";
import { Save, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { createClient } from "@/lib/supabase/client";
import type { Organization } from "@/types/database";

export default function SettingsPage() {
  const [org, setOrg] = useState<Organization | null>(null);
  const [form, setForm] = useState({ name: "", industry: "", main_rfq_email: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: membership } = await supabase
        .from("organization_members")
        .select("organization_id")
        .eq("user_id", user.id)
        .single();
      if (!membership) { setLoading(false); return; }
      const { data: organization } = await supabase
        .from("organizations")
        .select("*")
        .eq("id", membership.organization_id)
        .single();
      if (organization) {
        setOrg(organization);
        setForm({
          name: organization.name,
          industry: organization.industry ?? "",
          main_rfq_email: organization.main_rfq_email ?? "",
        });
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async () => {
    if (!org) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("organizations").update({
      name: form.name,
      industry: form.industry || null,
      main_rfq_email: form.main_rfq_email || null,
    }).eq("id", org.id);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) return <div className="p-6 text-gray-400">Chargement...</div>;

  return (
    <div className="p-6 max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Paramètres</h1>
        <p className="text-sm text-gray-500 mt-1">Gérez la configuration de votre organisation.</p>
      </div>

      {/* Company profile */}
      <Card>
        <CardHeader>
          <CardTitle>Profil de l&apos;entreprise</CardTitle>
          <CardDescription>Informations générales de votre organisation.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Nom de l&apos;entreprise</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Secteur d&apos;activité</Label>
            <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} placeholder="Ex : Mécanique de précision" />
          </div>
          <div className="space-y-2">
            <Label>Email devis principal</Label>
            <Input type="email" value={form.main_rfq_email} onChange={(e) => setForm({ ...form, main_rfq_email: e.target.value })} placeholder="devis@votre-entreprise.fr" />
          </div>
          <Button onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Enregistrement..." : saved ? "Enregistré !" : "Enregistrer"}
          </Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Team members */}
      <Card>
        <CardHeader>
          <CardTitle>Équipe</CardTitle>
          <CardDescription>Gestion des membres (disponible dans une version future).</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">
            La gestion des membres de l&apos;équipe et des rôles sera disponible dans une prochaine version.
            Actuellement, chaque compte dispose d&apos;un espace organisation dédié.
          </p>
        </CardContent>
      </Card>

      <Separator />

      {/* AI settings */}
      <Card>
        <CardHeader>
          <CardTitle>Paramètres IA</CardTitle>
          <CardDescription>Configuration de l&apos;assistant IA.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-amber-800">Avertissements importants</p>
                <ul className="text-sm text-amber-700 space-y-1 list-disc list-inside">
                  <li>L&apos;IA peut se tromper. Vérifiez toujours les informations techniques.</li>
                  <li>Ne transmettez pas de données confidentielles sans accord interne.</li>
                  <li>L&apos;outil ne remplace pas l&apos;expertise technique de l&apos;atelier.</li>
                  <li>Aucun email n&apos;est envoyé automatiquement en V1.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-600 space-y-2">
            <p><strong>Modèle utilisé :</strong> {process.env.NEXT_PUBLIC_OPENAI_MODEL_DISPLAY ?? "GPT-4o mini (par défaut)"}</p>
            <p><strong>Mode :</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL ? "Production" : "Démo (mock IA)"}</p>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Data & security */}
      <Card>
        <CardHeader>
          <CardTitle>Données et sécurité</CardTitle>
          <CardDescription>Politique de confidentialité et sécurité des données.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-gray-600">
          <p>
            Toutes vos données sont stockées dans un espace privé isolé par organisation.
            L&apos;accès est contrôlé par Row Level Security (RLS) au niveau de la base de données.
          </p>
          <p>
            Les documents téléversés sont stockés dans un bucket privé accessible uniquement aux membres de votre organisation.
          </p>
          <div className="flex gap-3 pt-2">
            <a href="/legal/privacy" className="text-[#1e3a5f] hover:underline text-sm">Politique de confidentialité</a>
            <span className="text-gray-300">·</span>
            <a href="/legal/terms" className="text-[#1e3a5f] hover:underline text-sm">CGU</a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
