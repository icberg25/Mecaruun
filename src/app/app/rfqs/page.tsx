"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Search, Filter, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import { formatDate, statusColor, priorityColor } from "@/lib/utils";
import type { RFQ } from "@/types/database";
import { RFQ_STATUSES, RFQ_PRIORITIES } from "@/types/database";

export default function RFQsPage() {
  const router = useRouter();
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("tous");
  const [priorityFilter, setPriorityFilter] = useState("tous");
  const [sortBy, setSortBy] = useState("created_at");

  const fetchRfqs = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    let query = supabase
      .from("rfqs")
      .select("*")
      .order(sortBy, { ascending: false });

    if (statusFilter !== "tous") query = query.eq("status", statusFilter);
    if (priorityFilter !== "tous") query = query.eq("priority", priorityFilter);
    if (search) query = query.ilike("title", `%${search}%`);

    const { data } = await query.limit(100);
    setRfqs(data ?? []);
    setLoading(false);
  }, [statusFilter, priorityFilter, sortBy, search]);

  useEffect(() => {
    fetchRfqs();
  }, [fetchRfqs]);

  const getConfidenceColor = (score: number | null) => {
    if (!score) return "text-gray-400";
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-500";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Demandes de devis</h1>
          <p className="text-sm text-gray-500 mt-1">{rfqs.length} demande{rfqs.length !== 1 ? "s" : ""} trouvée{rfqs.length !== 1 ? "s" : ""}</p>
        </div>
        <Button asChild>
          <Link href="/app/rfqs/new">
            <Plus className="h-4 w-4" />
            Nouvelle demande
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher une demande..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-3 w-3 mr-1" />
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tous">Tous les statuts</SelectItem>
                {RFQ_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Priorité" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tous">Toutes priorités</SelectItem>
                {RFQ_PRIORITIES.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created_at">Date de création</SelectItem>
                <SelectItem value="expected_deadline">Délai</SelectItem>
                <SelectItem value="updated_at">Dernière modification</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" size="icon" onClick={fetchRfqs} title="Actualiser">
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader className="pb-0">
          <CardTitle className="text-base">Liste des demandes</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-gray-400">
              <RefreshCw className="h-5 w-5 animate-spin mr-2" /> Chargement...
            </div>
          ) : rfqs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <p className="text-lg font-medium mb-2">Aucune demande trouvée</p>
              <p className="text-sm mb-4">Créez votre première demande de devis.</p>
              <Button asChild size="sm">
                <Link href="/app/rfqs/new"><Plus className="h-4 w-4" /> Nouvelle demande</Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Priorité</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Délai</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Confiance</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Créé le</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {rfqs.map((rfq) => (
                    <tr
                      key={rfq.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => router.push(`/app/rfqs/${rfq.id}`)}
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900 hover:text-[#1e3a5f]">{rfq.title}</div>
                        {rfq.recommended_next_action && (
                          <div className="text-xs text-gray-400 mt-0.5 truncate max-w-xs">{rfq.recommended_next_action}</div>
                        )}
                      </td>
                      <td className="px-4 py-4 text-gray-600">{rfq.client_name ?? "—"}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(rfq.status)}`}>
                          {rfq.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor(rfq.priority)}`}>
                          {rfq.priority}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-600">{formatDate(rfq.expected_deadline)}</td>
                      <td className="px-4 py-4">
                        <span className={`font-medium ${getConfidenceColor(rfq.confidence_score)}`}>
                          {rfq.confidence_score != null ? `${rfq.confidence_score}%` : "—"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-500">{formatDate(rfq.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
