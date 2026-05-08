export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      cities: {
        Row: {
          country_code: string
          id: string
          name_en: string | null
          name_pl: string
          slug: string
          timezone: string
        }
        Insert: {
          country_code: string
          id?: string
          name_en?: string | null
          name_pl: string
          slug: string
          timezone: string
        }
        Update: {
          country_code?: string
          id?: string
          name_en?: string | null
          name_pl?: string
          slug?: string
          timezone?: string
        }
        Relationships: []
      }
      editorial_picks: {
        Row: {
          city_id: string
          critic_blurbs: Json | null
          for_you_if_pl: string | null
          id: string
          pitch_pl: string
          published_at: string
          show_id: string
          sort_order: number
          week_start: string
        }
        Insert: {
          city_id: string
          critic_blurbs?: Json | null
          for_you_if_pl?: string | null
          id?: string
          pitch_pl: string
          published_at?: string
          show_id: string
          sort_order?: number
          week_start: string
        }
        Update: {
          city_id?: string
          critic_blurbs?: Json | null
          for_you_if_pl?: string | null
          id?: string
          pitch_pl?: string
          published_at?: string
          show_id?: string
          sort_order?: number
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "editorial_picks_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "editorial_picks_show_id_fkey"
            columns: ["show_id"]
            isOneToOne: false
            referencedRelation: "shows"
            referencedColumns: ["id"]
          },
        ]
      }
      performances: {
        Row: {
          external_url: string | null
          id: string
          price_max_pln: number | null
          price_min_pln: number | null
          show_id: string
          sold_out: boolean
          starts_at: string
        }
        Insert: {
          external_url?: string | null
          id?: string
          price_max_pln?: number | null
          price_min_pln?: number | null
          show_id: string
          sold_out?: boolean
          starts_at: string
        }
        Update: {
          external_url?: string | null
          id?: string
          price_max_pln?: number | null
          price_min_pln?: number | null
          show_id?: string
          sold_out?: boolean
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "performances_show_id_fkey"
            columns: ["show_id"]
            isOneToOne: false
            referencedRelation: "shows"
            referencedColumns: ["id"]
          },
        ]
      }
      show_genres: {
        Row: {
          slug: string
        }
        Insert: {
          slug: string
        }
        Update: {
          slug?: string
        }
        Relationships: []
      }
      shows: {
        Row: {
          age_rating: string | null
          cast_members: string[] | null
          created_at: string
          director: string | null
          duration_min: number | null
          external_info_url: string | null
          external_ticket_url: string | null
          genre: string[]
          hero_blurhash: string | null
          id: string
          image_url: string | null
          language: string
          slug: string
          surtitles: string[] | null
          synopsis_pl: string | null
          title_en: string | null
          title_pl: string
          updated_at: string
          venue_id: string
        }
        Insert: {
          age_rating?: string | null
          cast_members?: string[] | null
          created_at?: string
          director?: string | null
          duration_min?: number | null
          external_info_url?: string | null
          external_ticket_url?: string | null
          genre?: string[]
          hero_blurhash?: string | null
          id?: string
          image_url?: string | null
          language?: string
          slug: string
          surtitles?: string[] | null
          synopsis_pl?: string | null
          title_en?: string | null
          title_pl: string
          updated_at?: string
          venue_id: string
        }
        Update: {
          age_rating?: string | null
          cast_members?: string[] | null
          created_at?: string
          director?: string | null
          duration_min?: number | null
          external_info_url?: string | null
          external_ticket_url?: string | null
          genre?: string[]
          hero_blurhash?: string | null
          id?: string
          image_url?: string | null
          language?: string
          slug?: string
          surtitles?: string[] | null
          synopsis_pl?: string | null
          title_en?: string | null
          title_pl?: string
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shows_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      user_show_logs: {
        Row: {
          created_at: string
          id: string
          note: string | null
          performance_id: string | null
          rating: number
          show_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          performance_id?: string | null
          rating: number
          show_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          performance_id?: string | null
          rating?: number
          show_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_show_logs_performance_id_fkey"
            columns: ["performance_id"]
            isOneToOne: false
            referencedRelation: "performances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_show_logs_show_id_fkey"
            columns: ["show_id"]
            isOneToOne: false
            referencedRelation: "shows"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_show_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_show_status: {
        Row: {
          created_at: string
          show_id: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          show_id: string
          status: string
          user_id: string
        }
        Update: {
          created_at?: string
          show_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_show_status_show_id_fkey"
            columns: ["show_id"]
            isOneToOne: false
            referencedRelation: "shows"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_show_status_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          city_id: string | null
          created_at: string
          display_name: string | null
          genres_liked: string[] | null
          id: string
          locale: string
          onboarded_at: string | null
          push_token: string | null
        }
        Insert: {
          city_id?: string | null
          created_at?: string
          display_name?: string | null
          genres_liked?: string[] | null
          id: string
          locale?: string
          onboarded_at?: string | null
          push_token?: string | null
        }
        Update: {
          city_id?: string | null
          created_at?: string
          display_name?: string | null
          genres_liked?: string[] | null
          id?: string
          locale?: string
          onboarded_at?: string | null
          push_token?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          address: string | null
          city_id: string
          id: string
          image_url: string | null
          lat: number | null
          lng: number | null
          name: string
          slug: string
          website_url: string | null
        }
        Insert: {
          address?: string | null
          city_id: string
          id?: string
          image_url?: string | null
          lat?: number | null
          lng?: number | null
          name: string
          slug: string
          website_url?: string | null
        }
        Update: {
          address?: string | null
          city_id?: string
          id?: string
          image_url?: string | null
          lat?: number | null
          lng?: number | null
          name?: string
          slug?: string
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "venues_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
