"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Search, Building2, Phone, Mail, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { createClient } from "@/lib/supabase/client";
import { formatDate } from "@/lib/utils";
import type { Client } from "@/types/database";

const emptyForm = {
  company_name: "", contact_name: "", contact_email: "", phone: "", industry: "", notes: "",
};

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const fetchClients = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    let query = supabase.from("clients").select("*").order("company_name");
    if (search) query = query.or(`company_name.ilike.%${search}%,contact_name.ilike.%${search}%,contact_email.ilike.%${search}%`);
    const { data } = await query;
    setClients(data ?? []);
    setLoading(false);
  }, [search]);

  useEffect(() => { fetchClients(); }, [fetchClients]);

  const openCreate = () => {
    setEditingClient(null);
    setForm(emptyForm);
    setSaveError("");
    setShowDialog(true);
  };

  const openEdit = (client: Client) => {
    setEditingClient(client);
    setForm({
      company_name: client.company_name,
      contact_name: client.contact_name ?? "",
      contact_email: client.contact_email ?? "",
      phone: client.phone ?? "",
      industry: client.industry ?? "",
      notes: client.notes ?? "",
    });
    setSaveError("");
    setShowDialog(true);
  };

  const handleSave = async () => {
    if (!form.company_name.trim()) { setSaveError("Le nom de la société est requis."); return; }
    setSaving(true);
    setSaveError("");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setSaving(false); return; }

    if (editingClient) {
      await supabase.from("clients").update({
        company_name: form.company_name,
        contact_name: form.contact_name || null,
        contact_email: form.contact_email || null,
        phone: form.phone || null,
        industry: form.industry || null,
        notes: form.notes || null,
      }).eq("id", editingClient.id);
    } else {
      const { data: membership } = await supabase.from("organization_members").select("organization_id").eq("user_id", user.id).single();
      if (!membership) { setSaveError("Aucune organisation."); setSaving(false); return; }
      await supabase.from("clients").insert({
        organization_id: membership.organization_id,
        company_name: form.company_name,
        contact_name: form.contact_name || null,
        contact_email: form.contact_email || null,
        phone: form.phone || null,
        industry: form.industry || null,
        notes: form.notes || null,
      });
    }
    setSaving(false);
    setShowDialog(false);
    fetchClients();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Clients</h1>
          <p className="text-sm text-gray-500 mt-1">{clients.length} client{clients.length !== 1 ? "s" : ""}</p>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4" /> Nouveau client</Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Rechercher par nom, contact, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="ghost" size="icon" onClick={fetchClients}>
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400"><RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" /> Chargement...</div>
      ) : clients.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Building2 className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium mb-2">Aucun client</p>
          <p className="text-sm mb-4">Ajoutez vos premiers clients pour enrichir vos demandes de devis.</p>
          <Button onClick={openCreate} size="sm"><Plus className="h-4 w-4" /> Nouveau client</Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map((client) => (
            <Card key={client.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => openEdit(client)}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{client.company_name}</CardTitle>
                {client.industry && <p className="text-xs text-gray-400">{client.industry}</p>}
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                {client.contact_name && (
                  <p className="text-gray-700">{client.contact_name}</p>
                )}
                {client.contact_email && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Mail className="h-3 w-3" /> <span className="truncate">{client.contact_email}</span>
                  </div>
                )}
                {client.phone && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Phone className="h-3 w-3" /> {client.phone}
                  </div>
                )}
                <p className="text-xs text-gray-400 pt-1">Ajouté le {formatDate(client.created_at)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingClient ? "Modifier le client" : "Nouveau client"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nom de la société *</Label>
              <Input value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} placeholder="Ex : AluForm Industrie" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Contact</Label>
                <Input value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} placeholder="Nom du contact" />
              </div>
              <div className="space-y-2">
                <Label>Téléphone</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+33 3 81..." />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} placeholder="contact@client.fr" />
            </div>
            <div className="space-y-2">
              <Label>Secteur</Label>
              <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} placeholder="Ex : Mécanique de précision" />
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Informations utiles sur ce client..." className="h-20" />
            </div>
            {saveError && <p className="text-sm text-red-600">{saveError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? "Enregistrement..." : "Enregistrer"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
