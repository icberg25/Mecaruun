"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await new Promise((r) => setTimeout(r, 600));
      setSuccess(true);
    } catch {
      setError("Une erreur est survenue.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="font-bold text-xl text-[#1e3a5f]">DevisIA Precision</Link>
        <div className="flex items-center gap-6">
          <Link href="/pricing" className="text-sm text-gray-600 hover:text-[#1e3a5f]">Tarifs</Link>
          <Link href="/auth/login" className="text-sm text-gray-600 hover:text-[#1e3a5f]">Connexion</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Nous contacter</h1>
        <p className="text-gray-600 mb-12 max-w-xl">
          Une question sur DevisIA Precision ? Vous souhaitez organiser une démonstration ou discuter de votre projet ? Écrivez-nous.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-[#e2f0ff] rounded-lg p-3">
                <Mail className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <p className="text-gray-600 text-sm">contact@devisiaprec.fr</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#e2f0ff] rounded-lg p-3">
                <Phone className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Téléphone</p>
                <p className="text-gray-600 text-sm">+33 3 81 XX XX XX</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#e2f0ff] rounded-lg p-3">
                <MapPin className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Localisation</p>
                <p className="text-gray-600 text-sm">Besançon, Bourgogne-Franche-Comté</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-8">
              <p className="text-sm text-amber-800 font-medium mb-1">Rappel important</p>
              <p className="text-sm text-amber-700">
                Ne transmettez pas de données confidentielles ou de plans industriels sensibles par ce formulaire sans accord interne préalable.
              </p>
            </div>
          </div>

          {/* Form */}
          {success ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center flex flex-col items-center justify-center">
              <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Message envoyé</h3>
              <p className="text-gray-600 text-sm">Nous vous répondrons dans les meilleurs délais.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom *</Label>
                  <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Votre nom" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@entreprise.fr" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea id="message" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Décrivez votre demande..." className="h-32" />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? "Envoi..." : "Envoyer le message"}
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
