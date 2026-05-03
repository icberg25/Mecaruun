import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Tarifs – DevisIA Precision",
  description: "Tarifs de lancement pour les PME industrielles.",
};

const plans = [
  {
    name: "Diagnostic DevisIA",
    price: "1 500 €",
    unit: "HT",
    description: "Audit complet de votre flux de devis actuel.",
    features: [
      "Audit du flux de devis entrant",
      "Analyse des points de friction",
      "Recommandations opérationnelles",
      "Synthèse documentée et livrée",
      "Session de restitution (visio ou présentiel)",
    ],
    cta: "Demander un diagnostic",
    highlight: false,
  },
  {
    name: "Sprint pilote 45 jours",
    price: "3 000 €",
    unit: "HT à partir de",
    description: "Déploiement, test sur vos vraies demandes et formation.",
    features: [
      "Configuration de l'outil sur votre contexte",
      "Test sur demandes réelles anonymisées",
      "Modèles de réponses personnalisés",
      "Formation de l'équipe (demi-journée)",
      "Support dédié pendant le sprint",
      "Bilan de fin de pilote",
    ],
    cta: "Démarrer un pilote",
    highlight: true,
  },
  {
    name: "Abonnement mensuel",
    price: "390 €",
    unit: "HT/mois à partir de",
    description: "Accès complet en continu pour votre équipe.",
    features: [
      "Suivi illimité des demandes de devis",
      "Assistant IA d'extraction et de réponse",
      "Dashboard et pipeline de suivi",
      "Gestion clients et tâches",
      "Support email réactif",
      "Mises à jour incluses",
    ],
    cta: "Demander une démo",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="font-bold text-xl text-[#1e3a5f]">DevisIA Precision</Link>
        <div className="flex items-center gap-6">
          <Link href="/demo" className="text-sm text-gray-600 hover:text-[#1e3a5f]">Démo</Link>
          <Link href="/contact" className="text-sm text-gray-600 hover:text-[#1e3a5f]">Contact</Link>
          <Link href="/auth/login" className="text-sm text-gray-600 hover:text-[#1e3a5f]">Connexion</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Tarifs simples et transparents</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Démarrez avec un diagnostic, testez avec un sprint pilote, puis engagez-vous sur l&apos;abonnement si la valeur est prouvée.
          </p>
          <p className="text-sm text-amber-600 mt-3 font-medium">
            Tarifs de lancement — susceptibles d&apos;évoluer après diagnostic.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-8 flex flex-col ${
                plan.highlight
                  ? "border-[#1e3a5f] bg-[#0f1e35] text-white shadow-xl"
                  : "border-gray-200 bg-white"
              }`}
            >
              {plan.highlight && (
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-3">
                  Recommandé
                </div>
              )}
              <h3 className={`text-xl font-bold mb-2 ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                {plan.name}
              </h3>
              <div className="mb-2">
                <span className={`text-3xl font-bold ${plan.highlight ? "text-white" : "text-[#1e3a5f]"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ml-1 ${plan.highlight ? "text-gray-300" : "text-gray-500"}`}>
                  {plan.unit}
                </span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? "text-gray-300" : "text-gray-500"}`}>
                {plan.description}
              </p>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-blue-400" : "text-green-600"}`} />
                    <span className={plan.highlight ? "text-gray-200" : "text-gray-700"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/demo"
                className={`block text-center py-2.5 px-4 rounded-md text-sm font-medium transition-colors ${
                  plan.highlight
                    ? "bg-white text-[#1e3a5f] hover:bg-gray-100"
                    : "bg-[#1e3a5f] text-white hover:bg-[#162d4a]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Vous avez des questions ?</h2>
          <p className="text-gray-600 mb-6">
            Chaque entreprise est différente. Échangeons sur votre contexte pour trouver la meilleure approche.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#1e3a5f] text-white py-2.5 px-6 rounded-md text-sm font-medium hover:bg-[#162d4a] transition-colors"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </div>
  );
}
