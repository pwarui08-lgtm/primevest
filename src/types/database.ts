export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          phone: string;
          terms_accepted_at: string;
          terms_version: string;
          email_verified_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          first_name: string;
          last_name: string;
          phone: string;
          terms_accepted_at: string;
          terms_version: string;
          email_verified_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          first_name?: string;
          last_name?: string;
          phone?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      investment_products: {
        Row: {
          id: string;
          slug: string;
          name: string;
          product_type: string | null;
          short_description: string | null;
          description: string | null;
          risk_summary: string | null;
          liquidity_terms: string | null;
          minimum_investment_minor: number | null;
          maximum_investment_minor: number | null;
          duration_days: number | null;
          fees_and_charges: string | null;
          eligibility_requirements: string | null;
          terms_and_conditions: string | null;
          return_methodology: string | null;
          status: "draft" | "published" | "archived";
          approval_reference: string | null;
          approved_by: string | null;
          approved_at: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          product_type?: string | null;
          short_description?: string | null;
          description?: string | null;
          risk_summary?: string | null;
          liquidity_terms?: string | null;
          minimum_investment_minor?: number | null;
          maximum_investment_minor?: number | null;
          duration_days?: number | null;
          fees_and_charges?: string | null;
          eligibility_requirements?: string | null;
          terms_and_conditions?: string | null;
          return_methodology?: string | null;
          status?: "draft" | "published" | "archived";
          approval_reference?: string | null;
          approved_by?: string | null;
          approved_at?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          name?: string;
          product_type?: string | null;
          short_description?: string | null;
          description?: string | null;
          risk_summary?: string | null;
          liquidity_terms?: string | null;
          minimum_investment_minor?: number | null;
          maximum_investment_minor?: number | null;
          duration_days?: number | null;
          fees_and_charges?: string | null;
          eligibility_requirements?: string | null;
          terms_and_conditions?: string | null;
          return_methodology?: string | null;
          status?: "draft" | "published" | "archived";
          approval_reference?: string | null;
          approved_by?: string | null;
          approved_at?: string | null;
          created_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      product_admins: {
        Row: {
          user_id: string;
          granted_at: string;
          granted_by: string | null;
        };
        Insert: {
          user_id: string;
          granted_at?: string;
          granted_by?: string | null;
        };
        Update: {
          user_id?: string;
          granted_at?: string;
          granted_by?: string | null;
        };
        Relationships: [];
      };
      investment_product_audit: {
        Row: {
          id: number;
          product_id: string;
          actor_id: string | null;
          action: "INSERT" | "UPDATE";
          old_record: Json | null;
          new_record: Json | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          product_id: string;
          actor_id?: string | null;
          action: "INSERT" | "UPDATE";
          old_record?: Json | null;
          new_record?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          product_id?: string;
          actor_id?: string | null;
          action?: "INSERT" | "UPDATE";
          old_record?: Json | null;
          new_record?: Json | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_product_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
