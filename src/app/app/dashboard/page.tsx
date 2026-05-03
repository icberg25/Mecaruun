import { createClient } from "@/lib/supabase/server";
import { TopBar } from "@/components/layout/TopBar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, statusColor, priorityColor, taskStatusColor } from "@/lib/utils";
import type { RFQ, Task } from "@/types/database";
import { RFQ_STATUSES } from "@/types/database";

// ─── helpers ────────────────────────────────────────────────────────────────

function KpiCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: string;
}) {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardContent className="pt-5 pb-4">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
          {label}
        </p>
        <p
          className={`text-3xl font-bold ${accent ?? "text-gray-900"}`}
        >
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

// ─── page ────────────────────────────────────────────────────────────────────

export default async function DashboardPage() {
  const supabase = await createClient();

  // Current user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userEmail = user?.email ?? null;

  // Organisation membership
  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", user!.id)
    .limit(1)
    .maybeSingle();

  const orgId = membership?.organization_id ?? null;

  // ── no org yet ──────────────────────────────────────────────────────────
  if (!orgId) {
    return (
      <div className="flex flex-col min-h-screen">
        <TopBar title="Tableau de bord" userEmail={userEmail} />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center max-w-sm">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Configurez votre organisation
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Pour commencer, créez votre organisation afin d&apos;accéder au
              tableau de bord et à toutes les fonctionnalités.
            </p>
            <a
              href="/app/settings"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: "#0f1e35" }}
            >
              Configurer l&apos;organisation
            </a>
          </div>
        </main>
      </div>
    );
  }

  // ── data fetching ────────────────────────────────────────────────────────

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const todayStr = now.toISOString().split("T")[0]; // YYYY-MM-DD

  // All RFQs this month
  const { data: rfqsThisMonth } = await supabase
    .from("rfqs")
    .select("id, status, priority, title, client_name, expected_deadline, created_at")
    .eq("organization_id", orgId)
    .gte("created_at", startOfMonth)
    .order("created_at", { ascending: false });

  // Recent 5 RFQs
  const { data: recentRfqs } = await supabase
    .from("rfqs")
    .select("id, title, client_name, status, priority, expected_deadline, created_at")
    .eq("organization_id", orgId)
    .order("created_at", { ascending: false })
    .limit(5);

  // Tasks due today / overdue
  const { data: urgentTasks } = await supabase
    .from("tasks")
    .select("id, title, due_date, status, priority")
    .eq("organization_id", orgId)
    .lte("due_date", todayStr)
    .neq("status", "Terminé")
    .neq("status", "Annulé")
    .order("due_date", { ascending: true })
    .limit(10);

  // Tasks due today count
  const tasksToday = urgentTasks?.filter(
    (t) => t.due_date === todayStr
  ).length ?? 0;

  const allRfqs = rfqsThisMonth ?? [];

  // KPI counts
  const totalThisMonth = allRfqs.length;

  const enAttente = allRfqs.filter((r) =>
    ["Nouveau", "À qualifier", "En étude"].includes(r.status)
  ).length;

  const infoManquantes = allRfqs.filter(
    (r) => r.status === "Informations manquantes"
  ).length;

  const devisEnvoyes = allRfqs.filter(
    (r) => r.status === "Devis envoyé"
  ).length;

  const relances = allRfqs.filter(
    (r) => r.status === "Relance à faire"
  ).length;

  const gagnees = allRfqs.filter((r) => r.status === "Gagné").length;
  const perdues = allRfqs.filter((r) => r.status === "Perdu").length;

  // Pipeline counts (all statuses, not just this month)
  const { data: allRfqsForPipeline } = await supabase
    .from("rfqs")
    .select("status")
    .eq("organization_id", orgId);

  const pipelineCounts: Record<string, number> = {};
  for (const status of RFQ_STATUSES) {
    pipelineCounts[status] = (allRfqsForPipeline ?? []).filter(
      (r) => r.status === status
    ).length;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <TopBar title="Tableau de bord" userEmail={userEmail} />

      <main className="flex-1 p-6 space-y-6">
        {/* ── KPI grid ─────────────────────────────────────────────────── */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Ce mois-ci
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <KpiCard label="Demandes ce mois" value={totalThisMonth} />
            <KpiCard
              label="En attente"
              value={enAttente}
              accent="text-yellow-700"
            />
            <KpiCard
              label="Infos manquantes"
              value={infoManquantes}
              accent="text-orange-600"
            />
            <KpiCard
              label="Devis envoyés"
              value={devisEnvoyes}
              accent="text-cyan-700"
            />
            <KpiCard
              label="Relances à faire"
              value={relances}
              accent="text-red-600"
            />
            <KpiCard
              label="Gagnées"
              value={gagnees}
              accent="text-green-700"
            />
            <KpiCard
              label="Perdues"
              value={perdues}
              accent="text-gray-500"
            />
            <KpiCard
              label="Tâches aujourd'hui"
              value={tasksToday}
              accent="text-blue-700"
            />
          </div>
        </section>

        {/* ── Mini pipeline ────────────────────────────────────────────── */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Pipeline global
          </h2>
          <div className="flex flex-wrap gap-2">
            {RFQ_STATUSES.map((status) => (
              <span
                key={status}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${statusColor(status)}`}
              >
                {status}
                <span className="font-bold">{pipelineCounts[status] ?? 0}</span>
              </span>
            ))}
          </div>
        </section>

        {/* ── Two column section ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Demandes récentes */}
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-gray-900">
                Demandes récentes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {!recentRfqs || recentRfqs.length === 0 ? (
                <p className="text-sm text-gray-400 px-6 pb-6">
                  Aucune demande pour le moment.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50">
                        <th className="text-left px-6 py-2.5 font-medium text-gray-500 text-xs">
                          Titre
                        </th>
                        <th className="text-left px-3 py-2.5 font-medium text-gray-500 text-xs">
                          Client
                        </th>
                        <th className="text-left px-3 py-2.5 font-medium text-gray-500 text-xs">
                          Statut
                        </th>
                        <th className="text-left px-3 py-2.5 font-medium text-gray-500 text-xs">
                          Priorité
                        </th>
                        <th className="text-left px-3 py-2.5 font-medium text-gray-500 text-xs pr-6">
                          Échéance
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {recentRfqs.map((rfq) => (
                        <tr
                          key={rfq.id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-3 font-medium text-gray-900 max-w-[140px] truncate">
                            {rfq.title}
                          </td>
                          <td className="px-3 py-3 text-gray-500 max-w-[100px] truncate">
                            {rfq.client_name ?? "—"}
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(rfq.status)}`}
                            >
                              {rfq.status}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor(rfq.priority)}`}
                            >
                              {rfq.priority}
                            </span>
                          </td>
                          <td className="px-3 py-3 pr-6 text-gray-500 text-xs whitespace-nowrap">
                            {formatDate(rfq.expected_deadline)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tâches urgentes */}
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-gray-900">
                Tâches urgentes
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-5">
              {!urgentTasks || urgentTasks.length === 0 ? (
                <p className="text-sm text-gray-400">
                  Aucune tâche urgente pour le moment.
                </p>
              ) : (
                <ul className="space-y-3">
                  {urgentTasks.map((task) => {
                    const isOverdue =
                      task.due_date && task.due_date < todayStr;
                    return (
                      <li
                        key={task.id}
                        className="flex items-start justify-between gap-3 py-2 border-b border-gray-50 last:border-0"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {task.title}
                          </p>
                          <p
                            className={`text-xs mt-0.5 ${
                              isOverdue
                                ? "text-red-500 font-medium"
                                : "text-gray-400"
                            }`}
                          >
                            {isOverdue ? "En retard — " : ""}
                            {formatDate(task.due_date)}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${taskStatusColor(task.status)}`}
                        >
                          {task.status}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
