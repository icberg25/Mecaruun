-- DevisIA Precision – Demo Seed Data
-- Run AFTER 001_initial_schema.sql
-- Note: This creates demo data for a test organization.
-- The demo user must be created in Supabase Auth first.

-- ============================================================
-- DEMO ORGANIZATION
-- ============================================================

DO $$
DECLARE
  demo_org_id UUID := '11111111-1111-1111-1111-111111111111';
  demo_user_id UUID := '22222222-2222-2222-2222-222222222222'; -- Replace with real auth user UUID
  client1_id UUID := gen_random_uuid();
  client2_id UUID := gen_random_uuid();
  client3_id UUID := gen_random_uuid();
  client4_id UUID := gen_random_uuid();
  client5_id UUID := gen_random_uuid();
BEGIN

-- Organization
INSERT INTO public.organizations (id, name, industry, employees_range, main_rfq_email, monthly_rfq_volume)
VALUES (
  demo_org_id,
  'Precision Demo Industrie',
  'Mécanique de précision',
  '21-50',
  'devis@precision-demo.fr',
  '20 à 50'
) ON CONFLICT (id) DO NOTHING;

-- Demo clients
INSERT INTO public.clients (id, organization_id, company_name, contact_name, contact_email, phone, industry, notes) VALUES
(client1_id, demo_org_id, 'HorloTech Components', 'Marie Favre', 'm.favre@horlotech.ch', '+41 32 456 78 90', 'Horlogerie', 'Client régulier, pièces micro-horlogerie, tolérances serrées'),
(client2_id, demo_org_id, 'MedPrecision SAS', 'Dr. Laurent Bauer', 'l.bauer@medprecision.fr', '+33 3 81 22 33 44', 'Medtech', 'Certifié ISO 13485, traçabilité renforcée requise'),
(client3_id, demo_org_id, 'MicroMeca Est', 'Pierre Jacquet', 'p.jacquet@micromeca.fr', '+33 3 81 55 66 77', 'Mécanique de précision', 'Sous-traitant régional, paiement à 60 jours'),
(client4_id, demo_org_id, 'AluForm Industrie', 'Jean-Pierre Marchand', 'jp.marchand@aluform.fr', '+33 3 84 11 22 33', 'Usinage aluminium', 'Grands volumes, demande des devis urgents fréquemment'),
(client5_id, demo_org_id, 'Protolab Santé', 'Sophie Renard', 's.renard@protolab.fr', '+33 3 81 88 99 00', 'Medtech', 'Prototypage rapide, petites séries, délais courts')
ON CONFLICT DO NOTHING;

-- Demo RFQs
INSERT INTO public.rfqs (
  id, organization_id, client_id, title, client_name, contact_name, contact_email,
  project_reference, request_received_date, expected_deadline,
  part_description, material, quantity, technical_requirements, delivery_expectations,
  status, priority, estimated_value, confidence_score,
  missing_information, risk_flags, recommended_next_action, original_text
) VALUES

-- RFQ 1: Usinage aluminium 7075
(gen_random_uuid(), demo_org_id, client4_id,
  'Demande usinage aluminium 7075',
  'AluForm Industrie', 'Jean-Pierre Marchand', 'jp.marchand@aluform.fr',
  'ALP-2024-031', '2024-05-10', '2024-06-30',
  'Bride de fixation rectangulaire avec trous de passage et lamage, 4 perçages Ø8 H7',
  'Aluminium 7075-T6',
  '50 pièces (série pilote)',
  'Tolérance ±0,05 mm sur alésages, état de surface Ra 1,6, anodisation dure 40µm',
  'Livraison franco Besançon, emballage individuel',
  'En étude', 'Haute',
  4500.00, 78,
  '["Plan 2D coté non fourni (uniquement description textuelle)", "Dimensions générales de la bride non précisées", "Épaisseur de la pièce non indiquée"]',
  '["Anodisation dure à sous-traiter", "Délai serré sans plan confirmé"]',
  'Demander le fichier STEP ou plan 2D coté avant étude de faisabilité',
  'Bonjour, nous aurions besoin d''une bride en alu 7075 pour notre ligne d''assemblage. 50 pièces pour le 30 juin. Anodisation dure requise. Merci de nous faire une offre. JP Marchand'),

-- RFQ 2: Tôlerie inox
(gen_random_uuid(), demo_org_id, client3_id,
  'Petite série tôlerie inox',
  'MicroMeca Est', 'Pierre Jacquet', 'p.jacquet@micromeca.fr',
  'MME-2024-087', '2024-05-12', '2024-07-15',
  'Capots de protection pliés en inox, ouvertures fraisées, 3 variantes géométriques',
  'Inox 304L épaisseur 1,5mm',
  '20 pièces par variante (60 pièces total)',
  'Pliage précision ±0,1°, perçages et découpes laser, dégraissage fin',
  NULL,
  'Informations manquantes', 'Normale',
  3200.00, 55,
  '["Plans des 3 variantes manquants", "Conditions de livraison non précisées", "Finition de surface non spécifiée (électropoli, brossé, brut ?)"]',
  '["Trois variantes simultanées : risque de confusion ou d''erreur de lot", "Aucune référence normative mentionnée"]',
  'Demander les plans des 3 variantes et préciser la finition souhaitée',
  'Suite à notre échange téléphonique, je vous confirme notre besoin en capots inox 304L 1.5mm. 3 variantes, 20 pièces chacune. Pierre Jacquet'),

-- RFQ 3: Micro-pièce horlogère
(gen_random_uuid(), demo_org_id, client1_id,
  'Micro-pièce horlogère – axe pivot',
  'HorloTech Components', 'Marie Favre', 'm.favre@horlotech.ch',
  'HTC-2024-156', '2024-05-14', '2024-06-15',
  'Axe pivot d''oscillateur, forme cylindrique étagée, épaulements précis',
  'Acier inox 316L traité',
  '500 pièces',
  'Tolérance dimensionnelle ±0,005 mm, rectification cylindrique, Rz < 0,4, contrôle 100%',
  'Livraison en boîtes antistatiques, expédition DHL Express',
  'À qualifier', 'Haute',
  8500.00, 82,
  '["Fichier de définition (plan 2D ou 3D) non joint à l''email", "Traitement thermique précisé verbalement mais pas dans le cahier des charges"]',
  '["Tolérance très serrée (±0,005) nécessitant rectification – vérifier capacité machine", "Contrôle 100% demandé : prévoir temps de contrôle dans le devis"]',
  'Confirmer réception du plan et évaluer faisabilité rectification Ø < 3mm',
  'Chère équipe, nous avons besoin d''axes pivots en 316L, 500 unités, tolérances très serrées comme d''habitude. Plan à suivre par mail séparé. Marie Favre, HorloTech'),

-- RFQ 4: Prototype support medtech
(gen_random_uuid(), demo_org_id, client2_id,
  'Prototype support médical – bras de maintien',
  'MedPrecision SAS', 'Dr. Laurent Bauer', 'l.bauer@medprecision.fr',
  'MPS-2024-042', '2024-05-15', '2024-06-05',
  'Bras de maintien articulé pour dispositif médical, 4 pièces usinées + assemblage',
  'Titane TA6V grade 23 (médical)',
  '2 prototypes complets (8 pièces usinées)',
  'Traçabilité matière obligatoire, conformité ISO 13485, état de surface Ra 0,8 sur zones fonctionnelles',
  'Conditionnement stérile non requis, livraison contre signature',
  'En étude', 'Urgente',
  12000.00, 68,
  '["Fichier STEP des 4 pièces non reçu (indiqué «envoyé séparément» mais non reçu)", "Définition des zones fonctionnelles à tracer non précisée sur le plan"]',
  '["Titane TA6V médical : approvisionnement avec certificat matière nécessaire", "Délai très court (3 semaines) pour prototypes titane", "Traçabilité ISO 13485 nécessite documentation supplémentaire"]',
  'Vérifier réception du fichier STEP et demander définition des zones fonctionnelles',
  'Bonjour, suite à notre réunion, voici la confirmation de commande prototype. Fichiers STEP envoyés en pièce jointe. Traçabilité ISO 13485 impérative. Dr. Bauer'),

-- RFQ 5: Demande urgente sans matière
(gen_random_uuid(), demo_org_id, client5_id,
  'Demande urgente sans matière précisée',
  'Protolab Santé', 'Sophie Renard', 's.renard@protolab.fr',
  NULL, '2024-05-16', '2024-05-28',
  'Pièce de structure pour prototype, géométrie complexe avec cavités internes',
  NULL,
  '1 prototype',
  NULL,
  'Livraison urgente le plus tôt possible',
  'Informations manquantes', 'Urgente',
  NULL, 28,
  '["Matière non précisée (critique pour faisabilité et devis)", "Plan ou fichier 3D absent", "Exigences techniques non définies", "Référence projet manquante", "Dimensions non communiquées"]',
  '["Demande très incomplète : impossible de chiffrer sans informations minimales", "Délai de 10 jours ouvrés irréaliste sans pièce définie", "Risque de malentendu sur la définition de la pièce"]',
  'Contacter Sophie Renard pour obtenir a minima la matière, le plan et les dimensions',
  'Bonjour, besoin urgent d''une pièce pour notre prototype. Vous pouvez faire ça pour la semaine prochaine ? Sophie')

ON CONFLICT DO NOTHING;

RAISE NOTICE 'Seed data inserted for organization: %', demo_org_id;

END $$;
