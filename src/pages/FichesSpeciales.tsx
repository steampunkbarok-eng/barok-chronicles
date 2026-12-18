import { Link, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, Pencil, Plus, Trash2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EspecesSpecialesManager } from "@/components/orga/EspecesSpecialesManager";
import { FicheSpecialeActions } from "@/components/orga/FicheSpecialeActions";
import { OrgaGarde } from "@/components/orga/OrgaGarde";
import { OrgaSuppleantsManager } from "@/components/orga/OrgaSuppleantsManager";
import { supabase } from "@/integrations/supabase/client";
import { useOrgaAccess } from "@/hooks/useOrgaAccess";
import { useTri } from "@/i18n/tri";
import { normaliserFiche, STATUTS_FICHE, TYPES_FICHE, type StatutFiche, type TypeFiche } from "@/lib/ficheSpeciale";

const PAR_PAGE = 25;
const TRIS: Record<string, { colonne: string; asc: boolean }> = {
  maj: { colonne: "updated_at", asc: false }, nom: { colonne: "nom", asc: true }, type: { colonne: "type_fiche", asc: true },
  espece: { colonne: "espece", asc: true }, langue: { colonne: "langue", asc: true }, statut: { colonne: "statut", asc: true },
  auteur: { colonne: "cree_par_email", asc: true },
};

const Liste = () => {
  const { L, language } = useTri();
  const { data: acces } = useOrgaAccess();
  const client = useQueryClient();
  const [params, setParams] = useSearchParams();
  const lire = (cle: string, defaut = "") => params.get(cle) || defaut;
  const ecrire = (cle: string, valeur: string) => setParams((p) => {
    const n = new URLSearchParams(p);
    if (valeur) n.set(cle, valeur); else n.delete(cle);
    if (cle !== "page") n.delete("page");
    return n;
  }, { replace: true });
  const tri = TRIS[lire("tri", "maj")] ? lire("tri", "maj") : "maj";
  const type = lire("type"), statut = lire("statut"), q = lire("q"), corbeille = lire("corbeille") === "1";
  const page = Math.max(1, parseInt(lire("page", "1"), 10) || 1);
  const cle = ["fiches-speciales", { tri, type, statut, q, corbeille, page }];

  const fiches = useQuery({
    queryKey: cle,
    queryFn: async () => {
      let r = supabase.from("fiches_speciales").select("*", { count: "exact" });
      r = corbeille ? r.not("deleted_at", "is", null) : r.is("deleted_at", null);
      if (type) r = r.eq("type_fiche", type);
      if (statut) r = r.eq("statut", statut);
      if (q.trim()) r = r.ilike("nom", `%${q.trim().replace(/[%_]/g, "")}%`);
      const { data, error, count } = await r.order(TRIS[tri].colonne, { ascending: TRIS[tri].asc }).order("id").range((page - 1) * PAR_PAGE, page * PAR_PAGE - 1);
      if (error) throw error;
      return { lignes: data || [], total: count || 0 };
    },
  });
  const rafraichir = () => client.invalidateQueries({ queryKey: ["fiches-speciales"] });
  const echec = () => toast.error(L("L'opération a échoué.", "The operation failed.", "De bewerking is mislukt."));
  const modifier = useMutation({
    mutationFn: async ({ id, ...champs }: { id: string; statut?: string; deleted_at?: string | null }) => {
      const { error } = await supabase.from("fiches_speciales").update(champs).eq("id", id);
      if (error) throw error;
    },
    onSuccess: rafraichir, onError: echec,
  });
  const dupliquer = useMutation({
    mutationFn: async (f: any) => {
      const suffixe = L("copie", "copy", "kopie");
      const data = { ...f.data, nomTI: `${f.data?.nomTI || f.nom} (${suffixe})` };
      const { error } = await supabase.from("fiches_speciales").insert({
        type_fiche: f.type_fiche, nom: `${f.nom} (${suffixe})`, espece: f.espece, langue: f.langue, espece_speciale_id: f.espece_speciale_id, data, statut: "brouillon",
      });
      if (error) throw error;
    },
    onSuccess: () => { rafraichir(); toast.success(L("Fiche dupliquée.", "Sheet duplicated.", "Blad gedupliceerd.")); }, onError: echec,
  });
  const selectCls = "h-9 rounded-md border border-input bg-background px-2 text-sm";
  const pages = Math.max(1, Math.ceil((fiches.data?.total || 0) / PAR_PAGE));

  return (
    <div className="space-y-3" data-testid="liste-fiches-speciales">
      <div className="flex flex-wrap items-end gap-2">
        <Input className="w-56" value={q} onChange={(e) => ecrire("q", e.target.value)} placeholder={L("Rechercher par nom…", "Search by name…", "Zoek op naam…")} aria-label={L("Rechercher par nom", "Search by name", "Zoek op naam")} />
        <select className={selectCls} value={type} onChange={(e) => ecrire("type", e.target.value)} aria-label={L("Type", "Type", "Type")}>
          <option value="">{L("Tous les types", "All types", "Alle types")}</option>
          {(Object.keys(TYPES_FICHE) as TypeFiche[]).map((k) => <option key={k} value={k}>{TYPES_FICHE[k][language]}</option>)}
        </select>
        <select className={selectCls} value={statut} onChange={(e) => ecrire("statut", e.target.value)} aria-label={L("Statut", "Status", "Status")}>
          <option value="">{L("Tous les statuts", "All statuses", "Alle statussen")}</option>
          {(Object.keys(STATUTS_FICHE) as StatutFiche[]).map((k) => <option key={k} value={k}>{STATUTS_FICHE[k][language]}</option>)}
        </select>
        <select className={selectCls} value={tri} onChange={(e) => ecrire("tri", e.target.value === "maj" ? "" : e.target.value)} aria-label={L("Trier par", "Sort by", "Sorteren op")}>
          <option value="maj">{L("Tri : dernière modification", "Sort: last modified", "Sorteer: laatst gewijzigd")}</option>
          <option value="nom">{L("Tri : nom", "Sort: name", "Sorteer: naam")}</option>
          <option value="type">{L("Tri : type", "Sort: type", "Sorteer: type")}</option>
          <option value="espece">{L("Tri : espèce", "Sort: species", "Sorteer: soort")}</option>
          <option value="langue">{L("Tri : langue", "Sort: language", "Sorteer: taal")}</option>
          <option value="statut">{L("Tri : statut", "Sort: status", "Sorteer: status")}</option>
          <option value="auteur">{L("Tri : auteur", "Sort: author", "Sorteer: auteur")}</option>
        </select>
        <label className="flex items-center gap-1 text-sm">
          <input type="checkbox" checked={corbeille} onChange={(e) => ecrire("corbeille", e.target.checked ? "1" : "")} />{L("Corbeille", "Bin", "Prullenbak")}
        </label>
        <Button asChild className="ml-auto gap-2"><Link to="/orga/fiches-speciales/nouvelle"><Plus className="h-4 w-4" />{L("Nouvelle fiche spéciale", "New special sheet", "Nieuw speciaal blad")}</Link></Button>
      </div>
      {fiches.isLoading && <p className="text-sm text-muted-foreground">{L("Chargement…", "Loading…", "Laden…")}</p>}
      {fiches.isError && <p className="text-sm text-destructive">{L("Les fiches n'ont pas pu être chargées.", "The sheets could not be loaded.", "De bladen konden niet worden geladen.")}</p>}
      {fiches.data?.lignes.length === 0 && <p className="text-sm text-muted-foreground">{L("Aucune fiche spéciale ici pour l'instant.", "No special sheet here yet.", "Hier staat nog geen speciaal blad.")}</p>}
      <ul className="space-y-2">
        {(fiches.data?.lignes || []).map((f: any) => {
          const peutStatut = acces?.estAdmin || f.cree_par === acces?.userId;
          const fiche = normaliserFiche(f.data);
          return (
            <li key={f.id} className="rounded-lg border border-border bg-card p-3 flex flex-wrap items-center gap-3" data-testid="fiche-speciale">
              <div className="min-w-[200px] flex-1">
                <div className="font-semibold">{f.nom || L("(sans nom)", "(unnamed)", "(naamloos)")}</div>
                <div className="text-xs text-muted-foreground">
                  {TYPES_FICHE[f.type_fiche as TypeFiche]?.[language]} · {f.espece || "—"} · {String(f.langue).toUpperCase()} · {f.cree_par_email || "—"} · {new Date(f.updated_at).toLocaleDateString(language)}
                </div>
              </div>
              <select className={selectCls} value={f.statut} disabled={!peutStatut || modifier.isPending} aria-label={L("Statut de la fiche", "Sheet status", "Status van het blad")}
                title={peutStatut ? undefined : L("Seul l'auteur ou le compte Organisation peut changer ce statut", "Only the author or the Organisation account can change this status", "Alleen de auteur of het Organisatie-account kan deze status wijzigen")}
                onChange={(e) => modifier.mutate({ id: f.id, statut: e.target.value })}>
                {(Object.keys(STATUTS_FICHE) as StatutFiche[]).map((k) => <option key={k} value={k}>{STATUTS_FICHE[k][language]}</option>)}
              </select>
              <div className="flex flex-wrap gap-2">
                {f.deleted_at ? (
                  <Button size="sm" variant="outline" className="gap-1" onClick={() => modifier.mutate({ id: f.id, deleted_at: null })}><Undo2 className="h-4 w-4" />{L("Restaurer", "Restore", "Herstellen")}</Button>
                ) : (
                  <>
                    <Button asChild size="sm" className="gap-1"><Link to={`/orga/fiches-speciales/${f.id}`}><Pencil className="h-4 w-4" />{L("Ouvrir", "Open", "Openen")}</Link></Button>
                    <Button size="sm" variant="outline" className="gap-1" disabled={dupliquer.isPending} onClick={() => dupliquer.mutate(f)}><Copy className="h-4 w-4" />{L("Dupliquer", "Duplicate", "Dupliceren")}</Button>
                    <FicheSpecialeActions compact fiche={fiche} contact={f.cree_par_email || ""} />
                    <Button size="sm" variant="ghost" className="gap-1 text-destructive" onClick={() => modifier.mutate({ id: f.id, deleted_at: new Date().toISOString() })}><Trash2 className="h-4 w-4" />{L("Corbeille", "Bin", "Prullenbak")}</Button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {pages > 1 && (
        <div className="flex items-center gap-2 text-sm">
          <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => ecrire("page", String(page - 1))}>{L("Précédent", "Previous", "Vorige")}</Button>
          <span>{page} / {pages}</span>
          <Button size="sm" variant="outline" disabled={page >= pages} onClick={() => ecrire("page", String(page + 1))}>{L("Suivant", "Next", "Volgende")}</Button>
        </div>
      )}
    </div>
  );
};

const FichesSpeciales = () => {
  const { L } = useTri();
  const [params, setParams] = useSearchParams();
  const onglet = params.get("onglet") === "especes" ? "especes" : "fiches";
  return (
    <OrgaGarde titre={L("Fiches spéciales", "Special sheets", "Speciale bladen")} retour="/orga" actions={<OrgaSuppleantsManager />}>
      <p className="text-sm text-muted-foreground max-w-3xl">
        {L(
          "Simulateur réservé à l'Organisation et aux Orgas suppléants : fiches de PJ, PPJ, PNJ et Monstres, sans faction ni validation, avec les compétences du livret PNJ / Orga / Argousin.",
          "Simulator reserved for the Organisation and Deputy Orgas: PC, PPC, NPC and Monster sheets, with no faction or validation, with the skills of the NPC / Orga / Argousine booklet.",
          "Simulator voorbehouden aan de Organisatie en Plaatsvervangende Orga's: bladen voor SP, PSP, NPC en Monsters, zonder factie of validatie, met de vaardigheden van het boekje NPC / Orga / Argousine.",
        )}
      </p>
      <Tabs value={onglet} onValueChange={(v) => setParams(v === "especes" ? { onglet: "especes" } : {}, { replace: true })}>
        <TabsList>
          <TabsTrigger value="fiches">{L("Fiches", "Sheets", "Bladen")}</TabsTrigger>
          <TabsTrigger value="especes">{L("Espèces de l'Organisation", "Organisation species", "Soorten van de Organisatie")}</TabsTrigger>
        </TabsList>
        <TabsContent value="fiches" className="pt-4"><Liste /></TabsContent>
        <TabsContent value="especes" className="pt-4"><EspecesSpecialesManager /></TabsContent>
      </Tabs>
    </OrgaGarde>
  );
};

export default FichesSpeciales;
