import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Conditions générales d'utilisation – DevisIA Precision" };

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 max-w-4xl mx-auto">
        <Link href="/" className="font-bold text-xl text-[#1e3a5f]">DevisIA Precision</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Conditions générales d&apos;utilisation</h1>
        <p className="text-gray-500 text-sm mb-8">Dernière mise à jour : mai 2024</p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 space-y-2">
          <p className="text-blue-800 text-sm font-medium">Avertissements importants :</p>
          <ul className="text-blue-700 text-sm space-y-1 list-disc list-inside">
            <li>L&apos;IA peut se tromper. Vérifiez toujours les informations techniques.</li>
            <li>Ne transmettez pas de données confidentielles sans accord interne.</li>
            <li>L&apos;outil ne remplace pas l&apos;expertise technique de l&apos;atelier.</li>
            <li>Aucun email n&apos;est envoyé automatiquement en V1.</li>
          </ul>
        </div>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Objet</h2>
            <p>Les présentes conditions générales d&apos;utilisation (CGU) régissent l&apos;accès et l&apos;utilisation du service DevisIA Precision, outil d&apos;assistance à la gestion des demandes de devis pour PME industrielles.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Accès au service</h2>
            <p>L&apos;accès au service nécessite la création d&apos;un compte et la configuration d&apos;une organisation. Le service est destiné aux professionnels (B2B). L&apos;utilisateur est responsable de la confidentialité de ses identifiants.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Utilisation de l&apos;IA</h2>
            <p className="mb-3">DevisIA Precision utilise des modèles d&apos;intelligence artificielle (OpenAI GPT) pour l&apos;extraction d&apos;informations et la génération de brouillons d&apos;emails. L&apos;utilisateur reconnaît que :</p>
            <ul className="list-disc list-inside space-y-2">
              <li>L&apos;IA peut produire des résultats inexacts ou incomplets</li>
              <li>Toute information technique générée doit être vérifiée par un professionnel qualifié</li>
              <li>Aucun email n&apos;est envoyé automatiquement — la validation humaine est toujours requise</li>
              <li>L&apos;outil ne remplace pas le jugement technique de l&apos;atelier</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Données et confidentialité</h2>
            <p>L&apos;utilisateur s&apos;engage à ne pas téléverser de plans industriels protégés, de données personnelles sensibles ou de secrets commerciaux sans avoir obtenu les autorisations internes nécessaires. L&apos;éditeur ne peut être tenu responsable des données saisies par l&apos;utilisateur.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Responsabilité</h2>
            <p>Le service est fourni "en l&apos;état". L&apos;éditeur s&apos;efforce d&apos;assurer la disponibilité et la fiabilité du service, mais ne garantit pas l&apos;absence d&apos;interruptions. La responsabilité de l&apos;éditeur ne saurait être engagée pour les décisions commerciales prises sur la base des informations générées par l&apos;IA.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Propriété intellectuelle</h2>
            <p>Le service DevisIA Precision et ses composants (code, design, algorithmes) sont la propriété exclusive de l&apos;éditeur. Les données saisies par l&apos;utilisateur restent sa propriété.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Droit applicable</h2>
            <p>Les présentes CGU sont soumises au droit français. Tout litige sera soumis à la compétence des tribunaux du ressort de Besançon.</p>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-100">
          <Link href="/" className="text-[#1e3a5f] text-sm hover:underline">← Retour à l&apos;accueil</Link>
        </div>
      </div>
    </div>
  );
}
