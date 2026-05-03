"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const industries = [
  "Usinage",
  "Mécanique de précision",
  "Tôlerie",
  "Horlogerie",
  "Medtech",
  "Microtechnique",
  "Sous-traitance industrielle",
  "Autre",
];

export default function DemoPage() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", industry: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    } catch {
      setError("Impossible d'envoyer la demande. Veuillez réessayer.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="font-bold text-xl text-[#1e3a5f]">DevisIA Precision</Link>
        <Link href="/auth/login" className="text-sm text-gray-600 hover:text-[#1e3a5f]">Connexion</Link>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        {success ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Demande envoyée !</h2>
            <p className="text-gray-600 mb-6">
              Merci pour votre intérêt. Notre équipe vous contactera dans les 24 à 48 heures ouvrées.
            </p>
            <Link href="/" className="text-[#1e3a5f] text-sm font-medium hover:underline">
              ← Retour à l&apos;accueil
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">Demander une démo</h1>
              <p className="text-gray-600">
                Remplissez ce formulaire et notre équipe vous contactera pour organiser une démonstration personnalisée.
              </p>
              <p className="text-sm text-amber-600 mt-3">
                Aucun email n&apos;est envoyé automatiquement. Notre équipe vous contactera directement.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet *</Label>
                  <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jean Dupont" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Société *</Label>
                  <Input id="company" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Nom de votre entreprise" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email professionnel *</Label>
                  <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@entreprise.fr" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+33 3 81 XX XX XX" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">Secteur d&apos;activité</Label>
                <Select value={form.industry} onValueChange={(v) => setForm({ ...form, industry: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner votre secteur" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((ind) => (
                      <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Votre besoin (facultatif)</Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Décrivez brièvement votre situation actuelle et ce que vous cherchez à améliorer..."
                  className="h-28"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button type="submit" disabled={loading} className="w-full" size="lg">
                {loading ? "Envoi en cours..." : "Envoyer ma demande de démo"}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
