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
          product_type: string;
          description: string;
          risk_summary: string;
          liquidity_terms: string;
          status: "draft" | "published" | "archived";
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          product_type: string;
          description: string;
          risk_summary: string;
          liquidity_terms: string;
          status?: "draft" | "published" | "archived";
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          name?: string;
          product_type?: string;
          description?: string;
          risk_summary?: string;
          liquidity_terms?: string;
          status?: "draft" | "published" | "archived";
          created_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
