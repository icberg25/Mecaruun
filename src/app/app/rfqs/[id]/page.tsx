"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Copy, Sparkles, RefreshCw, AlertTriangle,
  CheckCircle, ClipboardList, MessageSquare, Edit3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createClient } from "@/lib/supabase/client";
import { formatDate, formatCurrency, statusColor, priorityColor } from "@/lib/utils";
import type { RFQ, QuoteDraft, Comment } from "@/types/database";
import { RFQ_STATUSES } from "@/types/database";

export default function RFQDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [rfq, setRfq] = useState<RFQ | null>(null);
  const [draft, setDraft] = useState<QuoteDraft | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatingDraft, setGeneratingDraft] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [addingComment, setAddingComment] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editingDraft, setEditingDraft] = useState(false);
  const [draftBody, setDraftBody] = useState("");

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const [{ data: rfqData }, { data: draftData }, { data: commentData }] = await Promise.all([
        supabase.from("rfqs").select("*").eq("id", id).single(),
        supabase.from("quote_drafts").select("*").eq("rfq_id", id).order("version", { ascending: false }).limit(1).maybeSingle(),
        supabase.from("comments").select("*").eq("rfq_id", id).order("created_at"),
      ]);
      setRfq(rfqData);
      setDraft(draftData);
      setComments(commentData ?? []);
      if (draftData) setDraftBody(draftData.body);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleStatusChange = async (status: string) => {
    if (!rfq) return;
    const supabase = createClient();
    await supabase.from("rfqs").update({ status }).eq("id", id);
    setRfq({ ...rfq, status });
  };

  const handleGenerateDraft = async () => {
    if (!rfq) return;
    setGeneratingDraft(true);
    try {
      const res = await fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: rfq.title,
          client_name: rfq.client_name,
          contact_name: rfq.contact_name,
          part_description: rfq.part_description,
          material: rfq.material,
          quantity: rfq.quantity,
          technical_requirements: rfq.technical_requirements,
          expected_deadline: rfq.expected_deadline,
          missing_information: (rfq.missing_information as string[]) ?? [],
        }),
      });
      const data = await res.json();
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const { data: newDraft } = await supabase.from("quote_drafts").insert({
        organization_id: rfq.organization_id,
        rfq_id: rfq.id,
        subject: data.subject,
        body: data.body,
        version: (draft?.version ?? 0) + 1,
        created_by: user?.id ?? null,
      }).select().single();
      if (newDraft) {
        setDraft(newDraft);
        setDraftBody(newDraft.body);
      }
    } catch {
      alert("Erreur lors de la génération du brouillon.");
    }
    setGeneratingDraft(false);
  };

  const handleCopyDraft = () => {
    if (!draft) return;
    navigator.clipboard.writeText(`Objet : ${draft.subject}\n\n${draft.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !rfq) return;
    setAddingComment(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data: comment } = await supabase.from("comments").insert({
      organization_id: rfq.organization_id,
      rfq_id: rfq.id,
      user_id: user.id,
      body: newComment,
    }).select().single();
    if (comment) setComments([...comments, comment]);
    setNewComment("");
    setAddingComment(false);
  };

  if (loading) return <div className="p-6 text-gray-400">Chargement...</div>;
  if (!rfq) return (
    <div className="p-6 text-center">
      <p className="text-gray-500 mb-4">Demande introuvable.</p>
      <Button asChild variant="outline"><Link href="/app/rfqs">← Retour</Link></Button>
    </div>
  );

  const missingInfo = (rfq.missing_information as string[]) ?? [];
  const riskFlags = (rfq.risk_flags as string[]) ?? [];

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/app/rfqs"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-gray-900">{rfq.title}</h1>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor(rfq.status)}`}>{rfq.status}</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColor(rfq.priority)}`}>{rfq.priority}</span>
            {rfq.confidence_score != null && (
              <span className="text-xs text-gray-500">Confiance IA : {rfq.confidence_score}%</span>
            )}
            <span className="text-xs text-gray-400">Créé le {formatDate(rfq.created_at)}</span>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <Select value={rfq.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-[180px] h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {RFQ_STATUSES.map((s) => <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button size="sm" variant="outline" asChild>
            <Link href={`/app/rfqs/${id}/edit`}><Edit3 className="h-3 w-3" /> Modifier</Link>
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Client info */}
          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wider">Informations client</CardTitle></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-3 text-sm">
              <InfoRow label="Client" value={rfq.client_name} />
              <InfoRow label="Contact" value={rfq.contact_name} />
              <InfoRow label="Email" value={rfq.contact_email} />
              <InfoRow label="Référence" value={rfq.project_reference} />
              <InfoRow label="Date réception" value={formatDate(rfq.request_received_date)} />
              <InfoRow label="Délai souhaité" value={formatDate(rfq.expected_deadline)} />
            </CardContent>
          </Card>

          {/* Technical info */}
          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wider">Informations techniques</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <InfoRow label="Description" value={rfq.part_description} full />
              <InfoRow label="Matière" value={rfq.material} />
              <InfoRow label="Quantité" value={rfq.quantity} />
              <InfoRow label="Exigences techniques" value={rfq.technical_requirements} full />
              <InfoRow label="Livraison" value={rfq.delivery_expectations} />
              <InfoRow label="Valeur estimée" value={formatCurrency(rfq.estimated_value)} />
            </CardContent>
          </Card>

          {/* Missing info */}
          {missingInfo.length > 0 && (
            <Card className="border-orange-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-orange-700 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" /> Informations manquantes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {missingInfo.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-orange-700">
                      <span className="text-orange-400 mt-0.5">•</span> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Risk flags */}
          {riskFlags.length > 0 && (
            <Card className="border-red-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-red-700 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" /> Signaux de risque
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {riskFlags.map((flag, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                      <span className="text-red-400 mt-0.5">⚑</span> {flag}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Next action */}
          {rfq.recommended_next_action && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-blue-600 uppercase tracking-wider mb-1">Action recommandée</p>
                    <p className="text-sm text-blue-900">{rfq.recommended_next_action}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Reply draft */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> Brouillon de réponse
                </CardTitle>
                <div className="flex gap-2">
                  {draft && (
                    <>
                      <Button size="sm" variant="ghost" onClick={() => setEditingDraft(!editingDraft)}>
                        <Edit3 className="h-3 w-3" /> {editingDraft ? "Annuler" : "Modifier"}
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleCopyDraft}>
                        {copied ? <CheckCircle className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3" />}
                        {copied ? "Copié !" : "Copier"}
                      </Button>
                    </>
                  )}
                  <Button size="sm" onClick={handleGenerateDraft} disabled={generatingDraft}>
                    <Sparkles className="h-3 w-3" />
                    {generatingDraft ? "..." : draft ? "Régénérer" : "Générer un brouillon"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {!draft && !generatingDraft && (
                <p className="text-sm text-gray-400 italic">Aucun brouillon. Cliquez sur &quot;Générer un brouillon&quot; pour en créer un.</p>
              )}
              {generatingDraft && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <RefreshCw className="h-4 w-4 animate-spin" /> Génération en cours...
                </div>
              )}
              {draft && !generatingDraft && (
                <div className="space-y-3">
                  <div className="text-xs text-gray-500 font-medium">Objet : {draft.subject}</div>
                  {editingDraft ? (
                    <Textarea value={draftBody} onChange={(e) => setDraftBody(e.target.value)} className="font-mono text-sm min-h-[300px]" />
                  ) : (
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans bg-gray-50 p-4 rounded-md border border-gray-100">{draft.body}</pre>
                  )}
                  <p className="text-xs text-amber-600">Aucun email n&apos;est envoyé automatiquement. Copiez ce brouillon et envoyez-le depuis votre messagerie.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <ClipboardList className="h-4 w-4" /> Commentaires
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {comments.length === 0 && <p className="text-sm text-gray-400 italic">Aucun commentaire.</p>}
              {comments.map((c) => (
                <div key={c.id} className="bg-gray-50 rounded-md p-3">
                  <p className="text-sm text-gray-700">{c.body}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(c.created_at)}</p>
                </div>
              ))}
              <div className="flex gap-2">
                <Textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Ajouter un commentaire..." className="h-16 flex-1" />
                <Button onClick={handleAddComment} disabled={addingComment || !newComment.trim()} variant="outline" className="self-end">
                  Ajouter
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-sm">Texte original</CardTitle></CardHeader>
            <CardContent>
              {rfq.original_text ? (
                <pre className="text-xs text-gray-600 whitespace-pre-wrap font-sans max-h-64 overflow-y-auto">{rfq.original_text}</pre>
              ) : (
                <p className="text-xs text-gray-400 italic">Aucun texte original.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, full }: { label: string; value: string | null | undefined; full?: boolean }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{label}</p>
      <p className="text-gray-800 mt-0.5">{value ?? "—"}</p>
    </div>
  );
}
