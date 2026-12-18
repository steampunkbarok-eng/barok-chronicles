import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, ShieldCheck, UserMinus, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useOrgaAccess } from "@/hooks/useOrgaAccess";
import { useTri } from "@/i18n/tri";

interface Compte { user_id: string; email: string; organisation: boolean; depuis: string }

const appeler = async (corps: Record<string, string>): Promise<Compte[]> => {
  const { data, error } = await supabase.functions.invoke("gerer-orga-suppleants", { body: corps });
  if (error) {
    let code = "erreur_serveur";
    try { code = (await (error as any).context?.json())?.error || code; } catch { /* réponse illisible */ }
    throw new Error(code);
  }
  return data.comptes as Compte[];
};

/** Réservé au compte Organisation : donner ou retirer le statut « Orga suppléant ». */
export const OrgaSuppleantsManager = () => {
  const { L } = useTri();
  const { data: acces } = useOrgaAccess();
  const client = useQueryClient();
  const [ouvert, setOuvert] = useState(false);
  const [email, setEmail] = useState("");
  const cle = ["orga-suppleants"];
  const liste = useQuery({ queryKey: cle, queryFn: () => appeler({ action: "lister" }), enabled: ouvert && !!acces?.estAdmin });
  const messages: Record<string, string> = {
    compte_introuvable: L("Aucun compte n'existe avec cette adresse. La personne doit d'abord créer son compte.", "No account exists with this address. The person must create their account first.", "Er bestaat geen account met dit adres. De persoon moet eerst een account aanmaken."),
    compte_non_confirme: L("Ce compte n'a pas encore confirmé son adresse email.", "This account has not confirmed its email address yet.", "Dit account heeft zijn e-mailadres nog niet bevestigd."),
    requete_invalide: L("Adresse email invalide.", "Invalid email address.", "Ongeldig e-mailadres."),
    reserve_compte_organisation: L("Réservé au compte Organisation.", "Reserved for the Organisation account.", "Voorbehouden aan het Organisatie-account."),
  };
  const action = useMutation({
    mutationFn: appeler,
    onSuccess: (comptes, corps) => {
      client.setQueryData(cle, comptes);
      if (corps.action === "ajouter") { setEmail(""); toast.success(L("Statut « Orga suppléant » donné.", "“Deputy Orga” status granted.", "Status ‘Plaatsvervangende Orga’ toegekend.")); }
      else toast.success(L("Statut « Orga suppléant » retiré.", "“Deputy Orga” status removed.", "Status ‘Plaatsvervangende Orga’ ingetrokken."));
    },
    onError: (e: Error) => toast.error(messages[e.message] || L("L'opération a échoué. Réessayez.", "The operation failed. Please retry.", "De bewerking is mislukt. Probeer opnieuw.")),
  });
  if (!acces?.estAdmin) return null;
  return (
    <Dialog open={ouvert} onOpenChange={setOuvert}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2"><ShieldCheck className="h-4 w-4" />{L("Comptes Organisation", "Organisation accounts", "Organisatie-accounts")}</Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{L("Comptes Organisation", "Organisation accounts", "Organisatie-accounts")}</DialogTitle>
          <DialogDescription>
            {L(
              "Un Orga suppléant a les mêmes droits que l'Organisation (fiches, factions, événements, XP, fiches spéciales), sauf donner ou retirer ce statut.",
              "A Deputy Orga has the same rights as the Organisation (sheets, factions, events, XP, special sheets), except granting or removing this status.",
              "Een Plaatsvervangende Orga heeft dezelfde rechten als de Organisatie (bladen, facties, evenementen, XP, speciale bladen), behalve deze status toekennen of intrekken.",
            )}
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (email.trim()) action.mutate({ action: "ajouter", email: email.trim() }); }}>
          <div className="flex-1 min-w-[220px] space-y-1">
            <Label htmlFor="email-suppleant">{L("Adresse email du compte", "Account email address", "E-mailadres van het account")}</Label>
            <Input id="email-suppleant" type="email" required maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <Button type="submit" disabled={action.isPending} className="gap-2"><UserPlus className="h-4 w-4" />{L("Donner le statut", "Grant status", "Status toekennen")}</Button>
        </form>
        {liste.isLoading && <p className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />{L("Chargement…", "Loading…", "Laden…")}</p>}
        {liste.isError && <p className="text-sm text-destructive">{L("La liste n'a pas pu être chargée.", "The list could not be loaded.", "De lijst kon niet worden geladen.")}</p>}
        <ul className="divide-y divide-border" data-testid="liste-comptes-orga">
          {(liste.data || []).map((c) => (
            <li key={c.user_id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
              <span>
                <span className="font-medium">{c.email}</span>
                <span className="block text-xs text-muted-foreground">{c.organisation ? L("Compte Organisation", "Organisation account", "Organisatie-account") : L("Orga suppléant", "Deputy Orga", "Plaatsvervangende Orga")}</span>
              </span>
              {!c.organisation && (
                <Button variant="ghost" size="sm" className="gap-1 text-destructive" disabled={action.isPending} onClick={() => action.mutate({ action: "retirer", user_id: c.user_id })}>
                  <UserMinus className="h-4 w-4" />{L("Retirer", "Remove", "Intrekken")}
                </Button>
              )}
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
};
