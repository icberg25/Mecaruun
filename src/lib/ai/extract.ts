export interface RFQExtraction {
  client_name: string;
  contact_name: string;
  contact_email: string;
  project_reference: string;
  part_description: string;
  material: string;
  quantity: string;
  technical_requirements: string;
  deadline: string;
  missing_information: string[];
  risk_flags: string[];
  recommended_next_action: string;
  reply_email_subject: string;
  reply_email_draft: string;
  confidence_score: number;
}

const MOCK_EXTRACTION: RFQExtraction = {
  client_name: "AluForm Industrie",
  contact_name: "Jean-Pierre Marchand",
  contact_email: "jp.marchand@aluform-industrie.fr",
  project_reference: "ALP-2024-031",
  part_description: "Pièce usinée aluminium, bride de fixation rectangulaire avec trous de passage et lamage",
  material: "Aluminium 7075-T6",
  quantity: "50 pièces (série pilote)",
  technical_requirements: "Tolérance ±0,05 mm sur les alésages, état de surface Ra 1,6, traitement anodisation dure",
  deadline: "2024-06-30",
  missing_information: [
    "Plan technique ou fichier STEP non fourni",
    "Dimensions générales de la pièce non précisées",
    "Conditions de livraison et adresse non indiquées",
  ],
  risk_flags: [
    "Délai serré sans plan confirmé",
    "Traitement de surface (anodisation) à sous-traiter",
  ],
  recommended_next_action: "Demander le fichier STEP ou plan 2D avant étude de faisabilité",
  reply_email_subject: "Re : Demande de devis ALP-2024-031 – Bride aluminium 7075",
  reply_email_draft: `Madame, Monsieur,

Nous vous remercions pour votre demande de devis référencée ALP-2024-031 concernant une bride de fixation en aluminium 7075-T6 (50 pièces).

Nous avons bien pris note de vos exigences techniques : tolérance ±0,05 mm sur les alésages, état de surface Ra 1,6 et traitement anodisation dure.

Afin de pouvoir établir un chiffrage précis et confirmer la faisabilité dans les délais souhaités, nous aurions besoin des éléments suivants :
• Fichier STEP ou plan 2D coté de la pièce
• Dimensions générales (longueur × largeur × hauteur)
• Adresse de livraison et conditions souhaitées

Dès réception de ces informations, nous vous ferons parvenir notre offre dans les meilleurs délais.

Restant à votre disposition pour tout renseignement complémentaire,

Cordialement,
[Votre nom]
[Votre société]`,
  confidence_score: 72,
};

function parseLLMJson(raw: string): RFQExtraction {
  const jsonMatch = raw.match(/```json\n?([\s\S]*?)\n?```/) || raw.match(/(\{[\s\S]*\})/);
  const jsonStr = jsonMatch ? jsonMatch[1] : raw;
  const parsed = JSON.parse(jsonStr);

  return {
    client_name: parsed.client_name ?? "non précisé",
    contact_name: parsed.contact_name ?? "non précisé",
    contact_email: parsed.contact_email ?? "non précisé",
    project_reference: parsed.project_reference ?? "non précisé",
    part_description: parsed.part_description ?? "non précisé",
    material: parsed.material ?? "non précisé",
    quantity: parsed.quantity ?? "non précisé",
    technical_requirements: parsed.technical_requirements ?? "non précisé",
    deadline: parsed.deadline ?? "non précisé",
    missing_information: Array.isArray(parsed.missing_information) ? parsed.missing_information : [],
    risk_flags: Array.isArray(parsed.risk_flags) ? parsed.risk_flags : [],
    recommended_next_action: parsed.recommended_next_action ?? "",
    reply_email_subject: parsed.reply_email_subject ?? "",
    reply_email_draft: parsed.reply_email_draft ?? "",
    confidence_score: typeof parsed.confidence_score === "number" ? parsed.confidence_score : 50,
  };
}

const SYSTEM_PROMPT = `Tu es un assistant spécialisé en demandes de devis industrielles pour PME françaises.
Ton rôle est d'extraire les informations structurées d'une demande de devis et de générer un brouillon de réponse professionnel.

Règles strictes :
- Ne jamais inventer de données techniques (dimensions, matières, tolérances)
- Si une information est absente, écrire "non précisé"
- Toujours lister les informations manquantes
- Toujours signaler les risques (délai serré, plan manquant, spécification ambiguë)
- Rédiger en français, ton professionnel et concis
- Ne jamais envoyer d'email automatiquement
- Toujours permettre la validation humaine

Réponds uniquement en JSON valide, sans texte avant ou après.`;

export async function extractRFQ(text: string): Promise<RFQExtraction> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    await new Promise((r) => setTimeout(r, 800));
    return { ...MOCK_EXTRACTION };
  }

  const { default: OpenAI } = await import("openai");
  const openai = new OpenAI({ apiKey });

  const prompt = `Analyse cette demande de devis industrielle et extrais les informations structurées.

DEMANDE :
${text}

Réponds en JSON avec exactement ce format :
{
  "client_name": "",
  "contact_name": "",
  "contact_email": "",
  "project_reference": "",
  "part_description": "",
  "material": "",
  "quantity": "",
  "technical_requirements": "",
  "deadline": "",
  "missing_information": [],
  "risk_flags": [],
  "recommended_next_action": "",
  "reply_email_subject": "",
  "reply_email_draft": "",
  "confidence_score": 0
}`;

  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    temperature: 0.1,
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content ?? "{}";
  return parseLLMJson(content);
}

export async function generateReplyDraft(rfq: {
  title: string;
  client_name?: string | null;
  contact_name?: string | null;
  part_description?: string | null;
  material?: string | null;
  quantity?: string | null;
  technical_requirements?: string | null;
  expected_deadline?: string | null;
  missing_information?: string[];
}): Promise<{ subject: string; body: string }> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    await new Promise((r) => setTimeout(r, 600));
    return {
      subject: `Re : Demande de devis – ${rfq.title}`,
      body: `Madame, Monsieur,

Nous vous remercions pour votre demande de devis concernant : ${rfq.part_description ?? rfq.title}.

${rfq.missing_information && rfq.missing_information.length > 0
  ? `Afin de pouvoir établir notre offre, nous aurions besoin des informations complémentaires suivantes :\n${rfq.missing_information.map((m) => `• ${m}`).join("\n")}\n`
  : "Nous avons bien noté l'ensemble de vos exigences.\n"}
Nous reviendrons vers vous avec notre offre dans les meilleurs délais.

Restant à votre disposition,

Cordialement,
[Votre nom]
[Votre société]`,
    };
  }

  const { default: OpenAI } = await import("openai");
  const openai = new OpenAI({ apiKey });

  const context = `
Demande : ${rfq.title}
Client : ${rfq.client_name ?? "non précisé"}
Contact : ${rfq.contact_name ?? "non précisé"}
Pièce : ${rfq.part_description ?? "non précisée"}
Matière : ${rfq.material ?? "non précisée"}
Quantité : ${rfq.quantity ?? "non précisée"}
Exigences techniques : ${rfq.technical_requirements ?? "non précisées"}
Délai souhaité : ${rfq.expected_deadline ?? "non précisé"}
Informations manquantes : ${rfq.missing_information?.join(", ") ?? "aucune"}
`;

  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "Tu rédiges des emails de réponse professionnels pour des PME industrielles françaises. Ton email doit être sobre, professionnel et structuré : formule de politesse, accusé de réception, synthèse de la demande, liste des informations manquantes si nécessaire, prochaine étape, formule de clôture. Réponds en JSON : { \"subject\": \"...\", \"body\": \"...\" }",
      },
      { role: "user", content: `Rédige une réponse email pour cette demande de devis :\n${context}` },
    ],
    temperature: 0.3,
    response_format: { type: "json_object" },
  });

  const parsed = JSON.parse(response.choices[0]?.message?.content ?? "{}");
  return {
    subject: parsed.subject ?? `Re : Demande de devis – ${rfq.title}`,
    body: parsed.body ?? "",
  };
}
