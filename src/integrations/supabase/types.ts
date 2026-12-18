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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      demandes_xp: {
        Row: {
          cout_xp: number
          created_at: string
          id: string
          justification: string | null
          libelle: string
          personnage_id: string
          reponse_orga: string | null
          statut: Database["public"]["Enums"]["demande_statut"]
          traite_par: string | null
          type_demande: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cout_xp?: number
          created_at?: string
          id?: string
          justification?: string | null
          libelle: string
          personnage_id: string
          reponse_orga?: string | null
          statut?: Database["public"]["Enums"]["demande_statut"]
          traite_par?: string | null
          type_demande: string
          updated_at?: string
        }
        Update: {
          cout_xp?: number
          created_at?: string
          id?: string
          justification?: string | null
          libelle?: string
          personnage_id?: string
          reponse_orga?: string | null
          statut?: Database["public"]["Enums"]["demande_statut"]
          traite_par?: string | null
          type_demande?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demandes_xp_personnage_id_fkey"
            columns: ["personnage_id"]
            isOneToOne: false
            referencedRelation: "personnages"
            referencedColumns: ["id"]
          },
        ]
      }
      especes_speciales: {
        Row: {
          attaques: NonNullable<Json>
          competences_gratuites: string[]
          competences_interdites: string[]
          created_at: string
          cree_par: string | null
          cree_par_email: string | null
          deleted_at: string | null
          description: string | null
          description_en: string | null
          description_nl: string | null
          id: string
          nom: string
          nom_en: string | null
          nom_nl: string | null
          pa_naturelle: number | null
          pv_par_localisation: number | null
          resistances: NonNullable<Json>
          sensibilites: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attaques?: NonNullable<Json>
          competences_gratuites?: string[]
          competences_interdites?: string[]
          created_at?: string
          cree_par?: string | null
          cree_par_email?: string | null
          deleted_at?: string | null
          description?: string | null
          description_en?: string | null
          description_nl?: string | null
          id?: string
          nom: string
          nom_en?: string | null
          nom_nl?: string | null
          pa_naturelle?: number | null
          pv_par_localisation?: number | null
          resistances?: NonNullable<Json>
          sensibilites?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          attaques?: NonNullable<Json>
          competences_gratuites?: string[]
          competences_interdites?: string[]
          created_at?: string
          cree_par?: string | null
          cree_par_email?: string | null
          deleted_at?: string | null
          description?: string | null
          description_en?: string | null
          description_nl?: string | null
          id?: string
          nom?: string
          nom_en?: string | null
          nom_nl?: string | null
          pa_naturelle?: number | null
          pv_par_localisation?: number | null
          resistances?: NonNullable<Json>
          sensibilites?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      evenement_participations: {
        Row: {
          created_at: string
          evenement_id: string
          id: string
          personnage_id: string
          present: boolean
          updated_at: string
          xp_attribuee: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evenement_id: string
          id?: string
          personnage_id: string
          present?: boolean
          updated_at?: string
          xp_attribuee?: boolean
        }
        Update: {
          created_at?: string
          evenement_id?: string
          id?: string
          personnage_id?: string
          present?: boolean
          updated_at?: string
          xp_attribuee?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "evenement_participations_evenement_id_fkey"
            columns: ["evenement_id"]
            isOneToOne: false
            referencedRelation: "evenements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evenement_participations_personnage_id_fkey"
            columns: ["personnage_id"]
            isOneToOne: false
            referencedRelation: "personnages"
            referencedColumns: ["id"]
          },
        ]
      }
      evenements: {
        Row: {
          compte_rendu: string | null
          created_at: string
          date_debut: string
          date_fin: string | null
          description: string | null
          description_en: string | null
          description_nl: string | null
          id: string
          lieu: string | null
          nom: string
          nom_en: string | null
          nom_nl: string | null
          notes_orga: string | null
          statut: Database["public"]["Enums"]["evenement_statut"]
          updated_at: string
          xp_attribuee: number
        }
        ComputedFields: never
        Insert: {
          compte_rendu?: string | null
          created_at?: string
          date_debut: string
          date_fin?: string | null
          description?: string | null
          description_en?: string | null
          description_nl?: string | null
          id?: string
          lieu?: string | null
          nom: string
          nom_en?: string | null
          nom_nl?: string | null
          notes_orga?: string | null
          statut?: Database["public"]["Enums"]["evenement_statut"]
          updated_at?: string
          xp_attribuee?: number
        }
        Update: {
          compte_rendu?: string | null
          created_at?: string
          date_debut?: string
          date_fin?: string | null
          description?: string | null
          description_en?: string | null
          description_nl?: string | null
          id?: string
          lieu?: string | null
          nom?: string
          nom_en?: string | null
          nom_nl?: string | null
          notes_orga?: string | null
          statut?: Database["public"]["Enums"]["evenement_statut"]
          updated_at?: string
          xp_attribuee?: number
        }
        Relationships: []
      }
      factions: {
        Row: {
          background: string | null
          batiment: string | null
          contact_email: string
          created_at: string | null
          date_creation: string | null
          description_courte: string | null
          id: string
          marque_collective: string | null
          marque_collective_detail: string | null
          marques_depensees: number
          marques_disponibles: number
          marques_total: number
          nom: string
          origines: string[]
          propriete_terrienne: string | null
          statut: string | null
          titres: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          background?: string | null
          batiment?: string | null
          contact_email: string
          created_at?: string | null
          date_creation?: string | null
          description_courte?: string | null
          id?: string
          marque_collective?: string | null
          marque_collective_detail?: string | null
          marques_depensees?: number
          marques_disponibles?: number
          marques_total?: number
          nom: string
          origines?: string[]
          propriete_terrienne?: string | null
          statut?: string | null
          titres?: string[] | null
          updated_at?: string | null
        }
        Update: {
          background?: string | null
          batiment?: string | null
          contact_email?: string
          created_at?: string | null
          date_creation?: string | null
          description_courte?: string | null
          id?: string
          marque_collective?: string | null
          marque_collective_detail?: string | null
          marques_depensees?: number
          marques_disponibles?: number
          marques_total?: number
          nom?: string
          origines?: string[]
          propriete_terrienne?: string | null
          statut?: string | null
          titres?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      fiches_speciales: {
        Row: {
          created_at: string
          cree_par: string | null
          cree_par_email: string | null
          data: NonNullable<Json>
          deleted_at: string | null
          espece: string
          espece_speciale_id: string | null
          id: string
          langue: string
          nom: string
          statut: string
          type_fiche: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cree_par?: string | null
          cree_par_email?: string | null
          data?: NonNullable<Json>
          deleted_at?: string | null
          espece?: string
          espece_speciale_id?: string | null
          id?: string
          langue?: string
          nom?: string
          statut?: string
          type_fiche?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cree_par?: string | null
          cree_par_email?: string | null
          data?: NonNullable<Json>
          deleted_at?: string | null
          espece?: string
          espece_speciale_id?: string | null
          id?: string
          langue?: string
          nom?: string
          statut?: string
          type_fiche?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fiches_speciales_espece_speciale_id_fkey"
            columns: ["espece_speciale_id"]
            isOneToOne: false
            referencedRelation: "especes_speciales"
            referencedColumns: ["id"]
          },
        ]
      }
      personnage_evolutions: {
        Row: {
          auteur: string | null
          created_at: string
          description: string
          id: string
          personnage_id: string
          type_evolution: string
          valeur: number | null
        }
        ComputedFields: never
        Insert: {
          auteur?: string | null
          created_at?: string
          description: string
          id?: string
          personnage_id: string
          type_evolution: string
          valeur?: number | null
        }
        Update: {
          auteur?: string | null
          created_at?: string
          description?: string
          id?: string
          personnage_id?: string
          type_evolution?: string
          valeur?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "personnage_evolutions_personnage_id_fkey"
            columns: ["personnage_id"]
            isOneToOne: false
            referencedRelation: "personnages"
            referencedColumns: ["id"]
          },
        ]
      }
      personnages: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          deleted_at: string | null
          deleted_by: string | null
          email: string
          espece: string
          faction: string | null
          id: string
          nom: string
          notes_orga: string | null
          prenom: string
          statut: Database["public"]["Enums"]["personnage_statut"]
          updated_at: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data: NonNullable<Json>
          deleted_at?: string | null
          deleted_by?: string | null
          email: string
          espece: string
          faction?: string | null
          id?: string
          nom: string
          notes_orga?: string | null
          prenom: string
          statut?: Database["public"]["Enums"]["personnage_statut"]
          updated_at?: string
          xp?: number
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string
          espece?: string
          faction?: string | null
          id?: string
          nom?: string
          notes_orga?: string | null
          prenom?: string
          statut?: Database["public"]["Enums"]["personnage_statut"]
          updated_at?: string
          xp?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      evenements_notes_orga: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          notes_orga: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_faction_manager: { Args: { _faction: string }; Returns: boolean }
      is_orga: { Args: { _user_id: string }; Returns: boolean }
      liste_factions_publiques: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          marque_collective: string
          marque_collective_detail: string
          nom: string
          origines: string[]
          statut: string
          titres: string[]
        }[]
      }
      mettre_fiche_corbeille: { Args: { _id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "orga" | "user"
      demande_statut: "en_attente" | "approuvee" | "refusee"
      evenement_statut: "a_venir" | "en_cours" | "termine" | "annule"
      personnage_statut: "brouillon" | "soumis" | "valide" | "archive"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "orga", "user"],
      demande_statut: ["en_attente", "approuvee", "refusee"],
      evenement_statut: ["a_venir", "en_cours", "termine", "annule"],
      personnage_statut: ["brouillon", "soumis", "valide", "archive"],
    },
  },
} as const
