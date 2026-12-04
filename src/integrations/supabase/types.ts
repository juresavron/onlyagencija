export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      activity_impressions: {
        Row: {
          created_at: string;
          creator_id: string;
          event: string;
          id: string;
          kind: string;
          ms_visible: number | null;
          site_id: string;
          visitor_id: string;
        };
        Insert: {
          created_at?: string;
          creator_id: string;
          event: string;
          id?: string;
          kind: string;
          ms_visible?: number | null;
          site_id: string;
          visitor_id?: string;
        };
        Update: {
          created_at?: string;
          creator_id?: string;
          event?: string;
          id?: string;
          kind?: string;
          ms_visible?: number | null;
          site_id?: string;
          visitor_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "activity_impressions_creator_id_fkey";
            columns: ["creator_id"];
            isOneToOne: false;
            referencedRelation: "creators";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "activity_impressions_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          created_at: string;
          id: string;
          label: string;
          site_id: string;
          sort_order: number;
        };
        Insert: {
          created_at?: string;
          id?: string;
          label: string;
          site_id: string;
          sort_order?: number;
        };
        Update: {
          created_at?: string;
          id?: string;
          label?: string;
          site_id?: string;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: "categories_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      contact_messages: {
        Row: {
          kind: string;
          submission: Json | null;
          workflow_status: string;
          internal_notes: string;
          assigned_to: string | null;
          follow_up_at: string | null;
          creator_id: string | null;

          created_at: string;
          email: string;
          id: string;
          message: string;
          messenger: string;
          name: string;
          read: boolean;
          site_id: string;
          subject: string;
        };
        Insert: {
          kind?: string;
          submission?: Json | null;
          workflow_status?: string;
          internal_notes?: string;
          assigned_to?: string | null;
          follow_up_at?: string | null;
          creator_id?: string | null;

          created_at?: string;
          email: string;
          id?: string;
          message: string;
          messenger?: string;
          name: string;
          read?: boolean;
          site_id: string;
          subject?: string;
        };
        Update: {
          kind?: string;
          submission?: Json | null;
          workflow_status?: string;
          internal_notes?: string;
          assigned_to?: string | null;
          follow_up_at?: string | null;
          creator_id?: string | null;

          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          messenger?: string;
          name?: string;
          read?: boolean;
          site_id?: string;
          subject?: string;
        };
        Relationships: [
          {
            foreignKeyName: "contact_messages_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      page_events: {
        Row: {
          city: string | null;
          country: string | null;
          country_name: string | null;
          created_at: string;
          event_id: string | null;
          id: string;
          is_preview: boolean;
          landing_path: string | null;
          page_type: string;
          path: string;
          referrer: string | null;
          site_id: string;
          source: string | null;
          user_agent: string | null;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          utm_term: string | null;
          visitor_id: string;
        };
        Insert: {
          city?: string | null;
          country?: string | null;
          country_name?: string | null;
          created_at?: string;
          event_id?: string | null;
          id?: string;
          is_preview?: boolean;
          landing_path?: string | null;
          page_type: string;
          path: string;
          referrer?: string | null;
          site_id: string;
          source?: string | null;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
          visitor_id?: string;
        };
        Update: {
          city?: string | null;
          country?: string | null;
          country_name?: string | null;
          created_at?: string;
          event_id?: string | null;
          id?: string;
          is_preview?: boolean;
          landing_path?: string | null;
          page_type?: string;
          path?: string;
          referrer?: string | null;
          site_id?: string;
          source?: string | null;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
          visitor_id?: string;
        };
        Relationships: [];
      };
      promo_orders: {
        Row: {
          creator_id: string | null;
          placement_url: string | null;
          starts_at: string | null;
          ends_at: string | null;
          fulfilment_notes: string;

          age: number | null;
          bio: string;
          buyer_type: string;
          categories: string[];
          city: string;
          cover_url: string;
          created_at: string;
          email: string;
          free_trial: boolean;
          handle: string;
          id: string;
          instagram: string;
          joined: string;
          languages: string[];
          likes: string;
          media_count: string;
          message: string;
          messenger: string;
          name: string;
          package: string;
          photo_url: string;
          posts: string;
          price_eur: number;
          price_usd: number | null;
          profile_name: string;
          site_id: string;
          status: string;
          subscribers: string;
          telegram: string;
          tiktok: string;
          twitter: string;
        };
        Insert: {
          creator_id?: string | null;
          placement_url?: string | null;
          starts_at?: string | null;
          ends_at?: string | null;
          fulfilment_notes?: string;

          age?: number | null;
          bio?: string;
          buyer_type: string;
          categories?: string[];
          city?: string;
          cover_url?: string;
          created_at?: string;
          email: string;
          free_trial?: boolean;
          handle: string;
          id?: string;
          instagram?: string;
          joined?: string;
          languages?: string[];
          likes?: string;
          media_count?: string;
          message?: string;
          messenger?: string;
          name: string;
          package: string;
          photo_url?: string;
          posts?: string;
          price_eur: number;
          price_usd?: number | null;
          profile_name?: string;
          site_id: string;
          status?: string;
          subscribers?: string;
          telegram?: string;
          tiktok?: string;
          twitter?: string;
        };
        Update: {
          creator_id?: string | null;
          placement_url?: string | null;
          starts_at?: string | null;
          ends_at?: string | null;
          fulfilment_notes?: string;

          age?: number | null;
          bio?: string;
          buyer_type?: string;
          categories?: string[];
          city?: string;
          cover_url?: string;
          created_at?: string;
          email?: string;
          free_trial?: boolean;
          handle?: string;
          id?: string;
          instagram?: string;
          joined?: string;
          languages?: string[];
          likes?: string;
          media_count?: string;
          message?: string;
          messenger?: string;
          name?: string;
          package?: string;
          photo_url?: string;
          posts?: string;
          price_eur?: number;
          price_usd?: number | null;
          profile_name?: string;
          site_id?: string;
          status?: string;
          subscribers?: string;
          telegram?: string;
          tiktok?: string;
          twitter?: string;
        };
        Relationships: [
          {
            foreignKeyName: "promo_orders_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      removal_requests: {
        Row: {
          creator_id: string | null;
          outcome: string | null;
          resolution_note: string | null;
          resolved_at: string | null;
          resolved_by: string | null;

          created_at: string;
          email: string;
          handled: boolean;
          id: string;
          kind: string;
          message: string;
          name: string;
          profile_url: string;
          site_id: string;
        };
        Insert: {
          creator_id?: string | null;
          outcome?: string | null;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;

          created_at?: string;
          email: string;
          handled?: boolean;
          id?: string;
          kind?: string;
          message?: string;
          name: string;
          profile_url: string;
          site_id: string;
        };
        Update: {
          creator_id?: string | null;
          outcome?: string | null;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;

          created_at?: string;
          email?: string;
          handled?: boolean;
          id?: string;
          kind?: string;
          message?: string;
          name?: string;
          profile_url?: string;
          site_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "removal_requests_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      creator_events: {
        Row: {
          assist: string | null;
          city: string | null;
          country: string | null;
          country_name: string | null;
          created_at: string;
          creator_id: string;
          event_id: string | null;
          event_type: string;
          id: string;
          is_preview: boolean;
          landing_path: string | null;
          link_type: string | null;
          placement: string | null;
          referrer: string | null;
          site_id: string;
          source: string | null;
          user_agent: string | null;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          utm_term: string | null;
          visitor_id: string;
        };
        Insert: {
          assist?: string | null;
          city?: string | null;
          country?: string | null;
          country_name?: string | null;
          created_at?: string;
          creator_id: string;
          event_id?: string | null;
          event_type: string;
          id?: string;
          is_preview?: boolean;
          landing_path?: string | null;
          link_type?: string | null;
          placement?: string | null;
          referrer?: string | null;
          site_id: string;
          source?: string | null;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
          visitor_id?: string;
        };
        Update: {
          assist?: string | null;
          city?: string | null;
          country?: string | null;
          country_name?: string | null;
          created_at?: string;
          creator_id?: string;
          event_id?: string | null;
          event_type?: string;
          id?: string;
          is_preview?: boolean;
          landing_path?: string | null;
          link_type?: string | null;
          placement?: string | null;
          referrer?: string | null;
          site_id?: string;
          source?: string | null;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
          visitor_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "creator_events_creator_id_fkey";
            columns: ["creator_id"];
            isOneToOne: false;
            referencedRelation: "creator_stats";
            referencedColumns: ["creator_id"];
          },
          {
            foreignKeyName: "creator_events_creator_id_fkey";
            columns: ["creator_id"];
            isOneToOne: false;
            referencedRelation: "creators";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "creator_events_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      creators: {
        Row: {
          age: number;
          bio: string;
          bio_long: string;
          categories: string[];
          city: string;
          city_slug: string;
          cover: string;
          created_at: string;
          description: string;
          free_trial: boolean;
          fact_evidence: Json;
          handle: string;
          id: string;
          image: string;
          instagram: string;
          is_managed: boolean;
          is_visible: boolean;
          joined: string;
          languages: string[];
          likes: string;
          media: number;
          name: string;
          posts: number;
          price: number;
          price_full: number | null;
          profile_url: string;
          response_time: string;
          site_id: string;
          slug: string;
          subs_recent: number;
          subs_recent_at: string | null;
          subscribers: string;
          telegram: string;
          tiktok: string;
          trending: boolean;
          updated_at: string;
          verified: boolean;
        };
        Insert: {
          age?: number;
          bio?: string;
          bio_long?: string;
          categories?: string[];
          city?: string;
          city_slug?: string;
          cover?: string;
          created_at?: string;
          description?: string;
          free_trial?: boolean;
          fact_evidence?: Json;
          handle?: string;
          id?: string;
          image?: string;
          instagram?: string;
          is_managed?: boolean;
          is_visible?: boolean;
          joined?: string;
          languages?: string[];
          likes?: string;
          media?: number;
          name: string;
          posts?: number;
          price?: number;
          price_full?: number | null;
          profile_url?: string;
          response_time?: string;
          site_id: string;
          slug: string;
          subs_recent?: number;
          subs_recent_at?: string | null;
          subscribers?: string;
          telegram?: string;
          tiktok?: string;
          trending?: boolean;
          updated_at?: string;
          verified?: boolean;
        };
        Update: {
          age?: number;
          bio?: string;
          bio_long?: string;
          categories?: string[];
          city?: string;
          city_slug?: string;
          cover?: string;
          created_at?: string;
          description?: string;
          free_trial?: boolean;
          fact_evidence?: Json;
          handle?: string;
          id?: string;
          image?: string;
          instagram?: string;
          is_managed?: boolean;
          is_visible?: boolean;
          joined?: string;
          languages?: string[];
          likes?: string;
          media?: number;
          name?: string;
          posts?: number;
          price?: number;
          price_full?: number | null;
          profile_url?: string;
          response_time?: string;
          site_id?: string;
          slug?: string;
          subs_recent?: number;
          subs_recent_at?: string | null;
          subscribers?: string;
          telegram?: string;
          tiktok?: string;
          trending?: boolean;
          updated_at?: string;
          verified?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: "creators_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      import_candidates: {
        Row: {
          id: string;
          source: string;
          source_run_id: string | null;
          source_dataset_id: string | null;
          external_key: string;
          handle: string | null;
          name: string | null;
          profile_url: string | null;
          avatar_url: string | null;
          bio: string | null;
          location_raw: string | null;
          instagram: string | null;
          tiktok: string | null;
          twitter: string | null;
          fansly: string | null;
          subscribers_raw: string | null;
          likes_raw: string | null;
          likes_count: number | null;
          subscribers_count: number | null;
          price: number | null;
          raw: Json;
          status: string;
          target_site_id: string | null;
          created_creator_id: string | null;
          review_note: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          source?: string;
          source_run_id?: string | null;
          source_dataset_id?: string | null;
          external_key?: string;
          handle?: string | null;
          name?: string | null;
          profile_url?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          location_raw?: string | null;
          instagram?: string | null;
          tiktok?: string | null;
          twitter?: string | null;
          fansly?: string | null;
          subscribers_raw?: string | null;
          likes_raw?: string | null;
          likes_count?: number | null;
          subscribers_count?: number | null;
          price?: number | null;
          raw?: Json;
          status?: string;
          target_site_id?: string | null;
          created_creator_id?: string | null;
          review_note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          source?: string;
          source_run_id?: string | null;
          source_dataset_id?: string | null;
          external_key?: string;
          handle?: string | null;
          name?: string | null;
          profile_url?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          location_raw?: string | null;
          instagram?: string | null;
          tiktok?: string | null;
          twitter?: string | null;
          fansly?: string | null;
          subscribers_raw?: string | null;
          likes_raw?: string | null;
          likes_count?: number | null;
          subscribers_count?: number | null;
          price?: number | null;
          raw?: Json;
          status?: string;
          target_site_id?: string | null;
          created_creator_id?: string | null;
          review_note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      import_sources: {
        Row: {
          id: string;
          site_id: string;
          label: string;
          search_mode: string;
          keywords: string[];
          max_results: number;
          require_instagram: boolean;
          free_only: boolean;
          min_subscribers: number | null;
          max_subscribers: number | null;
          max_likes: number | null;
          sort_by: string;
          sort_order: string;
          frequency: string;
          enabled: boolean;
          last_run_at: string | null;
          last_status: string | null;
          last_inserted: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          site_id?: string;
          label?: string;
          search_mode?: string;
          keywords?: string[];
          max_results?: number;
          require_instagram?: boolean;
          free_only?: boolean;
          min_subscribers?: number | null;
          max_subscribers?: number | null;
          max_likes?: number | null;
          sort_by?: string;
          sort_order?: string;
          frequency?: string;
          enabled?: boolean;
          last_run_at?: string | null;
          last_status?: string | null;
          last_inserted?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          site_id?: string;
          label?: string;
          search_mode?: string;
          keywords?: string[];
          max_results?: number;
          require_instagram?: boolean;
          free_only?: boolean;
          min_subscribers?: number | null;
          max_subscribers?: number | null;
          max_likes?: number | null;
          sort_by?: string;
          sort_order?: string;
          frequency?: string;
          enabled?: boolean;
          last_run_at?: string | null;
          last_status?: string | null;
          last_inserted?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      languages: {
        Row: {
          code: string;
          created_at: string;
          id: string;
          label: string;
          sort_order: number;
        };
        Insert: {
          code: string;
          created_at?: string;
          id?: string;
          label: string;
          sort_order?: number;
        };
        Update: {
          code?: string;
          created_at?: string;
          id?: string;
          label?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      sitemap_meta: {
        Row: {
          last_refreshed_at: string | null;
          last_url_count: number | null;
          site_id: string;
        };
        Insert: {
          last_refreshed_at?: string | null;
          last_url_count?: number | null;
          site_id: string;
        };
        Update: {
          last_refreshed_at?: string | null;
          last_url_count?: number | null;
          site_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sitemap_meta_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: true;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      sitemap_pings: {
        Row: {
          created_at: string;
          engine: string;
          error: string | null;
          id: string;
          site_id: string;
          status_code: number | null;
          url_count: number;
        };
        Insert: {
          created_at?: string;
          engine: string;
          error?: string | null;
          id?: string;
          site_id: string;
          status_code?: number | null;
          url_count?: number;
        };
        Update: {
          created_at?: string;
          engine?: string;
          error?: string | null;
          id?: string;
          site_id?: string;
          status_code?: number | null;
          url_count?: number;
        };
        Relationships: [
          {
            foreignKeyName: "sitemap_pings_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
      sites: {
        Row: {
          created_at: string;
          domain: string;
          id: string;
          is_live: boolean;
          name: string;
        };
        Insert: {
          created_at?: string;
          domain: string;
          id: string;
          is_live?: boolean;
          name: string;
        };
        Update: {
          created_at?: string;
          domain?: string;
          id?: string;
          is_live?: boolean;
          name?: string;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      import_candidates_review: {
        Row: {
          id: string;
          source: string;
          source_run_id: string | null;
          source_dataset_id: string | null;
          external_key: string;
          handle: string | null;
          name: string | null;
          profile_url: string | null;
          avatar_url: string | null;
          bio: string | null;
          location_raw: string | null;
          instagram: string | null;
          tiktok: string | null;
          twitter: string | null;
          fansly: string | null;
          subscribers_raw: string | null;
          likes_raw: string | null;
          likes_count: number | null;
          subscribers_count: number | null;
          price: number | null;
          raw: Json;
          status: string;
          target_site_id: string | null;
          created_creator_id: string | null;
          review_note: string | null;
          created_at: string;
          updated_at: string;
          collides_with_creator_id: string | null;
          collides_with_site_id: string | null;
          collides_with_name: string | null;
        };
        Relationships: [];
      };
      creator_stats: {
        Row: {
          clicks_instagram: number | null;
          clicks_onlyfans: number | null;
          clicks_tiktok: number | null;
          clicks_total: number | null;
          creator_id: string | null;
          site_id: string | null;
          unique_views: number | null;
          views: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "creators_site_id_fkey";
            columns: ["site_id"];
            isOneToOne: false;
            referencedRelation: "sites";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Functions: {
      admin_creator_inventory: {
        Args: {
          _site_id: string | null;
          _query: string;
          _filter: string;
          _sort: string;
          _direction: string;
          _page: number;
        };
        Returns: Json;
      };
      get_weekly_creator_profiles: {
        Args: { p_site_id: string; p_week_start?: string };
        Returns: {
          week_start: string;
          published_at: string;
          slug: string;
          name: string;
          handle: string;
          recorded_likes: number | null;
        }[];
      };
      managed_copy_audit: {
        Args: Record<string, never>;
        Returns: {
          handle: string;
          field: string;
          sites: string[];
          duplicate_count: number;
          sample: string;
        }[];
      };
      live_activity: {
        Args: { p_site_id: string };
        Returns: {
          kind: string;
          slug: string;
          name: string;
          image: string;
          profile_url: string | null;
          handle: string | null;
          country: string | null;
          minutes_ago: number | null;
          total: number | null;
          price: number | null;
          free_trial: boolean | null;
          verified: boolean | null;
        }[];
      };
      analytics_countries: {
        Args: {
          _creator_id?: string;
          _from: string;
          _hide_preview?: boolean;
          _limit?: number;
          _site_id?: string;
          _to: string;
        };
        Returns: {
          country: string;
          country_name: string;
          rest_count: number;
          views: number;
        }[];
      };
      analytics_link_breakdown: {
        Args: {
          _creator_id?: string;
          _from: string;
          _hide_preview?: boolean;
          _site_id?: string;
          _to: string;
        };
        Returns: {
          clicks: number;
          link_type: string;
        }[];
      };
      analytics_sources: {
        Args: {
          _creator_id?: string;
          _from: string;
          _hide_preview?: boolean;
          _limit?: number;
          _site_id?: string;
          _to: string;
        };
        Returns: {
          source: string;
          unique_views: number;
          views: number;
        }[];
      };
      analytics_summary: {
        Args: {
          _creator_id?: string;
          _from: string;
          _hide_preview?: boolean;
          _site_id?: string;
          _to: string;
        };
        Returns: {
          clicks: number;
          clicks_ig: number;
          clicks_of: number;
          clicks_tt: number;
          unique_views: number;
          views: number;
        }[];
      };
      analytics_timeseries: {
        Args: {
          _creator_id?: string;
          _from: string;
          _granularity?: string;
          _hide_preview?: boolean;
          _site_id?: string;
          _to: string;
          _tz?: string;
        };
        Returns: {
          bucket_ts: string;
          clicks: number;
          views: number;
        }[];
      };
      analytics_top_creators: {
        Args: {
          _from: string;
          _hide_preview?: boolean;
          _limit?: number;
          _site_id?: string;
          _to: string;
        };
        Returns: {
          clicks: number;
          creator_id: string;
          ctr: number;
          image: string;
          name: string;
          slug: string;
          unique_views: number;
          views: number;
        }[];
      };
      assert_admin: { Args: never; Returns: undefined };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin" | "moderator" | "user";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const;
