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
      newsletter_sends: {
        Row: {
          recipients: number
          sent_at: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          recipients?: number
          sent_at?: string
          slug: string
        }
        Update: {
          recipients?: number
          sent_at?: string
          slug?: string
        }
        Relationships: []
      }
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
      rate_limits: {
        Row: {
          hits: number
          key: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          hits?: number
          key: string
          window_started_at?: string
        }
        Update: {
          hits?: number
          key?: string
          window_started_at?: string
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
      consume_rate_limit: {
        Args: { p_key: string; p_max_hits: number; p_window_seconds: number }
        Returns: boolean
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
