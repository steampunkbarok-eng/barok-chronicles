// Donne ou retire le statut « Orga suppléant » (rôle `orga`). Réservé au compte Organisation (rôle `admin`).
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const Corps = z.discriminatedUnion("action", [
  z.object({ action: z.literal("lister") }),
  z.object({ action: z.literal("ajouter"), email: z.string().trim().toLowerCase().email().max(255) }),
  z.object({ action: z.literal("retirer"), user_id: z.string().uuid() }),
]);

const json = (corps: unknown, status = 200) =>
  new Response(JSON.stringify(corps), { status, headers: { "Content-Type": "application/json", ...corsHeaders } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const jwt = (req.headers.get("Authorization") || "").replace("Bearer ", "");
    const { data: appelant } = await admin.auth.getUser(jwt);
    if (!appelant?.user) return json({ error: "non_authentifie" }, 401);
    const { data: roles } = await admin.from("user_roles").select("role").eq("user_id", appelant.user.id);
    if (!(roles || []).some((r: { role: string }) => r.role === "admin")) return json({ error: "reserve_compte_organisation" }, 403);

    const lu = Corps.safeParse(await req.json().catch(() => ({})));
    if (!lu.success) return json({ error: "requete_invalide", details: lu.error.flatten().fieldErrors }, 400);
    const corps = lu.data;

    if (corps.action === "ajouter") {
      let cible: { id: string; email_confirmed_at?: string | null } | undefined;
      for (let page = 1; page <= 50 && !cible; page++) {
        const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
        if (error) throw error;
        cible = data.users.find((u) => (u.email || "").toLowerCase() === corps.email);
        if (data.users.length < 200) break;
      }
      if (!cible) return json({ error: "compte_introuvable" }, 404);
      if (!cible.email_confirmed_at) return json({ error: "compte_non_confirme" }, 409);
      const { error } = await admin.from("user_roles").upsert({ user_id: cible.id, role: "orga" }, { onConflict: "user_id,role", ignoreDuplicates: true });
      if (error) throw error;
    }

    if (corps.action === "retirer") {
      // Ne touche jamais au rôle du compte Organisation.
      const { error } = await admin.from("user_roles").delete().eq("user_id", corps.user_id).eq("role", "orga");
      if (error) throw error;
    }

    const { data: lignes, error } = await admin.from("user_roles").select("user_id, role, created_at").in("role", ["admin", "orga"]);
    if (error) throw error;
    const parCompte = new Map<string, { roles: string[]; depuis: string }>();
    for (const l of lignes || []) {
      const c = parCompte.get(l.user_id) || { roles: [], depuis: l.created_at };
      c.roles.push(l.role);
      parCompte.set(l.user_id, c);
    }
    const comptes = [];
    for (const [user_id, c] of parCompte) {
      const { data } = await admin.auth.admin.getUserById(user_id);
      comptes.push({ user_id, email: data?.user?.email || "", organisation: c.roles.includes("admin"), depuis: c.depuis });
    }
    comptes.sort((a, b) => Number(b.organisation) - Number(a.organisation) || a.email.localeCompare(b.email));
    return json({ comptes });
  } catch (e) {
    console.error("gerer-orga-suppleants", e);
    return json({ error: "erreur_serveur" }, 500);
  }
});
