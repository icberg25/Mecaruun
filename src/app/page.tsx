import Link from "next/link";
import {
  FileText,
  Brain,
  CheckCircle,
  LayoutDashboard,
  Bell,
  History,
  Mail,
  AlertCircle,
  FolderOpen,
  ChevronDown,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0f172a]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#e2e8f0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/" className="font-bold text-lg text-[#1e3a5f] tracking-tight">
            DevisIA Precision
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#334155]">
            <Link href="/pricing" className="hover:text-[#1e3a5f] transition-colors">
              Tarifs
            </Link>
            <Link href="/demo" className="hover:text-[#1e3a5f] transition-colors">
              Démo
            </Link>
            <Link href="/contact" className="hover:text-[#1e3a5f] transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm text-[#334155] hover:text-[#1e3a5f] transition-colors"
            >
              Connexion
            </Link>
            <Link
              href="/auth/signup"
              className="inline-flex items-center justify-center rounded-md bg-[#1e3a5f] text-white text-sm font-medium h-9 px-4 hover:bg-[#162d4a] transition-colors"
            >
              Commencer
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#0f1e35] text-white py-24 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#1e3a5f] text-[#93c5fd] text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              Copilote IA pour PME industrielles
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
              Répondez plus vite à vos demandes de devis industriels grâce à l'IA.
            </h1>
            <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed">
              DevisIA Precision transforme vos emails, PDF et demandes clients en fiches de devis
              structurées, relances prêtes à envoyer et tableau de suivi clair.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-md bg-white text-[#1e3a5f] font-semibold h-11 px-8 text-base hover:bg-[#f1f5f9] transition-colors"
              >
                Demander une démo
              </Link>
              <Link
                href="/app/rfqs/new"
                className="inline-flex items-center justify-center rounded-md border border-[#334155] text-white font-semibold h-11 px-8 text-base hover:bg-[#1e3a5f] transition-colors"
              >
                Tester une demande de devis
              </Link>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="bg-[#f8fafc] py-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3a5f] mb-4">
                Les demandes de devis se perdent trop facilement.
              </h2>
              <p className="text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Dans une PME industrielle, une demande client peut arriver par email, PDF, téléphone
                ou fichier joint. Les informations techniques sont parfois incomplètes, les relances
                sont oubliées et l&apos;historique reste dispersé.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg border border-[#e2e8f0] p-6 shadow-sm">
                <div className="w-10 h-10 rounded-md bg-[#fef2f2] flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-[#ef4444]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Demandes éparpillées</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  Emails, PDF, appels téléphoniques : les demandes arrivent de partout et aucun
                  canal unique ne centralise tout.
                </p>
              </div>
              <div className="bg-white rounded-lg border border-[#e2e8f0] p-6 shadow-sm">
                <div className="w-10 h-10 rounded-md bg-[#fffbeb] flex items-center justify-center mb-4">
                  <AlertCircle className="w-5 h-5 text-[#f59e0b]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Informations incomplètes</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  Matériau non précisé, tolérances manquantes, quantité floue : relancer le client
                  prend du temps et ralentit le traitement.
                </p>
              </div>
              <div className="bg-white rounded-lg border border-[#e2e8f0] p-6 shadow-sm">
                <div className="w-10 h-10 rounded-md bg-[#f0fdf4] flex items-center justify-center mb-4">
                  <FolderOpen className="w-5 h-5 text-[#22c55e]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Suivi manuel chronophage</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  Les relances oubliées, les devis sans suite et l&apos;historique éparpillé dans
                  des fichiers Excel freinent la réactivité commerciale.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3a5f] mb-4">
                DevisIA Precision structure le flux de devis.
              </h2>
              <p className="text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Copiez une demande client, ajoutez un PDF ou remplissez une fiche. L&apos;IA
                prépare une synthèse structurée, signale les informations manquantes et génère un
                brouillon de réponse que votre équipe valide avant envoi.
              </p>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: "1",
                  title: "Importez la demande",
                  desc: "Collez un email, importez un PDF ou remplissez une fiche de demande directement dans l'interface.",
                  icon: <FileText className="w-5 h-5 text-[#1e3a5f]" />,
                },
                {
                  num: "2",
                  title: "L'IA extrait les informations clés",
                  desc: "Matériau, dimensions, quantité, délai, normes : l'IA structure automatiquement la demande et signale les éléments manquants.",
                  icon: <Brain className="w-5 h-5 text-[#1e3a5f]" />,
                },
                {
                  num: "3",
                  title: "L'équipe valide et complète",
                  desc: "Votre équipe commerciale ou technique revoit la fiche, complète les champs manquants et valide le brouillon de réponse.",
                  icon: <CheckCircle className="w-5 h-5 text-[#1e3a5f]" />,
                },
                {
                  num: "4",
                  title: "Le suivi est centralisé",
                  desc: "Relances programmées, statuts à jour, historique client accessible : tout est dans un seul tableau de bord.",
                  icon: <LayoutDashboard className="w-5 h-5 text-[#1e3a5f]" />,
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="relative bg-[#f8fafc] rounded-lg border border-[#e2e8f0] p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#1e3a5f] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {step.num}
                    </div>
                    <div className="w-8 h-8 rounded-md bg-[#e2f0ff] flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold text-[#0f172a] mb-2 text-sm">{step.title}</h3>
                  <p className="text-xs text-[#64748b] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-[#f8fafc] py-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3a5f] mb-4">
                Tout ce dont votre équipe a besoin
              </h2>
              <p className="text-[#475569]">
                Conçu pour les réalités opérationnelles des PME industrielles.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Brain className="w-5 h-5 text-[#1e3a5f]" />,
                  title: "Extraction IA automatique",
                  desc: "L'IA lit vos emails et PDF pour structurer automatiquement chaque demande de devis.",
                },
                {
                  icon: <AlertCircle className="w-5 h-5 text-[#1e3a5f]" />,
                  title: "Détection d'informations manquantes",
                  desc: "Le système identifie les champs techniques absents et suggère les questions à poser au client.",
                },
                {
                  icon: <FileText className="w-5 h-5 text-[#1e3a5f]" />,
                  title: "Brouillon de réponse professionnel",
                  desc: "Un email de réponse ou de demande de précisions est généré, prêt à être relu et envoyé.",
                },
                {
                  icon: <LayoutDashboard className="w-5 h-5 text-[#1e3a5f]" />,
                  title: "Tableau de bord et pipeline",
                  desc: "Visualisez l'ensemble de vos demandes en cours, leur statut et leur priorité en un coup d'œil.",
                },
                {
                  icon: <Bell className="w-5 h-5 text-[#1e3a5f]" />,
                  title: "Suivi des relances",
                  desc: "Planifiez des relances, recevez des rappels et ne laissez plus aucune opportunité sans suite.",
                },
                {
                  icon: <History className="w-5 h-5 text-[#1e3a5f]" />,
                  title: "Historique clients",
                  desc: "Retrouvez toutes les demandes passées d'un client, les devis envoyés et les échanges associés.",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg border border-[#e2e8f0] p-6 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-md bg-[#e2f0ff] flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-[#0f172a] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-xl font-bold text-[#1e3a5f] mb-3">
              Adapté à votre secteur industriel
            </h2>
            <p className="text-[#475569] mb-8 text-sm">
              DevisIA Precision est pensé pour les spécificités des industries de précision.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Usinage",
                "Mécanique de précision",
                "Tôlerie",
                "Horlogerie",
                "Medtech",
                "Microtechnique",
              ].map((industry) => (
                <span
                  key={industry}
                  className="inline-flex items-center rounded-full bg-[#e2f0ff] text-[#1e3a5f] text-sm font-medium px-4 py-1.5"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Local positioning */}
        <section className="bg-[#1e3a5f] text-white py-14 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg font-medium leading-relaxed">
              Développé pour les PME industrielles de Bourgogne-Franche-Comté et au-delà.
            </p>
            <p className="text-[#94a3b8] mt-3 text-sm">
              Une solution conçue avec la connaissance terrain du tissu industriel régional,
              déployable partout en France.
            </p>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-20 px-4 sm:px-6 bg-[#f8fafc]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3a5f] mb-4">
                Des tarifs adaptés à la réalité des PME
              </h2>
              <p className="text-[#475569] text-sm">
                Tarifs de lancement, susceptibles d&apos;évoluer après diagnostic.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                {
                  name: "Diagnostic",
                  price: "1 500 €",
                  period: "one-shot",
                  desc: "Analyse de votre flux actuel de devis et recommandations opérationnelles.",
                  features: [
                    "Audit du processus actuel",
                    "Cartographie des points de friction",
                    "Recommandations priorisées",
                    "Rapport livré en 5 jours ouvrés",
                  ],
                  cta: "Demander un diagnostic",
                  highlight: false,
                },
                {
                  name: "Sprint pilote",
                  price: "3 000 €",
                  period: "one-shot",
                  desc: "Mise en place rapide de l'outil sur vos vraies demandes de devis.",
                  features: [
                    "Inclut le diagnostic",
                    "Paramétrage de l'espace de travail",
                    "Import des 10 premières demandes",
                    "Formation de l'équipe (2h)",
                    "Support pendant 30 jours",
                  ],
                  cta: "Démarrer le sprint",
                  highlight: true,
                },
                {
                  name: "Abonnement",
                  price: "390 €",
                  period: "/ mois",
                  desc: "Accès continu à la plateforme avec mises à jour et support inclus.",
                  features: [
                    "Accès illimité à la plateforme",
                    "Mises à jour IA incluses",
                    "Support par email",
                    "Jusqu'à 5 utilisateurs",
                    "Exportation des données",
                  ],
                  cta: "Choisir l'abonnement",
                  highlight: false,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-lg border p-6 shadow-sm ${
                    plan.highlight
                      ? "border-[#1e3a5f] bg-white ring-2 ring-[#1e3a5f]"
                      : "border-[#e2e8f0] bg-white"
                  }`}
                >
                  {plan.highlight && (
                    <div className="text-xs font-semibold text-[#1e3a5f] bg-[#e2f0ff] rounded-full px-3 py-1 inline-block mb-3">
                      Recommandé
                    </div>
                  )}
                  <h3 className="font-bold text-[#0f172a] text-lg mb-1">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-3xl font-bold text-[#1e3a5f]">{plan.price}</span>
                    <span className="text-[#64748b] text-sm pb-1">{plan.period}</span>
                  </div>
                  <p className="text-sm text-[#64748b] mb-4 leading-relaxed">{plan.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-[#334155]">
                        <CheckCircle className="w-4 h-4 text-[#22c55e] mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/pricing"
                    className={`block text-center rounded-md font-medium text-sm h-9 leading-9 px-4 transition-colors ${
                      plan.highlight
                        ? "bg-[#1e3a5f] text-white hover:bg-[#162d4a]"
                        : "border border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#e2f0ff]"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                href="/pricing"
                className="text-sm text-[#1e3a5f] underline underline-offset-4 hover:no-underline"
              >
                Voir le détail des tarifs
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3a5f] mb-4">
                Questions fréquentes
              </h2>
            </div>
            <div className="divide-y divide-[#e2e8f0] border border-[#e2e8f0] rounded-lg overflow-hidden">
              {[
                {
                  q: "L'IA envoie-t-elle les emails automatiquement ?",
                  a: "Non. DevisIA Precision génère des brouillons que votre équipe lit, complète et valide avant tout envoi. Aucun email n'est jamais envoyé sans validation humaine.",
                },
                {
                  q: "L'outil peut-il lire des plans industriels (DXF, STEP, PDF techniques) ?",
                  a: "Actuellement, l'outil traite les descriptions textuelles et les PDF comportant du texte lisible. L'analyse de fichiers CAO (DXF, STEP, IGES) est dans la feuille de route. Vous pouvez joindre ces fichiers à la fiche pour référence manuelle.",
                },
                {
                  q: "Mes données techniques sont-elles confidentielles ?",
                  a: "Oui. Vos données sont stockées de manière sécurisée et ne sont jamais utilisées pour entraîner des modèles d'IA tiers. Nous vous déconseillons cependant d'importer des documents couverts par un accord de confidentialité strict sans avoir consulté nos conditions d'utilisation.",
                },
                {
                  q: "L'outil se connecte-t-il à notre ERP ou logiciel de devis existant ?",
                  a: "Pas encore nativement. Des intégrations avec les principaux ERP industriels (Sage, Divalto, etc.) sont prévues dans les prochaines versions. En attendant, l'export CSV et les données structurées facilitent le transfert manuel.",
                },
                {
                  q: "Pour quel type d'entreprise est-ce fait ?",
                  a: "DevisIA Precision est conçu pour les PME industrielles de 5 à 200 collaborateurs qui traitent des demandes de devis techniques régulières : usinage, tôlerie, mécanique de précision, sous-traitance industrielle.",
                },
              ].map((item, i) => (
                <details key={i} className="group bg-white">
                  <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none font-medium text-[#0f172a] text-sm hover:bg-[#f8fafc] transition-colors">
                    {item.q}
                    <ChevronDown className="w-4 h-4 text-[#64748b] flex-shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-4 text-sm text-[#475569] leading-relaxed">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#0f1e35] text-white py-20 px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Prêt à structurer votre flux de devis ?
            </h2>
            <p className="text-[#94a3b8] mb-8 leading-relaxed">
              Rejoignez les premières PME industrielles qui pilotent leurs demandes de devis avec
              l&apos;intelligence artificielle.
            </p>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-md bg-white text-[#1e3a5f] font-semibold h-11 px-8 text-base hover:bg-[#f1f5f9] transition-colors"
            >
              Demander une démo
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f1e35] text-[#64748b] border-t border-[#1e3a5f] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm">
            <span className="text-white font-semibold">DevisIA Precision</span>
            <span className="ml-2">© {new Date().getFullYear()} Tous droits réservés.</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/legal/privacy" className="hover:text-white transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/legal/terms" className="hover:text-white transition-colors">
              CGU
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
