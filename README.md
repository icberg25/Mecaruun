# DevisIA Precision

**Le copilote IA des PME industrielles pour transformer les demandes de devis reçues par email ou PDF en fiches structurées, brouillons de réponse et relances claires.**

Développé pour les PME industrielles de Bourgogne-Franche-Comté et au-delà.

---

## Présentation

DevisIA Precision est un SaaS B2B français qui aide les petites entreprises industrielles (usinage, mécanique de précision, tôlerie, horlogerie, medtech…) à :

1. Capturer et structurer les demandes de devis entrantes
2. Détecter automatiquement les informations manquantes
3. Générer des brouillons de réponse professionnels en français
4. Suivre le pipeline de devis et les relances
5. Centraliser l'historique clients et commercial

---

## Stack technique

| Composant | Technologie |
|-----------|-------------|
| Framework | Next.js 15 (App Router) |
| Langage | TypeScript strict |
| UI | Tailwind CSS + shadcn/ui (Radix UI) |
| Backend/Auth/DB | Supabase (PostgreSQL + Auth + Storage) |
| IA | OpenAI API (GPT-4o-mini par défaut) |
| Déploiement | Vercel compatible |

---

## Prérequis

- Node.js 18+
- Compte Supabase (gratuit)
- Compte Vercel (optionnel, pour le déploiement)
- Clé API OpenAI (optionnel – mode démo disponible sans)

---

## Installation locale

```bash
# 1. Cloner le dépôt
git clone <repo-url>
cd Mecaruun

# 2. Installer les dépendances
npm install

# 3. Copier et remplir les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos valeurs Supabase et OpenAI

# 4. Lancer en développement
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000).

---

## Variables d'environnement

| Variable | Obligatoire | Description |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | URL de votre projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Clé anonyme Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | ❌ | Clé service (non exposée côté client) |
| `OPENAI_API_KEY` | ❌ | Clé API OpenAI (sans : mode mock) |
| `OPENAI_MODEL` | ❌ | Modèle OpenAI (défaut : `gpt-4o-mini`) |
| `NEXT_PUBLIC_APP_URL` | ❌ | URL publique de l'app |

> ⚠️ Ne jamais exposer `SUPABASE_SERVICE_ROLE_KEY` côté client.

---

## Configuration Supabase

### 1. Créer un projet

1. Aller sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Copier l'URL et la clé anon dans `.env.local`

### 2. Exécuter les migrations SQL

Dans le **SQL Editor** de Supabase, exécuter dans cet ordre :

```sql
-- Étape 1 : Schéma principal et RLS
-- Contenu de : supabase/migrations/001_initial_schema.sql

-- Étape 2 : Stockage fichiers
-- Contenu de : supabase/migrations/002_storage.sql
```

### 3. Données de démonstration (optionnel)

```sql
-- Contenu de : supabase/seed.sql
-- Note : modifier le demo_user_id avec un vrai UUID d'utilisateur Supabase
```

### 4. Configurer l'authentification

Dans Supabase → Authentication → URL Configuration :
- **Site URL** : `http://localhost:3000` (dev) ou votre URL de production
- **Redirect URLs** : `http://localhost:3000/auth/callback`

---

## Structure du projet

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── pricing/                    # Page tarifs
│   ├── demo/                       # Demande de démo
│   ├── contact/                    # Contact
│   ├── legal/                      # CGU + Confidentialité
│   ├── auth/
│   │   ├── login/                  # Connexion
│   │   ├── signup/                 # Inscription
│   │   ├── onboarding/             # Configuration organisation
│   │   └── callback/               # OAuth callback Supabase
│   ├── app/                        # Pages protégées (auth requise)
│   │   ├── dashboard/              # Tableau de bord
│   │   ├── rfqs/                   # Liste + nouvelle demande + détail
│   │   ├── clients/                # Gestion clients
│   │   ├── tasks/                  # Tâches et relances
│   │   ├── settings/               # Paramètres organisation
│   │   └── help/                   # Aide
│   └── api/
│       ├── extract/                # Extraction IA (POST)
│       ├── draft/                  # Génération brouillon email (POST)
│       ├── onboarding/             # Création organisation (POST)
│       └── demo/                   # Demande de démo (POST)
├── components/
│   ├── ui/                         # Composants UI (Button, Card, Input…)
│   └── layout/                     # Sidebar, TopBar
├── lib/
│   ├── ai/extract.ts               # Service extraction IA + mock
│   ├── supabase/                   # Clients Supabase (client/server/middleware)
│   └── utils.ts                    # Fonctions utilitaires
└── types/
    └── database.ts                 # Types TypeScript générés
supabase/
├── migrations/
│   ├── 001_initial_schema.sql      # Schéma + RLS
│   └── 002_storage.sql             # Bucket storage
└── seed.sql                        # Données de démonstration
```

---

## Mode démo sans OpenAI

Si `OPENAI_API_KEY` est absent ou vide, l'application fonctionne en **mode mock** :

- L'extraction IA retourne des données de démonstration réalistes
- La génération de brouillon d'email produit un template de base
- Une légère pause simule le temps de traitement IA
- Le mode mock est indiqué dans les paramètres

Ce mode permet de démontrer l'outil à des clients potentiels sans coût d'API.

---

## Déploiement sur Vercel

```bash
# 1. Pousser sur GitHub
git push origin main

# 2. Importer le projet sur Vercel
# vercel.com → New Project → importer depuis GitHub

# 3. Configurer les variables d'environnement dans Vercel
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY
# OPENAI_API_KEY (optionnel)

# 4. Déployer
```

Dans Supabase, mettre à jour les URLs d'authentification avec votre domaine Vercel.

---

## Sécurité et RLS

Toutes les tables métier sont protégées par Row Level Security (RLS) Supabase :

- **Isolation par organisation** : chaque utilisateur ne voit que les données de son organisation
- **Rôles** : `owner_admin` (accès complet), `team_member` (lecture/écriture), `viewer` (lecture seule)
- **Stockage privé** : les documents uploadés sont dans un bucket privé, accessible uniquement aux membres de l'organisation
- **Aucune donnée exposée publiquement** : les pages publiques ne font aucune requête aux tables métier

---

## Limitations MVP (V1)

- Pas d'envoi automatique d'email (tout passe par copier-coller)
- Pas d'analyse de plans CAO/STEP/DXF
- Pas d'OCR avancé sur images ou PDF scannés
- Pas d'intégration ERP
- Pas de gestion des rôles depuis l'interface (base de données uniquement)
- Pas de facturation (Stripe non intégré)
- Pas de multi-langue

---

## Flux de test recommandé

1. Créer un compte sur `/auth/signup`
2. Configurer l'organisation sur `/auth/onboarding`
3. Aller sur `/app/rfqs/new`
4. Coller un email de demande de devis → cliquer "Extraire avec l'IA"
5. Vérifier les champs extraits → Enregistrer
6. Ouvrir la demande → Générer un brouillon de réponse
7. Copier le brouillon → Envoyer depuis votre messagerie

---

## Prochaines étapes recommandées

- [ ] Interface de gestion des membres d'équipe
- [ ] Notifications par email (Resend) pour les relances
- [ ] Filtres avancés et export CSV des demandes
- [ ] Tableau de bord analytique (PostHog)
- [ ] OCR pour PDF scannés (Textract ou équivalent)
- [ ] Templates de réponse personnalisables
- [ ] Intégration webhooks email (Resend Inbound / IMAP)
- [ ] Facturation (Stripe)
- [ ] Application mobile (React Native)

---

## Avertissements

> L'IA peut se tromper. Vérifiez toujours les informations techniques.
> Ne transmettez pas de données confidentielles sans accord interne.
> L'outil ne remplace pas l'expertise technique de l'atelier.
> Aucun email n'est envoyé automatiquement en V1.
