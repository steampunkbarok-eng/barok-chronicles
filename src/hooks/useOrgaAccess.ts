import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface OrgaAccess { connecte: boolean; estOrga: boolean; estAdmin: boolean; userId: string; email: string }

/** Droits de l'utilisateur dans l'espace Organisation : `estAdmin` = compte Organisation, `estOrga` = Organisation ou Orga suppléant. */
export const useOrgaAccess = () =>
  useQuery<OrgaAccess>({
    queryKey: ["orga-access"],
    staleTime: 60_000,
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return { connecte: false, estOrga: false, estAdmin: false, userId: "", email: "" };
      const { data: roles, error } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id);
      if (error) throw error;
      const estAdmin = (roles || []).some((r) => r.role === "admin");
      return {
        connecte: true, estAdmin, estOrga: estAdmin || (roles || []).some((r) => r.role === "orga"),
        userId: session.user.id, email: session.user.email || "",
      };
    },
  });
