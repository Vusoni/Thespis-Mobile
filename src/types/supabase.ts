/**
 * Supabase generated types — placeholder until `pnpm gen:types` runs against
 * the linked project. Once the schema is deployed, regenerate with:
 *   pnpm gen:types
 */

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type Database = {
  public: {
    Tables: {
      cities: {
        Row: {
          id: string;
          slug: string;
          name_pl: string;
          name_en: string | null;
          country_code: string;
          timezone: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name_pl: string;
          name_en?: string | null;
          country_code: string;
          timezone: string;
        };
        Update: Partial<Database['public']['Tables']['cities']['Insert']>;
        Relationships: [];
      };
      venues: {
        Row: {
          id: string;
          city_id: string;
          slug: string;
          name: string;
          address: string | null;
          lat: number | null;
          lng: number | null;
          website_url: string | null;
          image_url: string | null;
        };
        Insert: Omit<Database['public']['Tables']['venues']['Row'], 'id'> & { id?: string };
        Update: Partial<Database['public']['Tables']['venues']['Insert']>;
        Relationships: [];
      };
      shows: {
        Row: {
          id: string;
          venue_id: string;
          slug: string;
          title_pl: string;
          title_en: string | null;
          synopsis_pl: string | null;
          director: string | null;
          cast: string[] | null;
          genre: string[] | null;
          duration_min: number | null;
          language: string;
          surtitles: string[] | null;
          age_rating: string | null;
          image_url: string | null;
          hero_blurhash: string | null;
          external_ticket_url: string | null;
          external_info_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['shows']['Row'],
          'id' | 'created_at' | 'updated_at'
        > & { id?: string; created_at?: string; updated_at?: string };
        Update: Partial<Database['public']['Tables']['shows']['Insert']>;
        Relationships: [];
      };
      performances: {
        Row: {
          id: string;
          show_id: string;
          starts_at: string;
          price_min_pln: number | null;
          price_max_pln: number | null;
          sold_out: boolean;
          external_url: string | null;
        };
        Insert: Omit<Database['public']['Tables']['performances']['Row'], 'id' | 'sold_out'> & {
          id?: string;
          sold_out?: boolean;
        };
        Update: Partial<Database['public']['Tables']['performances']['Insert']>;
        Relationships: [];
      };
      editorial_picks: {
        Row: {
          id: string;
          show_id: string;
          city_id: string;
          week_start: string;
          pitch_pl: string;
          for_you_if_pl: string | null;
          critic_blurbs: Json | null;
          sort_order: number;
          published_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['editorial_picks']['Row'],
          'id' | 'published_at' | 'sort_order'
        > & { id?: string; published_at?: string; sort_order?: number };
        Update: Partial<Database['public']['Tables']['editorial_picks']['Insert']>;
        Relationships: [];
      };
      users: {
        Row: {
          id: string;
          display_name: string | null;
          city_id: string | null;
          genres_liked: string[] | null;
          onboarded_at: string | null;
          push_token: string | null;
          locale: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
        Relationships: [];
      };
      user_show_status: {
        Row: {
          user_id: string;
          show_id: string;
          status: 'want' | 'seen';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['user_show_status']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['user_show_status']['Insert']>;
        Relationships: [];
      };
      user_show_logs: {
        Row: {
          id: string;
          user_id: string;
          show_id: string;
          performance_id: string | null;
          rating: number;
          note: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['user_show_logs']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['user_show_logs']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
