"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, CheckSquare, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { createClient } from "@/lib/supabase/client";
import { formatDate, taskStatusColor, priorityColor } from "@/lib/utils";
import type { Task } from "@/types/database";
import { TASK_STATUSES, TASK_PRIORITIES } from "@/types/database";

const emptyForm = {
  title: "", description: "", due_date: "", status: "À faire", priority: "Normale",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("actives");
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    let query = supabase.from("tasks").select("*").order("due_date", { ascending: true, nullsFirst: false });
    if (statusFilter === "actives") {
      query = query.in("status", ["À faire", "En cours"]);
    } else if (statusFilter !== "tous") {
      query = query.eq("status", statusFilter);
    }
    const { data } = await query;
    setTasks(data ?? []);
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleMarkDone = async (task: Task) => {
    const supabase = createClient();
    await supabase.from("tasks").update({ status: "Terminé" }).eq("id", task.id);
    setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, status: "Terminé" } : t));
  };

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setSaving(false); return; }
    const { data: membership } = await supabase.from("organization_members").select("organization_id").eq("user_id", user.id).single();
    if (!membership) { setSaving(false); return; }
    await supabase.from("tasks").insert({
      organization_id: membership.organization_id,
      title: form.title,
      description: form.description || null,
      due_date: form.due_date || null,
      status: form.status,
      priority: form.priority,
      owner_id: user.id,
    });
    setSaving(false);
    setShowDialog(false);
    setForm(emptyForm);
    fetchTasks();
  };

  const isOverdue = (task: Task) =>
    task.due_date && new Date(task.due_date) < new Date() && task.status !== "Terminé" && task.status !== "Annulé";

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Tâches</h1>
          <p className="text-sm text-gray-500 mt-1">{tasks.length} tâche{tasks.length !== 1 ? "s" : ""}</p>
        </div>
        <Button onClick={() => { setShowDialog(true); setForm(emptyForm); }}>
          <Plus className="h-4 w-4" /> Nouvelle tâche
        </Button>
      </div>

      <div className="flex gap-2">
        {[
          { value: "actives", label: "Actives" },
          { value: "tous", label: "Toutes" },
          ...TASK_STATUSES.map((s) => ({ value: s, label: s })),
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setStatusFilter(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              statusFilter === opt.value
                ? "bg-[#1e3a5f] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {opt.label}
          </button>
        ))}
        <Button variant="ghost" size="icon" onClick={fetchTasks}>
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400"><RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" /></div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <CheckSquare className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium mb-2">Aucune tâche</p>
          <Button onClick={() => setShowDialog(true)} size="sm"><Plus className="h-4 w-4" /> Créer une tâche</Button>
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <Card key={task.id} className={`transition-all ${task.status === "Terminé" ? "opacity-60" : ""} ${isOverdue(task) ? "border-red-200" : ""}`}>
              <CardContent className="p-4 flex items-start gap-4">
                <button
                  onClick={() => task.status !== "Terminé" && handleMarkDone(task)}
                  className={`mt-0.5 h-5 w-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    task.status === "Terminé"
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-gray-300 hover:border-[#1e3a5f]"
                  }`}
                >
                  {task.status === "Terminé" && <span className="text-xs">✓</span>}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-gray-900 ${task.status === "Terminé" ? "line-through text-gray-400" : ""}`}>
                    {task.title}
                  </p>
                  {task.description && <p className="text-sm text-gray-500 mt-0.5">{task.description}</p>}
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${taskStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    {task.due_date && (
                      <span className={`text-xs ${isOverdue(task) ? "text-red-600 font-medium" : "text-gray-400"}`}>
                        {isOverdue(task) ? "⚠ En retard · " : "Échéance : "}{formatDate(task.due_date)}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Nouvelle tâche</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Titre *</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex : Demander le plan au client" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Détails de la tâche..." className="h-20" />
            </div>
            <div className="space-y-2">
              <Label>Date d&apos;échéance</Label>
              <Input type="date" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Statut</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{TASK_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priorité</Label>
                <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{TASK_PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? "Enregistrement..." : "Créer la tâche"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
