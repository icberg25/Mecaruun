import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function formatCurrency(value: number | null | undefined): string {
  if (value == null) return "—";
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    "Nouveau": "bg-blue-100 text-blue-800",
    "À qualifier": "bg-yellow-100 text-yellow-800",
    "Informations manquantes": "bg-orange-100 text-orange-800",
    "En étude": "bg-purple-100 text-purple-800",
    "Devis envoyé": "bg-cyan-100 text-cyan-800",
    "Relance à faire": "bg-red-100 text-red-800",
    "Gagné": "bg-green-100 text-green-800",
    "Perdu": "bg-gray-100 text-gray-600",
    "Archivé": "bg-gray-100 text-gray-500",
  };
  return map[status] ?? "bg-gray-100 text-gray-600";
}

export function priorityColor(priority: string): string {
  const map: Record<string, string> = {
    "Basse": "bg-slate-100 text-slate-600",
    "Normale": "bg-blue-100 text-blue-700",
    "Haute": "bg-orange-100 text-orange-700",
    "Urgente": "bg-red-100 text-red-700",
  };
  return map[priority] ?? "bg-gray-100 text-gray-600";
}

export function taskStatusColor(status: string): string {
  const map: Record<string, string> = {
    "À faire": "bg-yellow-100 text-yellow-800",
    "En cours": "bg-blue-100 text-blue-800",
    "Terminé": "bg-green-100 text-green-800",
    "Annulé": "bg-gray-100 text-gray-500",
  };
  return map[status] ?? "bg-gray-100 text-gray-600";
}
