-- DevisIA Precision – Storage Setup
-- Run this in Supabase SQL Editor after 001_initial_schema.sql

-- Create private bucket for RFQ documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'rfq-documents',
  'rfq-documents',
  false,
  52428800, -- 50MB limit
  ARRAY['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: only org members can upload/read their org's files
-- File path format: organizations/{organization_id}/rfqs/{rfq_id}/{filename}

CREATE POLICY "rfq_docs_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'rfq-documents' AND
    auth.uid() IN (
      SELECT user_id FROM public.organization_members
      WHERE organization_id::text = (string_to_array(name, '/'))[2]
        AND role IN ('owner_admin', 'team_member')
    )
  );

CREATE POLICY "rfq_docs_read" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'rfq-documents' AND
    auth.uid() IN (
      SELECT user_id FROM public.organization_members
      WHERE organization_id::text = (string_to_array(name, '/'))[2]
    )
  );

CREATE POLICY "rfq_docs_delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'rfq-documents' AND
    auth.uid() IN (
      SELECT user_id FROM public.organization_members
      WHERE organization_id::text = (string_to_array(name, '/'))[2]
        AND role = 'owner_admin'
    )
  );
