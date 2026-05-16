export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          avatar_url: string | null;
          plan: string;
          generations_used: number;
          generations_limit: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name?: string | null;
          avatar_url?: string | null;
          plan?: string;
          generations_used?: number;
          generations_limit?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          avatar_url?: string | null;
          plan?: string;
          generations_used?: number;
          generations_limit?: number;
          updated_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          thumbnail: string | null;
          canvas_data: string;
          width: number;
          height: number;
          festival: string | null;
          industry: string | null;
          template_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          thumbnail?: string | null;
          canvas_data: string;
          width: number;
          height: number;
          festival?: string | null;
          industry?: string | null;
          template_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          thumbnail?: string | null;
          canvas_data?: string;
          festival?: string | null;
          industry?: string | null;
          updated_at?: string;
        };
      };
      templates: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          thumbnail: string;
          category: string;
          festival: string | null;
          industry: string | null;
          tags: string[];
          is_premium: boolean;
          is_trending: boolean;
          canvas_data: string | null;
          width: number;
          height: number;
          usage_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          thumbnail: string;
          category: string;
          festival?: string | null;
          industry?: string | null;
          tags?: string[];
          is_premium?: boolean;
          is_trending?: boolean;
          canvas_data?: string | null;
          width?: number;
          height?: number;
          usage_count?: number;
          created_at?: string;
        };
        Update: {
          title?: string;
          thumbnail?: string;
          is_trending?: boolean;
          usage_count?: number;
        };
      };
      brand_kits: {
        Row: {
          id: string;
          user_id: string;
          business_name: string;
          tagline: string | null;
          primary_color: string;
          secondary_color: string;
          accent_color: string;
          logo_url: string | null;
          font_heading: string;
          font_body: string;
          phone: string | null;
          email: string | null;
          address: string | null;
          website: string | null;
          instagram_handle: string | null;
          facebook_handle: string | null;
          whatsapp_number: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          business_name: string;
          tagline?: string | null;
          primary_color?: string;
          secondary_color?: string;
          accent_color?: string;
          logo_url?: string | null;
          font_heading?: string;
          font_body?: string;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          website?: string | null;
          instagram_handle?: string | null;
          facebook_handle?: string | null;
          whatsapp_number?: string | null;
          updated_at?: string;
        };
        Update: {
          business_name?: string;
          tagline?: string | null;
          primary_color?: string;
          secondary_color?: string;
          accent_color?: string;
          logo_url?: string | null;
          font_heading?: string;
          font_body?: string;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          website?: string | null;
          instagram_handle?: string | null;
          facebook_handle?: string | null;
          whatsapp_number?: string | null;
          updated_at?: string;
        };
      };
    };
  };
}
