import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Politique de confidentialité – DevisIA Precision" };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 max-w-4xl mx-auto">
        <Link href="/" className="font-bold text-xl text-[#1e3a5f]">DevisIA Precision</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-12 prose prose-gray">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Politique de confidentialité</h1>
        <p className="text-gray-500 text-sm mb-8">Dernière mise à jour : mai 2024</p>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
          <p className="text-amber-800 font-medium text-sm">
            ⚠️ Ne téléversez pas de plans, documents industriels sensibles ou données confidentielles sans accord interne préalable.
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Responsable du traitement</h2>
          <p className="text-gray-700">DevisIA Precision est édité par [Société à compléter], entreprise domiciliée à Besançon (25000), France. Pour toute question relative à vos données personnelles, contactez-nous à : contact@devisiaprec.fr</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Données collectées</h2>
          <p className="text-gray-700 mb-3">Dans le cadre de l&apos;utilisation de DevisIA Precision, nous collectons les données suivantes :</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Informations d&apos;identification : nom, prénom, adresse email professionnelle</li>
            <li>Informations sur l&apos;organisation : raison sociale, secteur d&apos;activité, taille</li>
            <li>Données métier saisies par l&apos;utilisateur : textes de demandes de devis, fiches clients, tâches</li>
            <li>Données techniques : logs d&apos;accès, adresse IP, type de navigateur</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Finalités du traitement</h2>
          <p className="text-gray-700 mb-3">Vos données sont utilisées exclusivement pour :</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Fournir les fonctionnalités du service (extraction IA, gestion des devis, dashboard)</li>
            <li>Améliorer la qualité du service</li>
            <li>Assurer la sécurité et la prévention des abus</li>
            <li>Vous envoyer des communications liées au service (avec votre consentement)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Hébergement et transferts</h2>
          <p className="text-gray-700">Les données sont hébergées sur Supabase (infrastructure PostgreSQL sécurisée) et Vercel pour le déploiement applicatif. Ces fournisseurs sont conformes au RGPD. Les données ne sont pas transmises à des tiers à des fins commerciales.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Utilisation de l&apos;IA</h2>
          <p className="text-gray-700">Les textes saisis pour l&apos;extraction IA sont transmis à l&apos;API OpenAI pour traitement. OpenAI applique ses propres conditions en matière de confidentialité des données API. Nous recommandons de ne jamais saisir de données personnelles sensibles, de numéros de série confidentiels ou de plans techniques protégés dans les formulaires d&apos;extraction.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Vos droits</h2>
          <p className="text-gray-700">Conformément au RGPD, vous disposez des droits suivants : accès, rectification, effacement, portabilité, limitation et opposition. Pour exercer ces droits, contactez : contact@devisiaprec.fr</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Cookies</h2>
          <p className="text-gray-700">DevisIA Precision utilise des cookies fonctionnels strictement nécessaires à l&apos;authentification et au maintien de la session. Aucun cookie publicitaire ou de traçage tiers n&apos;est utilisé.</p>
        </section>

        <div className="mt-12 pt-6 border-t border-gray-100">
          <Link href="/" className="text-[#1e3a5f] text-sm hover:underline">← Retour à l&apos;accueil</Link>
        </div>
      </div>
    </div>
  );
}
