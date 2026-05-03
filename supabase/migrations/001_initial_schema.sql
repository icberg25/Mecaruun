-- DevisIA Precision – Initial Schema
-- Run this in Supabase SQL Editor

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================

CREATE OR REPLACE FUNCTION public.get_user_organization_id()
RETURNS uuid AS $$
  SELECT organization_id
  FROM public.organization_members
  WHERE user_id = auth.uid()
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ============================================================
-- TABLES
-- ============================================================

-- Organizations
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  industry TEXT,
  employees_range TEXT,
  main_rfq_email TEXT,
  monthly_rfq_volume TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Profiles (mirrors auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Organization members
CREATE TABLE IF NOT EXISTS public.organization_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'team_member' CHECK (role IN ('owner_admin', 'team_member', 'viewer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(organization_id, user_id)
);

-- Clients
CREATE TABLE IF NOT EXISTS public.clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  contact_name TEXT,
  contact_email TEXT,
  phone TEXT,
  industry TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RFQs (Requests for Quotation)
CREATE TABLE IF NOT EXISTS public.rfqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  client_name TEXT,
  contact_name TEXT,
  contact_email TEXT,
  project_reference TEXT,
  request_received_date DATE,
  expected_deadline DATE,
  part_description TEXT,
  material TEXT,
  quantity TEXT,
  technical_requirements TEXT,
  delivery_expectations TEXT,
  status TEXT NOT NULL DEFAULT 'Nouveau' CHECK (status IN (
    'Nouveau', 'À qualifier', 'Informations manquantes', 'En étude',
    'Devis envoyé', 'Relance à faire', 'Gagné', 'Perdu', 'Archivé'
  )),
  priority TEXT NOT NULL DEFAULT 'Normale' CHECK (priority IN ('Basse', 'Normale', 'Haute', 'Urgente')),
  estimated_value NUMERIC,
  confidence_score INTEGER CHECK (confidence_score BETWEEN 0 AND 100),
  missing_information JSONB NOT NULL DEFAULT '[]',
  risk_flags JSONB NOT NULL DEFAULT '[]',
  recommended_next_action TEXT,
  original_text TEXT,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RFQ documents
CREATE TABLE IF NOT EXISTS public.rfq_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  rfq_id UUID NOT NULL REFERENCES public.rfqs(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  extracted_text TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Quote drafts
CREATE TABLE IF NOT EXISTS public.quote_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  rfq_id UUID NOT NULL REFERENCES public.rfqs(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tasks
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  rfq_id UUID REFERENCES public.rfqs(id) ON DELETE SET NULL,
  client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  due_date DATE,
  owner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'À faire' CHECK (status IN ('À faire', 'En cours', 'Terminé', 'Annulé')),
  priority TEXT NOT NULL DEFAULT 'Normale' CHECK (priority IN ('Basse', 'Normale', 'Haute', 'Urgente')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Comments
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  rfq_id UUID NOT NULL REFERENCES public.rfqs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- AI runs log
CREATE TABLE IF NOT EXISTS public.ai_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  rfq_id UUID REFERENCES public.rfqs(id) ON DELETE SET NULL,
  model TEXT,
  input_text_preview TEXT,
  input_tokens INTEGER,
  output_tokens INTEGER,
  estimated_cost NUMERIC,
  status TEXT NOT NULL DEFAULT 'success',
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Audit logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Settings
CREATE TABLE IF NOT EXISTS public.settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  value JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(organization_id, key)
);

-- Demo requests (public form)
CREATE TABLE IF NOT EXISTS public.demo_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  company TEXT,
  email TEXT,
  phone TEXT,
  industry TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- AUTO-UPDATE updated_at
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at_organizations BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_updated_at_profiles BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_updated_at_clients BEFORE UPDATE ON public.clients FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_updated_at_rfqs BEFORE UPDATE ON public.rfqs FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_updated_at_quote_drafts BEFORE UPDATE ON public.quote_drafts FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_updated_at_tasks BEFORE UPDATE ON public.tasks FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_updated_at_settings BEFORE UPDATE ON public.settings FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rfqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rfq_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (id = auth.uid());

-- Organization members policies
CREATE POLICY "members_select_own" ON public.organization_members
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "members_insert_admin" ON public.organization_members
  FOR INSERT WITH CHECK (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.organization_members m
      WHERE m.organization_id = organization_members.organization_id
        AND m.user_id = auth.uid()
        AND m.role = 'owner_admin'
    )
  );

-- Organizations policies
CREATE POLICY "orgs_select_member" ON public.organizations
  FOR SELECT USING (
    id IN (
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "orgs_insert_any_auth" ON public.organizations
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "orgs_update_admin" ON public.organizations
  FOR UPDATE USING (
    id IN (
      SELECT organization_id FROM public.organization_members
      WHERE user_id = auth.uid() AND role = 'owner_admin'
    )
  );

-- Generic member-scoped policy generator for business tables
-- Clients
CREATE POLICY "clients_select" ON public.clients
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "clients_insert" ON public.clients
  FOR INSERT WITH CHECK (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role IN ('owner_admin', 'team_member')
    )
  );

CREATE POLICY "clients_update" ON public.clients
  FOR UPDATE USING (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role IN ('owner_admin', 'team_member')
    )
  );

CREATE POLICY "clients_delete" ON public.clients
  FOR DELETE USING (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role = 'owner_admin'
    )
  );

-- RFQs
CREATE POLICY "rfqs_select" ON public.rfqs
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "rfqs_insert" ON public.rfqs
  FOR INSERT WITH CHECK (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role IN ('owner_admin', 'team_member')
    )
  );

CREATE POLICY "rfqs_update" ON public.rfqs
  FOR UPDATE USING (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role IN ('owner_admin', 'team_member')
    )
  );

CREATE POLICY "rfqs_delete" ON public.rfqs
  FOR DELETE USING (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role = 'owner_admin'
    )
  );

-- RFQ documents
CREATE POLICY "rfq_docs_select" ON public.rfq_documents
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "rfq_docs_insert" ON public.rfq_documents
  FOR INSERT WITH CHECK (organization_id = public.get_user_organization_id());

-- Quote drafts
CREATE POLICY "quote_drafts_select" ON public.quote_drafts
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "quote_drafts_insert" ON public.quote_drafts
  FOR INSERT WITH CHECK (organization_id = public.get_user_organization_id());

CREATE POLICY "quote_drafts_update" ON public.quote_drafts
  FOR UPDATE USING (organization_id = public.get_user_organization_id());

-- Tasks
CREATE POLICY "tasks_select" ON public.tasks
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "tasks_insert" ON public.tasks
  FOR INSERT WITH CHECK (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role IN ('owner_admin', 'team_member')
    )
  );

CREATE POLICY "tasks_update" ON public.tasks
  FOR UPDATE USING (
    organization_id = public.get_user_organization_id() AND
    EXISTS (
      SELECT 1 FROM public.organization_members
      WHERE user_id = auth.uid() AND role IN ('owner_admin', 'team_member')
    )
  );

-- Comments
CREATE POLICY "comments_select" ON public.comments
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "comments_insert" ON public.comments
  FOR INSERT WITH CHECK (
    organization_id = public.get_user_organization_id() AND
    user_id = auth.uid()
  );

-- AI runs
CREATE POLICY "ai_runs_select" ON public.ai_runs
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "ai_runs_insert" ON public.ai_runs
  FOR INSERT WITH CHECK (
    organization_id = public.get_user_organization_id() AND
    user_id = auth.uid()
  );

-- Audit logs
CREATE POLICY "audit_logs_select" ON public.audit_logs
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "audit_logs_insert" ON public.audit_logs
  FOR INSERT WITH CHECK (organization_id = public.get_user_organization_id());

-- Settings
CREATE POLICY "settings_select" ON public.settings
  FOR SELECT USING (organization_id = public.get_user_organization_id());

CREATE POLICY "settings_insert" ON public.settings
  FOR INSERT WITH CHECK (organization_id = public.get_user_organization_id());

CREATE POLICY "settings_update" ON public.settings
  FOR UPDATE USING (organization_id = public.get_user_organization_id());

-- Demo requests (public insert, authenticated read)
CREATE POLICY "demo_requests_insert_public" ON public.demo_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "demo_requests_select_authenticated" ON public.demo_requests
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_organization_members_user ON public.organization_members(user_id);
CREATE INDEX IF NOT EXISTS idx_organization_members_org ON public.organization_members(organization_id);
CREATE INDEX IF NOT EXISTS idx_rfqs_org ON public.rfqs(organization_id);
CREATE INDEX IF NOT EXISTS idx_rfqs_status ON public.rfqs(status);
CREATE INDEX IF NOT EXISTS idx_rfqs_created_at ON public.rfqs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tasks_org ON public.tasks(organization_id);
CREATE INDEX IF NOT EXISTS idx_tasks_due ON public.tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_clients_org ON public.clients(organization_id);
CREATE INDEX IF NOT EXISTS idx_comments_rfq ON public.comments(rfq_id);
