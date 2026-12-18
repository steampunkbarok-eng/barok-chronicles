import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Save, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SpeciesSelector } from "@/components/SpeciesSelector";
import { CompetencesPicker } from "@/components/orga/CompetencesPicker";
import { CLE_ESPECES, chargerEspeces } from "@/components/orga/EspecesSpecialesManager";
import { FicheSpecialeActions } from "@/components/orga/FicheSpecialeActions";
import { MagiesPersoEditor } from "@/components/orga/MagiesPersoEditor";
import { OrgaGarde } from "@/components/orga/OrgaGarde";
import { TraitEditor } from "@/components/orga/TraitEditor";
import { supabase } from "@/integrations/supabase/client";
import { useOrgaAccess } from "@/hooks/useOrgaAccess";
import { useTri } from "@/i18n/tri";
import {
  appliquerEspece, avisFiche, CLES_VALEURS, ECOLES_SIMULATEUR, competencesGratuites, competencesInterdites, coutIndicatif, ficheVide, nomEspeceFiche, nomEspeceSpeciale,
  normaliserFiche, STATUTS_FICHE, TYPES_FICHE, valeursCalculees, type FicheSpecialeData, type Lang, type StatutFiche, type TypeFiche, type ValeursFiche,
} from "@/lib/ficheSpeciale";
import { ecoleDe } from "@/lib/magie";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const basculer = (liste: string[], v: string) => (liste.includes(v) ? liste.filter((x) => x !== v) : [...liste, v]);
const selectCls = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

const Editeur = ({ id }: { id: string | null }) => {
  const { L, language } = useTri();
  const navigate = useNavigate();
  const client = useQueryClient();
  const { data: acces } = useOrgaAccess();
  const [fiche, setFiche] = useState<FicheSpecialeData>(() => ficheVide(language));
  const [statut, setStatut] = useState<StatutFiche>("brouillon");
  const [modifiee, setModifiee] = useState(false);
  const maj = (p: Partial<FicheSpecialeData>) => { setFiche((f) => ({ ...f, ...p })); setModifiee(true); };

  const ligne = useQuery({
    queryKey: ["fiche-speciale", id],
    enabled: !!id,
    queryFn: async () => {
      const { data, error } = await supabase.from("fiches_speciales").select("*").eq("id", id!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  useEffect(() => {
    if (!ligne.data) return;
    setFiche(normaliserFiche(ligne.data.data));
    setStatut(ligne.data.statut as StatutFiche);
    setModifiee(false);
  }, [ligne.data]);
  const bibliotheque = useQuery({ queryKey: CLE_ESPECES, queryFn: chargerEspeces });
  const especesDispo = (bibliotheque.data || []).filter((e) => !e.deleted_at);

  const cout = useMemo(() => coutIndicatif(fiche), [fiche]);
  const avis = useMemo(() => avisFiche(fiche, language), [fiche, language]);
  const calcule = useMemo(() => valeursCalculees(fiche), [fiche]);
  const gratuites = competencesGratuites(fiche);
  const interdites = competencesInterdites(fiche);
  const auteur = !id || !ligne.data || ligne.data.cree_par === acces?.userId;
  const peutStatut = !!acces?.estAdmin || auteur;

  const enregistrer = useMutation({
    mutationFn: async () => {
      const champs = {
        type_fiche: fiche.typeFiche, nom: (fiche.nomTI || fiche.nomTO).trim(), espece: nomEspeceFiche(fiche, "fr"), langue: fiche.langue,
        espece_speciale_id: fiche.especeSpeciale?.id && especesDispo.some((e) => e.id === fiche.especeSpeciale?.id) ? fiche.especeSpeciale.id : null,
        data: fiche as any, ...(peutStatut ? { statut } : {}),
      };
      if (id) {
        const { error } = await supabase.from("fiches_speciales").update(champs).eq("id", id);
        if (error) throw error;
        return id;
      }
      const { data, error } = await supabase.from("fiches_speciales").insert(champs).select("id").single();
      if (error) throw error;
      return data.id as string;
    },
    onSuccess: (nouvelId) => {
      setModifiee(false);
      client.invalidateQueries({ queryKey: ["fiches-speciales"] });
      client.invalidateQueries({ queryKey: ["fiche-speciale", nouvelId] });
      toast.success(L("Fiche enregistrée : elle est prête à l'aperçu, à l'impression et au téléchargement.", "Sheet saved: it is ready to preview, print and download.", "Blad opgeslagen: klaar voor voorbeeld, afdrukken en downloaden."));
      if (!id) navigate(`/orga/fiches-speciales/${nouvelId}`, { replace: true });
    },
    onError: () => toast.error(L("La fiche n'a pas pu être enregistrée.", "The sheet could not be saved.", "Het blad kon niet worden opgeslagen.")),
  });

  if (id && ligne.isLoading) return <p className="text-muted-foreground">{L("Chargement…", "Loading…", "Laden…")}</p>;
  if (id && ligne.isError) return <p className="text-destructive">{L("La fiche n'a pas pu être chargée.", "The sheet could not be loaded.", "Het blad kon niet worden geladen.")}</p>;
  if (id && !ligne.data) return <p>{L("Cette fiche spéciale n'existe pas ou a été supprimée.", "This special sheet does not exist or was deleted.", "Dit speciale blad bestaat niet of is verwijderd.")}</p>;

  const lf = fiche.langue;
  const libellesValeurs: Record<keyof ValeursFiche, string> = {
    pv: L("PV par localisation", "HP per location", "HP per lokalisatie"), pa: L("PA", "AP", "AP"), bagarre: L("Score de bagarre", "Brawl score", "Vechtscore"),
    pierres: L("Pierres de Vie", "Life Stones", "Levensstenen"), obsidiennes: L("Perles obsidiennes", "Obsidian pearls", "Obsidiaanparels"),
    go: L("Galets d'or (GO)", "Gold Galets (GO)", "Gouden Galets (GO)"), abime: L("Abîme", "Abyss", "Krankzinnigheid"),
  };
  type CleEcoles = "ecolesMagie" | "ecolesRituelsMagie" | "ecolesEnchantements";
  type CleChoix = "sortsChoisis" | "rituelsChoisis" | "enchantementsChoisis";
  const GENRE = { ecolesMagie: "sorts", ecolesRituelsMagie: "rituels", ecolesEnchantements: "enchantements" } as const;
  const basculerEcole = (cle: CleEcoles, choisis: CleChoix, ecole: string) => {
    const actif = fiche[cle].includes(ecole);
    maj({ [cle]: basculer(fiche[cle], ecole), ...(actif ? { [choisis]: fiche[choisis].filter((s) => ecoleDe(s) !== ecole) } : {}) } as Partial<FicheSpecialeData>);
  };
  const puce = (actif: boolean) => `cursor-pointer rounded border px-2 py-1 text-sm ${actif ? "border-primary bg-primary/15 font-semibold" : "border-border text-muted-foreground"}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]" data-testid="editeur-fiche-speciale">
      <div className="space-y-6">
        <Card className="ornament-border">
          <CardHeader><CardTitle>{L("1. Type, langue et identité", "1. Type, language and identity", "1. Type, taal en identiteit")}</CardTitle>
            <CardDescription>{L("Tous les champs sont facultatifs : une fiche peut être complétée à la main après impression.", "Every field is optional: a sheet can be completed by hand after printing.", "Alle velden zijn optioneel: een blad kan na het afdrukken met de hand worden aangevuld.")}</CardDescription></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1"><Label htmlFor="fs-type">{L("Type de fiche", "Sheet type", "Type blad")}</Label>
              <select id="fs-type" className={selectCls} value={fiche.typeFiche} onChange={(e) => maj({ typeFiche: e.target.value as TypeFiche })}>
                {(Object.keys(TYPES_FICHE) as TypeFiche[]).map((k) => <option key={k} value={k}>{TYPES_FICHE[k][language]}</option>)}
              </select></div>
            <div className="space-y-1"><Label htmlFor="fs-langue">{L("Langue de la fiche imprimée", "Language of the printed sheet", "Taal van het afgedrukte blad")}</Label>
              <select id="fs-langue" className={selectCls} value={fiche.langue} onChange={(e) => maj({ langue: e.target.value as Lang })}>
                <option value="fr">Français</option><option value="en">English</option><option value="nl">Nederlands</option>
              </select></div>
            <div className="space-y-1"><Label htmlFor="fs-ti">{L("Nom Time-In (TI)", "Time-In name (TI)", "Time-In naam (TI)")}</Label><Input id="fs-ti" maxLength={80} value={fiche.nomTI} onChange={(e) => maj({ nomTI: e.target.value })} /></div>
            <div className="space-y-1"><Label htmlFor="fs-to">{L("Nom Time-Out (TO)", "Time-Out name (TO)", "Time-Out naam (TO)")}</Label><Input id="fs-to" maxLength={80} value={fiche.nomTO} onChange={(e) => maj({ nomTO: e.target.value })} /></div>
            <div className="space-y-1 md:col-span-2"><Label htmlFor="fs-guilde">{L("Guilde ou faction (texte libre, ou vide pour l'écrire à la main)", "Guild or faction (free text, or empty to write by hand)", "Gilde of factie (vrije tekst, of leeg om met de hand te schrijven)")}</Label><Input id="fs-guilde" maxLength={80} value={fiche.guilde} onChange={(e) => maj({ guilde: e.target.value })} /></div>
          </CardContent>
        </Card>

        <Card className="ornament-border">
          <CardHeader><CardTitle>{L("2. Espèce", "2. Species", "2. Soort")}</CardTitle>
            <CardDescription>{L("Choisir une espèce coche ses compétences gratuites ; tout reste modifiable ensuite.", "Choosing a species ticks its free skills; everything remains editable afterwards.", "Een soort kiezen vinkt haar gratis vaardigheden aan; alles blijft daarna aanpasbaar.")}</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            <SpeciesSelector value={fiche.especeSpeciale ? "" : fiche.espece} kouklasSelectionnables onChange={(espece) => { setFiche((f) => appliquerEspece(f, { espece })); setModifiee(true); }} />
            <div className="rounded-lg border border-primary/25 bg-primary/5 p-3 space-y-2">
              <Label htmlFor="fs-espece-orga" className="text-sm font-semibold">{L("Espèces de l'Organisation", "Organisation species", "Soorten van de Organisatie")}</Label>
              <select id="fs-espece-orga" className={selectCls} value={fiche.especeSpeciale?.id || ""}
                onChange={(e) => { const choisie = especesDispo.find((x) => x.id === e.target.value) || null; setFiche((f) => appliquerEspece(f, { especeSpeciale: choisie })); setModifiee(true); }}>
                <option value="">{L("— Aucune —", "— None —", "— Geen —")}</option>
                {fiche.especeSpeciale?.id && !especesDispo.some((e) => e.id === fiche.especeSpeciale?.id) && <option value={fiche.especeSpeciale.id}>{nomEspeceSpeciale(fiche.especeSpeciale, language)}</option>}
                {especesDispo.map((e) => <option key={e.id} value={e.id}>{nomEspeceSpeciale(e, language)}</option>)}
              </select>
              <p className="text-xs text-muted-foreground">{L("Les espèces se créent dans l'onglet « Espèces de l'Organisation » des fiches spéciales.", "Species are created in the “Organisation species” tab of the special sheets.", "Soorten maak je aan in het tabblad ‘Soorten van de Organisatie’ van de speciale bladen.")}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="ornament-border">
          <CardHeader><CardTitle>{L("3. Compétences", "3. Skills", "3. Vaardigheden")} ({fiche.competences.length})</CardTitle>
            <CardDescription>{L("Compétences de création et compétences du livret PNJ / Orga / Argousin. Rien n'est bloqué : les écarts aux règles apparaissent en avis.", "Creation skills and skills of the NPC / Orga / Argousine booklet. Nothing is blocked: departures from the rules appear as notices.", "Creatievaardigheden en vaardigheden uit het boekje NPC / Orga / Argousine. Niets is geblokkeerd: afwijkingen van de regels verschijnen als meldingen.")}</CardDescription></CardHeader>
          <CardContent><CompetencesPicker langue={language} valeur={fiche.competences} gratuites={gratuites} interdites={interdites} onToggle={(c) => maj({ competences: basculer(fiche.competences, c) })} /></CardContent>
        </Card>

        <Card className="ornament-border" data-testid="magie-libre">
          <CardHeader><CardTitle>{L("4. Écoles, sortilèges et rituels", "4. Schools, spells and rituals", "4. Scholen, spreuken en rituelen")}</CardTitle>
            <CardDescription>{L("Sans restriction d'accès : écoles du Livre de Magie, écoles oubliées, interdites et inconnues (réservées à ce simulateur) et magies à configurer soi-même. Un sort compte 1 point par niveau dans le total indicatif ; rituels et enchantements ne comptent pas.", "No access restriction: schools of the Book of Magic, forgotten, forbidden and unknown schools (reserved for this simulator) and magics to configure yourself. A spell counts 1 point per level in the indicative total; rituals and enchantments do not count.", "Zonder toegangsbeperking: scholen uit het Boek van de Magie, vergeten, verboden en onbekende scholen (voorbehouden aan deze simulator) en zelf in te stellen magieën. Een spreuk telt 1 punt per niveau in het indicatieve totaal; rituelen en betoveringen tellen niet.")}</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            {([["ecolesMagie", "sortsChoisis", L("Écoles de sortilèges", "Spell schools", "Spreukenscholen")], ["ecolesRituelsMagie", "rituelsChoisis", L("Écoles de rituels", "Ritual schools", "Rituelenscholen")], ["ecolesEnchantements", "enchantementsChoisis", L("Enchantements spéciaux par école", "Special enchantments by school", "Bijzondere betoveringen per school")]] as const).map(([cle, choisis, titre]) => (
              <div key={cle} className="space-y-2">
                <h4 className="font-semibold">{titre}</h4>
                {[false, true].map((annexe) => {
                  const ecoles = ECOLES_SIMULATEUR.filter((e) => !!e.annexe === annexe && e[GENRE[cle]].length > 0);
                  if (!ecoles.length) return null;
                  return (
                    <div key={String(annexe)} className="flex flex-wrap items-center gap-1">
                      <span className="w-full text-xs font-bold uppercase tracking-wide text-muted-foreground">
                        {annexe ? L("Écoles oubliées, interdites et inconnues", "Forgotten, forbidden and unknown schools", "Vergeten, verboden en onbekende scholen") : L("Livre de Magie", "Book of Magic", "Boek van de Magie")}
                      </span>
                      {ecoles.map((e) => (
                        <label key={e.id} className={puce(fiche[cle].includes(e.id))}>
                          <input type="checkbox" className="sr-only" checked={fiche[cle].includes(e.id)} onChange={() => basculerEcole(cle, choisis, e.id)} data-testid={`${cle}-${e.id}`} />{e.nom[language]}
                        </label>
                      ))}
                    </div>
                  );
                })}
                {fiche[cle].map((ecoleId) => {
                  const ecole = ECOLES_SIMULATEUR.find((e) => e.id === ecoleId);
                  if (!ecole) return null;
                  const elements = ecole[GENRE[cle]];
                  return (
                    <details key={ecoleId} open className="rounded-lg border border-border p-3">
                      <summary className="cursor-pointer font-semibold text-sm">{ecole.titre[language]} <span className="text-primary">({fiche[choisis].filter((x) => ecoleDe(x) === ecoleId).length})</span></summary>
                      {ecole.statut && <p className="mt-1 text-xs text-muted-foreground"><span className="font-semibold">{ecole.statut[language]} · {ecole.etat?.[language]}</span> — {ecole.description?.[language]}</p>}
                      <div className="mt-2 space-y-1">
                        {elements.map((el: any) => {
                          const coche = fiche[choisis].includes(el.id);
                          return (
                            <label key={el.id} className={`flex items-start gap-2 text-sm rounded p-1.5 cursor-pointer ${coche ? "bg-accent/30" : ""}`}>
                              <input type="checkbox" className="h-4 w-4 mt-0.5 shrink-0" checked={coche} onChange={() => maj({ [choisis]: basculer(fiche[choisis], el.id) } as Partial<FicheSpecialeData>)} data-testid={`${choisis}-${el.id}`} />
                              <span><span className="font-medium">{el.niveau ? `${L("Niv.", "Lvl", "Niv.")} ${el.niveau} — ` : ""}{el.nom[language]}</span><span className="block text-xs text-muted-foreground">{el.detail[language]}</span></span>
                            </label>
                          );
                        })}
                      </div>
                    </details>
                  );
                })}
              </div>
            ))}
            <MagiesPersoEditor langue={language} langueFiche={fiche.langue} valeur={fiche.magiesPerso} onChange={(magiesPerso) => maj({ magiesPerso })} />
          </CardContent>
        </Card>

        <Card className="ornament-border">
          <CardHeader><CardTitle>{L("5. Attaques spéciales, résistances et sensibilités", "5. Special attacks, resistances and sensitivities", "5. Speciale aanvallen, weerstanden en gevoeligheden")}</CardTitle>
            <CardDescription>{L("Reprises de l'espèce de l'Organisation choisie, puis remplies à la main pour cette fiche. Normalement, sauf exception, trois attaques, trois résistances et trois sensibilités au maximum : simple repère indicatif, rien n'est bloqué.", "Taken from the chosen Organisation species, then filled in by hand for this sheet. Normally, barring exceptions, three attacks, three resistances and three sensitivities at most: an indicative guide only, nothing is blocked.", "Overgenomen van de gekozen soort van de Organisatie, daarna met de hand ingevuld voor dit blad. Normaal, behoudens uitzondering, hoogstens drie aanvallen, drie weerstanden en drie gevoeligheden: louter een indicatieve richtlijn, niets wordt geblokkeerd.")}</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            <TraitEditor id="attaques" langue={language} titre={L("Attaques spéciales", "Special attacks", "Speciale aanvallen")} valeur={fiche.attaques} onChange={(attaques) => maj({ attaques })} />
            <TraitEditor id="resistances" langue={language} titre={L("Résistances et immunités", "Resistances and immunities", "Weerstanden en immuniteiten")} valeur={fiche.resistances} onChange={(resistances) => maj({ resistances })} />
            <TraitEditor id="sensibilites" langue={language} titre={L("Sensibilités", "Sensitivities", "Gevoeligheden")} aide={L("Les attaques et sorts qui blessent la créature.", "The attacks and spells that wound the creature.", "De aanvallen en spreuken die het wezen verwonden.")} valeur={fiche.sensibilites} onChange={(sensibilites) => maj({ sensibilites })} />
          </CardContent>
        </Card>

        <Card className="ornament-border">
          <CardHeader><CardTitle>{L("6. Valeurs de la fiche", "6. Sheet values", "6. Waarden van het blad")}</CardTitle>
            <CardDescription>{L("Calculées comme à la création ; saisissez un nombre pour remplacer le calcul, videz le champ pour y revenir.", "Calculated as at creation; type a number to replace the calculation, empty the field to return to it.", "Berekend zoals bij de creatie; typ een getal om de berekening te vervangen, maak het veld leeg om terug te keren.")}</CardDescription></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {CLES_VALEURS.map((k) => (
              <div key={k} className="space-y-1">
                <Label htmlFor={`fs-val-${k}`}>{libellesValeurs[k]}</Label>
                <Input id={`fs-val-${k}`} type="number" min={0} max={9999} placeholder={String(calcule[k])} value={fiche.manuel[k] ?? ""}
                  onChange={(e) => {
                    const manuel = { ...fiche.manuel };
                    if (e.target.value === "") delete manuel[k]; else manuel[k] = Math.max(0, Math.min(9999, Math.round(Number(e.target.value) || 0)));
                    maj({ manuel });
                  }} />
                <p className="text-xs text-muted-foreground">{L("Calcul", "Calculated", "Berekend")} : {calcule[k]}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="ornament-border">
          <CardHeader><CardTitle>{L("7. Notes de scénarisation", "7. Scenario notes", "7. Scenarionotities")}</CardTitle>
            <CardDescription>{L("Imprimées dans le cadre « Remarques » de la fiche.", "Printed in the “Remarks” box of the sheet.", "Afgedrukt in het vak ‘Opmerkingen’ van het blad.")}</CardDescription></CardHeader>
          <CardContent><Textarea rows={4} maxLength={600} value={fiche.notes} onChange={(e) => maj({ notes: e.target.value })} aria-label={L("Notes de scénarisation", "Scenario notes", "Scenarionotities")} /></CardContent>
        </Card>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-4 self-start">
        <Card className="ornament-border">
          <CardHeader className="pb-2"><CardTitle className="text-lg">{L("Récapitulatif", "Summary", "Overzicht")}</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div data-testid="cout-indicatif">
              <div className="font-semibold">{L("Total indicatif", "Indicative total", "Indicatief totaal")} : {cout.total} {L("pts", "pts", "ptn")}</div>
              <div className="text-xs text-muted-foreground">
                {L("Compétences", "Skills", "Vaardigheden")} {cout.competences} + {L("sorts", "spells", "spreuken")} {cout.sorts}
                {cout.horsBareme > 0 && ` · ${cout.horsBareme} ${L("compétence(s) PNJ/Orga hors barème", "NPC/Orga skill(s) off scale", "NPC/Orga-vaardighe(i)d(en) buiten schaal")}`}
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="fs-statut">{L("Statut", "Status", "Status")}</Label>
              <select id="fs-statut" className={selectCls} value={statut} disabled={!peutStatut} onChange={(e) => { setStatut(e.target.value as StatutFiche); setModifiee(true); }}>
                {(Object.keys(STATUTS_FICHE) as StatutFiche[]).map((k) => <option key={k} value={k}>{STATUTS_FICHE[k][language]}</option>)}
              </select>
              {!peutStatut && <p className="text-xs text-muted-foreground">{L("Seul l'auteur de la fiche ou le compte Organisation peut changer son statut.", "Only the sheet's author or the Organisation account can change its status.", "Alleen de auteur van het blad of het Organisatie-account kan de status wijzigen.")}</p>}
            </div>
            <Button className="w-full gap-2" disabled={enregistrer.isPending} onClick={() => enregistrer.mutate()}><Save className="h-4 w-4" />{L("Enregistrer la fiche", "Save sheet", "Blad opslaan")}</Button>
            {modifiee && <p className="text-xs text-muted-foreground">{L("Modifications non enregistrées.", "Unsaved changes.", "Niet-opgeslagen wijzigingen.")}</p>}
            <div className="flex flex-wrap gap-2"><FicheSpecialeActions compact fiche={fiche} contact={ligne.data?.cree_par_email || acces?.email || ""} /></div>
            <p className="text-xs text-muted-foreground">{L("Fiche imprimée en", "Sheet printed in", "Blad afgedrukt in het")} {lf === "fr" ? "français" : lf === "en" ? "English" : "Nederlands"}.</p>
          </CardContent>
        </Card>
        {avis.length > 0 && (
          <Card data-testid="avis-fiche">
            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><TriangleAlert className="h-4 w-4 text-primary" />{L("Avis (non bloquants)", "Notices (non-blocking)", "Meldingen (niet-blokkerend)")}</CardTitle></CardHeader>
            <CardContent><ul className="list-disc pl-4 space-y-1 text-xs">{avis.map((a) => <li key={a}>{a}</li>)}</ul></CardContent>
          </Card>
        )}
      </aside>
    </div>
  );
};

const FicheSpecialeEditeur = () => {
  const { L } = useTri();
  const { id } = useParams();
  const nouvelle = id === "nouvelle";
  const valide = nouvelle || (!!id && UUID.test(id));
  return (
    <OrgaGarde titre={nouvelle ? L("Nouvelle fiche spéciale", "New special sheet", "Nieuw speciaal blad") : L("Fiche spéciale", "Special sheet", "Speciaal blad")} retour="/orga/fiches-speciales">
      {valide ? <Editeur key={id} id={nouvelle ? null : id!} /> : <p>{L("Cette fiche spéciale n'existe pas.", "This special sheet does not exist.", "Dit speciale blad bestaat niet.")}</p>}
    </OrgaGarde>
  );
};

export default FicheSpecialeEditeur;
