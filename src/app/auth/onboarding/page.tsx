"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function OnboardingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    industry: "",
    employees_range: "",
    main_rfq_email: "",
    monthly_rfq_volume: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        router.push("/app/dashboard");
      } else {
        const data = await res.json();
        setError(data.error ?? "Une erreur est survenue.");
      }
    } catch {
      setError("Impossible de créer l'organisation.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="font-bold text-2xl text-[#1e3a5f]">DevisIA Precision</span>
          <p className="text-gray-500 text-sm mt-2">Configurez votre organisation</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-gray-900">Votre entreprise</h1>
            <p className="text-sm text-gray-500 mt-1">
              Ces informations permettent de personnaliser l&apos;outil pour votre secteur.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Nom de l&apos;entreprise *</Label>
              <Input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ex : Atelier Précision Est"
              />
            </div>

            <div className="space-y-2">
              <Label>Secteur d&apos;activité</Label>
              <Select value={form.industry} onValueChange={(v) => setForm({ ...form, industry: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner votre secteur" />
                </SelectTrigger>
                <SelectContent>
                  {["Usinage", "Mécanique de précision", "Tôlerie", "Horlogerie", "Medtech", "Microtechnique", "Sous-traitance industrielle", "Autre"].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Nombre d&apos;employés</Label>
              <Select value={form.employees_range} onValueChange={(v) => setForm({ ...form, employees_range: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Taille de l'équipe" />
                </SelectTrigger>
                <SelectContent>
                  {["1-5", "6-20", "21-50", "51-200", "200+"].map((s) => (
                    <SelectItem key={s} value={s}>{s} employés</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rfq_email">Email principal pour les devis</Label>
              <Input
                id="rfq_email"
                type="email"
                value={form.main_rfq_email}
                onChange={(e) => setForm({ ...form, main_rfq_email: e.target.value })}
                placeholder="devis@votre-entreprise.fr"
              />
            </div>

            <div className="space-y-2">
              <Label>Volume mensuel de demandes reçues</Label>
              <Select value={form.monthly_rfq_volume} onValueChange={(v) => setForm({ ...form, monthly_rfq_volume: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Estimation mensuelle" />
                </SelectTrigger>
                <SelectContent>
                  {["Moins de 5", "5 à 20", "20 à 50", "Plus de 50"].map((s) => (
                    <SelectItem key={s} value={s}>{s} demandes/mois</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</p>
            )}

            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? "Création en cours..." : "Configurer mon espace →"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
