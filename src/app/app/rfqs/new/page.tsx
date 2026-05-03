"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createClient } from "@/lib/supabase/client";
import { RFQ_STATUSES, RFQ_PRIORITIES } from "@/types/database";
import type { RFQExtraction } from "@/lib/ai/extract";
import Link from "next/link";

const emptyForm = {
  title: "",
  client_name: "",
  contact_name: "",
  contact_email: "",
  project_reference: "",
  request_received_date: "",
  expected_deadline: "",
  part_description: "",
  material: "",
  quantity: "",
  technical_requirements: "",
  delivery_expectations: "",
  status: "Nouveau",
  priority: "Normale",
  estimated_value: "",
  missing_information: [] as string[],
  risk_flags: [] as string[],
  recommended_next_action: "",
  original_text: "",
};

export default function NewRFQPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"paste" | "manual">("paste");
  const [rawText, setRawText] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [extracted, setExtracted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleExtract = async () => {
    if (!rawText.trim()) return;
    setExtracting(true);
    setExtractError("");
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: rawText }),
      });
      if (!res.ok) throw new Error("Extraction échouée");
      const data: RFQExtraction = await res.json();
      setForm({
        ...emptyForm,
        title: data.part_description ? `Devis – ${data.part_description.slice(0, 60)}` : "Nouvelle demande",
        client_name: data.client_name === "non précisé" ? "" : data.client_name,
        contact_name: data.contact_name === "non précisé" ? "" : data.contact_name,
        contact_email: data.contact_email === "non précisé" ? "" : data.contact_email,
        project_reference: data.project_reference === "non précisé" ? "" : data.project_reference,
        expected_deadline: data.deadline === "non précisé" ? "" : data.deadline,
        part_description: data.part_description === "non précisé" ? "" : data.part_description,
        material: data.material === "non précisé" ? "" : data.material,
        quantity: data.quantity === "non précisé" ? "" : data.quantity,
        technical_requirements: data.technical_requirements === "non précisé" ? "" : data.technical_requirements,
        missing_information: data.missing_information,
        risk_flags: data.risk_flags,
        recommended_next_action: data.recommended_next_action,
        original_text: rawText,
        status: data.missing_information.length > 0 ? "Informations manquantes" : "À qualifier",
        priority: "Normale",
        estimated_value: "",
        request_received_date: "",
        delivery_expectations: "",
      });
      setExtracted(true);
      setTab("manual");
    } catch {
      setExtractError("L'extraction a échoué. Vous pouvez remplir le formulaire manuellement.");
    }
    setExtracting(false);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      setSaveError("Le titre est requis.");
      return;
    }
    setSaving(true);
    setSaveError("");
    const supabase = createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/auth/login"); return; }

    const { data: membership } = await supabase
      .from("organization_members")
      .select("organization_id")
      .eq("user_id", user.id)
      .single();

    if (!membership) {
      setSaveError("Aucune organisation associée. Configurez votre organisation d'abord.");
      setSaving(false);
      return;
    }

    const { data: rfq, error } = await supabase.from("rfqs").insert({
      organization_id: membership.organization_id,
      title: form.title,
      client_name: form.client_name || null,
      contact_name: form.contact_name || null,
      contact_email: form.contact_email || null,
      project_reference: form.project_reference || null,
      request_received_date: form.request_received_date || null,
      expected_deadline: form.expected_deadline || null,
      part_description: form.part_description || null,
      material: form.material || null,
      quantity: form.quantity || null,
      technical_requirements: form.technical_requirements || null,
      delivery_expectations: form.delivery_expectations || null,
      status: form.status,
      priority: form.priority,
      estimated_value: form.estimated_value ? parseFloat(form.estimated_value) : null,
      missing_information: form.missing_information,
      risk_flags: form.risk_flags,
      recommended_next_action: form.recommended_next_action || null,
      original_text: form.original_text || null,
      created_by: user.id,
    }).select().single();

    if (error || !rfq) {
      setSaveError("Impossible d'enregistrer la demande.");
      setSaving(false);
      return;
    }

    router.push(`/app/rfqs/${rfq.id}`);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/app/rfqs"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Nouvelle demande de devis</h1>
          <p className="text-sm text-gray-500 mt-0.5">Collez un texte pour l&apos;extraction IA ou remplissez directement.</p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex items-start gap-3">
        <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-amber-700">
          L&apos;IA peut se tromper. Vérifiez toujours les informations techniques avant d&apos;enregistrer.
          Ne saisissez pas de données industrielles confidentielles sans accord interne.
        </p>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as "paste" | "manual")}>
        <TabsList>
          <TabsTrigger value="paste">Coller un email / texte</TabsTrigger>
          <TabsTrigger value="manual">Formulaire manuel</TabsTrigger>
        </TabsList>

        <TabsContent value="paste" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Texte de la demande</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Collez ici l'email, le texte ou le contenu de la demande de devis reçue..."
                className="min-h-[220px] font-mono text-sm"
              />
              {extractError && <p className="text-sm text-red-600">{extractError}</p>}
              <div className="flex items-center gap-3">
                <Button onClick={handleExtract} disabled={extracting || !rawText.trim()}>
                  <Sparkles className="h-4 w-4" />
                  {extracting ? "Extraction en cours..." : "Extraire avec l'IA"}
                </Button>
                {!process.env.NEXT_PUBLIC_SUPABASE_URL && (
                  <span className="text-xs text-gray-400">Mode démo (mock IA)</span>
                )}
              </div>
              {extracted && (
                <div className="bg-green-50 border border-green-200 rounded px-3 py-2 text-sm text-green-700">
                  ✓ Extraction réussie. Vérifiez et complétez les champs dans l&apos;onglet &quot;Formulaire manuel&quot;.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manual" className="space-y-4 mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Informations générales</CardTitle></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="title">Titre de la demande *</Label>
                <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex : Devis usinage bride aluminium" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="client_name">Nom du client</Label>
                <Input id="client_name" value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} placeholder="Société cliente" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_name">Contact</Label>
                <Input id="contact_name" value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} placeholder="Nom du contact" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_email">Email contact</Label>
                <Input id="contact_email" type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} placeholder="contact@client.fr" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project_reference">Référence projet</Label>
                <Input id="project_reference" value={form.project_reference} onChange={(e) => setForm({ ...form, project_reference: e.target.value })} placeholder="Ex : REF-2024-001" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="request_received_date">Date de réception</Label>
                <Input id="request_received_date" type="date" value={form.request_received_date} onChange={(e) => setForm({ ...form, request_received_date: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expected_deadline">Délai souhaité</Label>
                <Input id="expected_deadline" type="date" value={form.expected_deadline} onChange={(e) => setForm({ ...form, expected_deadline: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Statut</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {RFQ_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priorité</Label>
                <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {RFQ_PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="estimated_value">Valeur estimée (€ HT)</Label>
                <Input id="estimated_value" type="number" min="0" step="100" value={form.estimated_value} onChange={(e) => setForm({ ...form, estimated_value: e.target.value })} placeholder="Ex : 5000" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Informations techniques</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="part_description">Description de la pièce</Label>
                <Textarea id="part_description" value={form.part_description} onChange={(e) => setForm({ ...form, part_description: e.target.value })} placeholder="Décrivez la pièce ou l'ensemble demandé..." className="h-24" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="material">Matière</Label>
                  <Input id="material" value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} placeholder="Ex : Aluminium 7075-T6" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantité</Label>
                  <Input id="quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="Ex : 50 pièces" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="technical_requirements">Exigences techniques</Label>
                <Textarea id="technical_requirements" value={form.technical_requirements} onChange={(e) => setForm({ ...form, technical_requirements: e.target.value })} placeholder="Tolérances, état de surface, traitements, normes..." className="h-24" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="delivery_expectations">Conditions de livraison</Label>
                <Input id="delivery_expectations" value={form.delivery_expectations} onChange={(e) => setForm({ ...form, delivery_expectations: e.target.value })} placeholder="Ex : Livraison franco, emballage spécifique..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Analyse et suivi</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Informations manquantes (une par ligne)</Label>
                <Textarea
                  value={form.missing_information.join("\n")}
                  onChange={(e) => setForm({ ...form, missing_information: e.target.value.split("\n").filter(Boolean) })}
                  placeholder="Plan technique non fourni&#10;Dimensions non précisées&#10;..."
                  className="h-24"
                />
              </div>
              <div className="space-y-2">
                <Label>Signaux de risque (un par ligne)</Label>
                <Textarea
                  value={form.risk_flags.join("\n")}
                  onChange={(e) => setForm({ ...form, risk_flags: e.target.value.split("\n").filter(Boolean) })}
                  placeholder="Délai serré&#10;Traitement à sous-traiter&#10;..."
                  className="h-20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="next_action">Action recommandée</Label>
                <Input id="next_action" value={form.recommended_next_action} onChange={(e) => setForm({ ...form, recommended_next_action: e.target.value })} placeholder="Ex : Demander le fichier STEP au client" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-between pt-2">
        {saveError && <p className="text-sm text-red-600">{saveError}</p>}
        <div className="flex gap-3 ml-auto">
          <Button variant="outline" asChild>
            <Link href="/app/rfqs">Annuler</Link>
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Enregistrement..." : "Enregistrer la demande"}
          </Button>
        </div>
      </div>
    </div>
  );
}
