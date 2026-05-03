import { AlertTriangle, FileText, Sparkles, Copy, Shield, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sections = [
  {
    icon: FileText,
    title: "Comment créer une demande de devis",
    content: [
      "Allez dans \"Demandes de devis\" → \"Nouvelle demande\".",
      "Option 1 – Coller un texte : collez l'email ou le texte reçu, cliquez sur \"Extraire avec l'IA\". L'IA remplit automatiquement les champs.",
      "Option 2 – Formulaire manuel : remplissez directement les champs titre, client, pièce, matière, quantité, délai.",
      "Vérifiez et complétez les informations, puis cliquez sur \"Enregistrer la demande\".",
    ],
  },
  {
    icon: Sparkles,
    title: "Comment fonctionne l'extraction IA",
    content: [
      "L'IA analyse le texte de votre demande de devis et tente d'en extraire les informations structurées.",
      "Elle identifie : le client, la pièce, la matière, la quantité, les exigences techniques, le délai.",
      "Elle signale les informations manquantes et les signaux de risque.",
      "Elle génère un score de confiance (0–100) indiquant la fiabilité de l'extraction.",
      "⚠ L'IA peut se tromper. Vérifiez TOUJOURS les informations techniques avant d'enregistrer.",
    ],
  },
  {
    icon: Copy,
    title: "Comment copier un brouillon d'email",
    content: [
      "Ouvrez une demande de devis.",
      "Dans la section \"Brouillon de réponse\", cliquez sur \"Générer un brouillon\".",
      "Lisez le brouillon, modifiez-le si nécessaire avec le bouton \"Modifier\".",
      "Cliquez sur \"Copier l'email\" pour copier l'objet et le corps du message.",
      "Collez-le dans votre messagerie habituelle et envoyez depuis votre propre boîte mail.",
      "⚠ Aucun email n'est envoyé automatiquement en V1.",
    ],
  },
  {
    icon: Shield,
    title: "Données confidentielles – Ce qu'il ne faut pas faire",
    content: [
      "Ne saisissez pas de plans industriels ou de fichiers CAO confidentiels dans le système.",
      "Évitez de coller des emails contenant des données personnelles sensibles non nécessaires.",
      "N'importez pas de documents couverts par un NDA sans accord interne préalable.",
      "Consultez votre responsable avant de téléverser tout document classifié ou sensible.",
      "En cas de doute, remplissez les champs manuellement plutôt que de coller le document entier.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Limitations du MVP",
    content: [
      "Pas d'envoi automatique d'emails (tout passe par copier-coller dans votre messagerie).",
      "Pas d'analyse de plans CAO, fichiers STEP ou DXF.",
      "Pas d'OCR avancé sur images ou PDF scannés (le texte selectionnable est extrait).",
      "Pas de connexion ERP ou d'outil de gestion externe.",
      "Pas de facturation ou devis chiffrés automatiques.",
      "L'IA ne garantit pas l'exactitude des données techniques extraites.",
    ],
  },
  {
    icon: BarChart3,
    title: "Validation terrain recommandée",
    content: [
      "1. Importez 10 anciennes demandes de devis anonymisées.",
      "2. Comparez le temps de traitement avant et après utilisation de l'outil.",
      "3. Mesurez les informations manquantes détectées automatiquement.",
      "4. Évaluez la qualité des brouillons générés.",
      "5. Décidez si l'outil mérite un pilote payant pour votre équipe.",
    ],
  },
];

export default function HelpPage() {
  return (
    <div className="p-6 max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Aide</h1>
        <p className="text-sm text-gray-500 mt-1">Guide d&apos;utilisation de DevisIA Precision.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>DevisIA Precision V1</strong> — Outil de structuration et de suivi des demandes de devis industrielles.
          Toutes les actions importantes restent sous contrôle humain.
        </p>
      </div>

      <div className="grid gap-4">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-3">
                <div className="bg-[#e2f0ff] rounded-lg p-2">
                  <section.icon className="h-4 w-4 text-[#1e3a5f]" />
                </div>
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {section.content.map((item, i) => (
                  <li key={i} className={`text-sm ${item.startsWith("⚠") ? "text-amber-700 font-medium" : "text-gray-700"}`}>
                    {!item.match(/^\d+\./) && !item.startsWith("⚠") && <span className="text-gray-300 mr-2">•</span>}
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-amber-800">Rappels importants</p>
              <ul className="text-sm text-amber-700 space-y-1 list-disc list-inside">
                <li>L&apos;IA peut se tromper. Vérifiez toujours les informations techniques.</li>
                <li>Ne transmettez pas de données confidentielles sans accord interne.</li>
                <li>L&apos;outil ne remplace pas l&apos;expertise technique de l&apos;atelier.</li>
                <li>Aucun email n&apos;est envoyé automatiquement en V1.</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
