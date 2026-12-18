import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Save, Trash2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useTri } from "@/i18n/tri";
import { type EspeceSpeciale, nomCompetence, nomEspeceSpeciale, normaliserEspece, texteTrait, traitVide } from "@/lib/ficheSpeciale";
import { CompetencesPicker } from "./CompetencesPicker";
import { TraitEditor } from "./TraitEditor";

export const CLE_ESPECES = ["especes-speciales"];
type Ligne = EspeceSpeciale & { id: string; deleted_at: string | null };

export const chargerEspeces = async (): Promise<Ligne[]> => {
  const { data, error } = await supabase.from("especes_speciales").select("*").order("nom").order("id");
  if (error) throw error;
  return (data || []).map((e) => normaliserEspece(e) as Ligne);
};

const vide = (): EspeceSpeciale => ({
  nom: "", nom_en: "", nom_nl: "", description: "", description_en: "", description_nl: "", competences_gratuites: [], competences_interdites: [],
  attaques: traitVide(), resistances: traitVide(), sensibilites: traitVide(), pv_par_localisation: null, pa_naturelle: null,
});
const basculer = (liste: string[], v: string) => (liste.includes(v) ? liste.filter((x) => x !== v) : [...liste, v]);
const nombre = (v: string) => (v === "" ? null : Math.max(0, Math.min(99, Math.round(Number(v) || 0))));

/** Bibliothèque des espèces créées par l'Organisation, réutilisables d'une fiche spéciale à l'autre. */
export const EspecesSpecialesManager = () => {
  const { L, language } = useTri();
  const client = useQueryClient();
  const liste = useQuery({ queryKey: CLE_ESPECES, queryFn: chargerEspeces });
  const [edition, setEdition] = useState<EspeceSpeciale | null>(null);
  const maj = (p: Partial<EspeceSpeciale>) => setEdition((e) => (e ? { ...e, ...p } : e));

  const enregistrer = useMutation({
    mutationFn: async (e: EspeceSpeciale) => {
      const ligne = {
        nom: e.nom.trim(), nom_en: e.nom_en?.trim() || null, nom_nl: e.nom_nl?.trim() || null,
        description: e.description?.trim() || null, description_en: e.description_en?.trim() || null, description_nl: e.description_nl?.trim() || null,
        competences_gratuites: e.competences_gratuites, competences_interdites: e.competences_interdites,
        attaques: e.attaques as any, resistances: e.resistances as any, sensibilites: e.sensibilites as any,
        pv_par_localisation: e.pv_par_localisation ?? null, pa_naturelle: e.pa_naturelle ?? null,
      };
      const { error } = e.id
        ? await supabase.from("especes_speciales").update(ligne).eq("id", e.id)
        : await supabase.from("especes_speciales").insert(ligne);
      if (error) throw error;
    },
    onSuccess: () => { client.invalidateQueries({ queryKey: CLE_ESPECES }); setEdition(null); toast.success(L("Espèce enregistrée.", "Species saved.", "Soort opgeslagen.")); },
    onError: () => toast.error(L("L'espèce n'a pas pu être enregistrée.", "The species could not be saved.", "De soort kon niet worden opgeslagen.")),
  });
  const corbeille = useMutation({
    mutationFn: async ({ id, jeter }: { id: string; jeter: boolean }) => {
      const { error } = await supabase.from("especes_speciales").update({ deleted_at: jeter ? new Date().toISOString() : null }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => client.invalidateQueries({ queryKey: CLE_ESPECES }),
    onError: () => toast.error(L("L'opération a échoué.", "The operation failed.", "De bewerking is mislukt.")),
  });

  if (edition) {
    return (
      <Card className="ornament-border" data-testid="espece-editeur">
        <CardHeader>
          <CardTitle>{edition.id ? L("Modifier l'espèce", "Edit species", "Soort bewerken") : L("Nouvelle espèce", "New species", "Nieuwe soort")}</CardTitle>
          <CardDescription>
            {L(
              "Les fiches déjà enregistrées gardent la version de l'espèce qu'elles avaient au moment du choix.",
              "Sheets already saved keep the version of the species they had when it was chosen.",
              "Reeds opgeslagen bladen behouden de versie van de soort die ze bij de keuze hadden.",
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-1"><Label htmlFor="esp-nom">{L("Nom (français) *", "Name (French) *", "Naam (Frans) *")}</Label><Input id="esp-nom" maxLength={80} value={edition.nom} onChange={(e) => maj({ nom: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-nom-en">{L("Nom (anglais)", "Name (English)", "Naam (Engels)")}</Label><Input id="esp-nom-en" maxLength={80} value={edition.nom_en || ""} onChange={(e) => maj({ nom_en: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-nom-nl">{L("Nom (néerlandais)", "Name (Dutch)", "Naam (Nederlands)")}</Label><Input id="esp-nom-nl" maxLength={80} value={edition.nom_nl || ""} onChange={(e) => maj({ nom_nl: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-desc">{L("Description (français)", "Description (French)", "Beschrijving (Frans)")}</Label><Textarea id="esp-desc" rows={2} maxLength={500} value={edition.description || ""} onChange={(e) => maj({ description: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-desc-en">{L("Description (anglais)", "Description (English)", "Beschrijving (Engels)")}</Label><Textarea id="esp-desc-en" rows={2} maxLength={500} value={edition.description_en || ""} onChange={(e) => maj({ description_en: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-desc-nl">{L("Description (néerlandais)", "Description (Dutch)", "Beschrijving (Nederlands)")}</Label><Textarea id="esp-desc-nl" rows={2} maxLength={500} value={edition.description_nl || ""} onChange={(e) => maj({ description_nl: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-pv">{L("PV par localisation (facultatif)", "HP per location (optional)", "HP per lokalisatie (optioneel)")}</Label><Input id="esp-pv" type="number" min={0} max={99} value={edition.pv_par_localisation ?? ""} onChange={(e) => maj({ pv_par_localisation: nombre(e.target.value) })} /></div>
            <div className="space-y-1"><Label htmlFor="esp-pa">{L("Armure naturelle (facultatif)", "Natural armour (optional)", "Natuurlijk pantser (optioneel)")}</Label><Input id="esp-pa" type="number" min={0} max={99} value={edition.pa_naturelle ?? ""} onChange={(e) => maj({ pa_naturelle: nombre(e.target.value) })} /></div>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-semibold">{L("Compétences gratuites", "Free skills", "Gratis vaardigheden")} ({edition.competences_gratuites.length})</h4>
              <CompetencesPicker testId="esp-gratuites" langue={language} valeur={edition.competences_gratuites} interdites={edition.competences_interdites}
                onToggle={(c) => maj({ competences_gratuites: basculer(edition.competences_gratuites, c), competences_interdites: edition.competences_interdites.filter((x) => x !== c) })} />
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">{L("Compétences interdites", "Forbidden skills", "Verboden vaardigheden")} ({edition.competences_interdites.length})</h4>
              <CompetencesPicker testId="esp-interdites" langue={language} valeur={edition.competences_interdites} gratuites={edition.competences_gratuites}
                onToggle={(c) => maj({ competences_interdites: basculer(edition.competences_interdites, c), competences_gratuites: edition.competences_gratuites.filter((x) => x !== c) })} />
            </div>
          </div>
          <TraitEditor id="esp-attaques" langue={language} titre={L("Attaques spéciales", "Special attacks", "Speciale aanvallen")} valeur={edition.attaques} onChange={(attaques) => maj({ attaques })} />
          <TraitEditor id="esp-resistances" langue={language} titre={L("Résistances et immunités", "Resistances and immunities", "Weerstanden en immuniteiten")} valeur={edition.resistances} onChange={(resistances) => maj({ resistances })} />
          <TraitEditor id="esp-sensibilites" langue={language} titre={L("Sensibilités", "Sensitivities", "Gevoeligheden")}
            aide={L("Les attaques et sorts qui blessent la créature.", "The attacks and spells that wound the creature.", "De aanvallen en spreuken die het wezen verwonden.")}
            valeur={edition.sensibilites} onChange={(sensibilites) => maj({ sensibilites })} />
          <div className="flex flex-wrap gap-2">
            <Button className="gap-2" disabled={!edition.nom.trim() || enregistrer.isPending} onClick={() => enregistrer.mutate(edition)}><Save className="h-4 w-4" />{L("Enregistrer l'espèce", "Save species", "Soort opslaan")}</Button>
            <Button variant="outline" onClick={() => setEdition(null)}>{L("Annuler", "Cancel", "Annuleren")}</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3" data-testid="especes-speciales">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground max-w-2xl">
          {L(
            "Créez vos propres espèces : compétences gratuites et interdites, attaques spéciales, résistances et sensibilités. Elles se choisissent ensuite dans le simulateur.",
            "Create your own species: free and forbidden skills, special attacks, resistances and sensitivities. They can then be chosen in the simulator.",
            "Maak je eigen soorten: gratis en verboden vaardigheden, speciale aanvallen, weerstanden en gevoeligheden. Daarna kies je ze in de simulator.",
          )}
        </p>
        <Button className="gap-2" onClick={() => setEdition(vide())}><Plus className="h-4 w-4" />{L("Nouvelle espèce", "New species", "Nieuwe soort")}</Button>
      </div>
      {liste.isLoading && <p className="text-sm text-muted-foreground">{L("Chargement…", "Loading…", "Laden…")}</p>}
      {liste.isError && <p className="text-sm text-destructive">{L("Les espèces n'ont pas pu être chargées.", "The species could not be loaded.", "De soorten konden niet worden geladen.")}</p>}
      {liste.data?.length === 0 && <p className="text-sm text-muted-foreground">{L("Aucune espèce créée pour l'instant.", "No species created yet.", "Nog geen soort aangemaakt.")}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {(liste.data || []).map((e) => (
          <Card key={e.id} className={e.deleted_at ? "opacity-60" : ""}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{nomEspeceSpeciale(e, language)}{e.deleted_at ? ` — ${L("corbeille", "bin", "prullenbak")}` : ""}</CardTitle>
              {e.description && <CardDescription>{(language === "en" ? e.description_en : language === "nl" ? e.description_nl : "") || e.description}</CardDescription>}
            </CardHeader>
            <CardContent className="space-y-1 text-xs">
              <p><strong>{L("Gratuites", "Free", "Gratis")} :</strong> {e.competences_gratuites.map((c) => nomCompetence(c, language)).join(", ") || "—"}</p>
              <p><strong>{L("Interdites", "Forbidden", "Verboden")} :</strong> {e.competences_interdites.map((c) => nomCompetence(c, language)).join(", ") || "—"}</p>
              <p><strong>{L("Attaques", "Attacks", "Aanvallen")} :</strong> {texteTrait(e.attaques, language) || "—"}</p>
              <p><strong>{L("Résistances", "Resistances", "Weerstanden")} :</strong> {texteTrait(e.resistances, language) || "—"}</p>
              <p><strong>{L("Sensibilités", "Sensitivities", "Gevoeligheden")} :</strong> {texteTrait(e.sensibilites, language) || "—"}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {e.deleted_at ? (
                  <Button size="sm" variant="outline" className="gap-1" onClick={() => corbeille.mutate({ id: e.id, jeter: false })}><Undo2 className="h-4 w-4" />{L("Restaurer", "Restore", "Herstellen")}</Button>
                ) : (
                  <>
                    <Button size="sm" variant="outline" className="gap-1" onClick={() => setEdition(e)}><Pencil className="h-4 w-4" />{L("Modifier", "Edit", "Bewerken")}</Button>
                    <Button size="sm" variant="ghost" className="gap-1 text-destructive" onClick={() => corbeille.mutate({ id: e.id, jeter: true })}><Trash2 className="h-4 w-4" />{L("Corbeille", "Bin", "Prullenbak")}</Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
