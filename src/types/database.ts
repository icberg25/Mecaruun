export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  __InternalSupabase: {
    PostgrestVersion: "12";
  };
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string;
          name: string;
          industry: string | null;
          employees_range: string | null;
          main_rfq_email: string | null;
          monthly_rfq_volume: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          industry?: string | null;
          employees_range?: string | null;
          main_rfq_email?: string | null;
          monthly_rfq_volume?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          industry?: string | null;
          employees_range?: string | null;
          main_rfq_email?: string | null;
          monthly_rfq_volume?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string | null;
          email?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      organization_members: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string;
          role: "owner_admin" | "team_member" | "viewer";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          user_id: string;
          role?: "owner_admin" | "team_member" | "viewer";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          role?: "owner_admin" | "team_member" | "viewer";
          updated_at?: string;
        };
        Relationships: [];
      };
      clients: {
        Row: {
          id: string;
          organization_id: string;
          company_name: string;
          contact_name: string | null;
          contact_email: string | null;
          phone: string | null;
          industry: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          company_name: string;
          contact_name?: string | null;
          contact_email?: string | null;
          phone?: string | null;
          industry?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          company_name?: string;
          contact_name?: string | null;
          contact_email?: string | null;
          phone?: string | null;
          industry?: string | null;
          notes?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      rfqs: {
        Row: {
          id: string;
          organization_id: string;
          client_id: string | null;
          title: string;
          client_name: string | null;
          contact_name: string | null;
          contact_email: string | null;
          project_reference: string | null;
          request_received_date: string | null;
          expected_deadline: string | null;
          part_description: string | null;
          material: string | null;
          quantity: string | null;
          technical_requirements: string | null;
          delivery_expectations: string | null;
          status: string;
          priority: string;
          estimated_value: number | null;
          confidence_score: number | null;
          missing_information: Json;
          risk_flags: Json;
          recommended_next_action: string | null;
          original_text: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          client_id?: string | null;
          title: string;
          client_name?: string | null;
          contact_name?: string | null;
          contact_email?: string | null;
          project_reference?: string | null;
          request_received_date?: string | null;
          expected_deadline?: string | null;
          part_description?: string | null;
          material?: string | null;
          quantity?: string | null;
          technical_requirements?: string | null;
          delivery_expectations?: string | null;
          status?: string;
          priority?: string;
          estimated_value?: number | null;
          confidence_score?: number | null;
          missing_information?: Json;
          risk_flags?: Json;
          recommended_next_action?: string | null;
          original_text?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          client_id?: string | null;
          title?: string;
          client_name?: string | null;
          contact_name?: string | null;
          contact_email?: string | null;
          project_reference?: string | null;
          request_received_date?: string | null;
          expected_deadline?: string | null;
          part_description?: string | null;
          material?: string | null;
          quantity?: string | null;
          technical_requirements?: string | null;
          delivery_expectations?: string | null;
          status?: string;
          priority?: string;
          estimated_value?: number | null;
          confidence_score?: number | null;
          missing_information?: Json;
          risk_flags?: Json;
          recommended_next_action?: string | null;
          original_text?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      rfq_documents: {
        Row: {
          id: string;
          organization_id: string;
          rfq_id: string;
          file_name: string;
          file_path: string;
          file_type: string | null;
          file_size: number | null;
          extracted_text: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          rfq_id: string;
          file_name: string;
          file_path: string;
          file_type?: string | null;
          file_size?: number | null;
          extracted_text?: string | null;
          created_at?: string;
        };
        Update: {
          extracted_text?: string | null;
        };
        Relationships: [];
      };
      quote_drafts: {
        Row: {
          id: string;
          organization_id: string;
          rfq_id: string;
          subject: string;
          body: string;
          version: number;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          rfq_id: string;
          subject: string;
          body: string;
          version?: number;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          subject?: string;
          body?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      tasks: {
        Row: {
          id: string;
          organization_id: string;
          rfq_id: string | null;
          client_id: string | null;
          title: string;
          description: string | null;
          due_date: string | null;
          owner_id: string | null;
          status: string;
          priority: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          rfq_id?: string | null;
          client_id?: string | null;
          title: string;
          description?: string | null;
          due_date?: string | null;
          owner_id?: string | null;
          status?: string;
          priority?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          due_date?: string | null;
          owner_id?: string | null;
          status?: string;
          priority?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      comments: {
        Row: {
          id: string;
          organization_id: string;
          rfq_id: string;
          user_id: string;
          body: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          rfq_id: string;
          user_id: string;
          body: string;
          created_at?: string;
        };
        Update: {
          body?: string;
        };
        Relationships: [];
      };
      ai_runs: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string;
          rfq_id: string | null;
          model: string | null;
          input_text_preview: string | null;
          input_tokens: number | null;
          output_tokens: number | null;
          estimated_cost: number | null;
          status: string;
          error_message: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          user_id: string;
          rfq_id?: string | null;
          model?: string | null;
          input_text_preview?: string | null;
          input_tokens?: number | null;
          output_tokens?: number | null;
          estimated_cost?: number | null;
          status?: string;
          error_message?: string | null;
          created_at?: string;
        };
        Update: {
          status?: string;
          error_message?: string | null;
        };
        Relationships: [];
      };
      audit_logs: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string | null;
          action: string;
          entity_type: string | null;
          entity_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          user_id?: string | null;
          action: string;
          entity_type?: string | null;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      settings: {
        Row: {
          id: string;
          organization_id: string;
          key: string;
          value: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          key: string;
          value: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          value?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      demo_requests: {
        Row: {
          id: string;
          name: string | null;
          company: string | null;
          email: string | null;
          phone: string | null;
          industry: string | null;
          message: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name?: string | null;
          company?: string | null;
          email?: string | null;
          phone?: string | null;
          industry?: string | null;
          message?: string | null;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

// Convenience types
export type Organization = Database["public"]["Tables"]["organizations"]["Row"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type OrganizationMember = Database["public"]["Tables"]["organization_members"]["Row"];
export type Client = Database["public"]["Tables"]["clients"]["Row"];
export type RFQ = Database["public"]["Tables"]["rfqs"]["Row"];
export type RFQDocument = Database["public"]["Tables"]["rfq_documents"]["Row"];
export type QuoteDraft = Database["public"]["Tables"]["quote_drafts"]["Row"];
export type Task = Database["public"]["Tables"]["tasks"]["Row"];
export type Comment = Database["public"]["Tables"]["comments"]["Row"];
export type AiRun = Database["public"]["Tables"]["ai_runs"]["Row"];
export type AuditLog = Database["public"]["Tables"]["audit_logs"]["Row"];
export type Setting = Database["public"]["Tables"]["settings"]["Row"];
export type DemoRequest = Database["public"]["Tables"]["demo_requests"]["Row"];

export const RFQ_STATUSES = [
  "Nouveau",
  "À qualifier",
  "Informations manquantes",
  "En étude",
  "Devis envoyé",
  "Relance à faire",
  "Gagné",
  "Perdu",
  "Archivé",
] as const;

export const RFQ_PRIORITIES = ["Basse", "Normale", "Haute", "Urgente"] as const;

export const TASK_STATUSES = ["À faire", "En cours", "Terminé", "Annulé"] as const;

export const TASK_PRIORITIES = ["Basse", "Normale", "Haute", "Urgente"] as const;

export const USER_ROLES = ["owner_admin", "team_member", "viewer"] as const;
