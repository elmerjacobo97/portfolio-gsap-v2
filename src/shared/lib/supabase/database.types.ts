// Generated from the Supabase project schema. Regenerate after every migration
// instead of editing by hand.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.2'
  }
  public: {
    Tables: {
      newsletter_subscribers: {
        Row: {
          confirm_token: string
          confirmed_at: string | null
          created_at: string
          email: string
          id: string
          locale: string
          status: string
          unsubscribe_token: string
        }
        ComputedFields: never
        Insert: {
          confirm_token?: string
          confirmed_at?: string | null
          created_at?: string
          email: string
          id?: string
          locale: string
          status?: string
          unsubscribe_token?: string
        }
        Update: {
          confirm_token?: string
          confirmed_at?: string | null
          created_at?: string
          email?: string
          id?: string
          locale?: string
          status?: string
          unsubscribe_token?: string
        }
        Relationships: []
      }
      post_reactions: {
        Row: {
          count: number
          reaction: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          reaction: string
          slug: string
        }
        Update: {
          count?: number
          reaction?: string
          slug?: string
        }
        Relationships: []
      }
      post_stats: {
        Row: {
          slug: string
          views: number
        }
        ComputedFields: never
        Insert: {
          slug: string
          views?: number
        }
        Update: {
          slug?: string
          views?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      adjust_post_reaction: {
        Args: { p_delta: number; p_reaction: string; p_slug: string }
        Returns: number
      }
      increment_post_view: { Args: { p_slug: string }; Returns: number }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
