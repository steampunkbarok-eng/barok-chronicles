import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, ExternalLink } from "lucide-react";
import { ECOLES_MAGIE } from "@/data/magieData";
import {
  ChoixMagie, RITUELS_PAR_ECOLE, LIEN_REGLES_DRIVE, accesMagie, avertissementEcole, ecoleChoisissable, ecoleRituelChoisissable, ecoleDe,
  ecolesRituels, ecolesSorts, getEcole, niveauMaxEcole, rituelAjoutable, sortAjoutable, sortRetirable,
} from "@/lib/magie";

type Lang = "fr" | "en" | "nl";

interface Props {
  language: Lang;
  competences: string[];
  espece: string;
  choix: ChoixMagie;
  coutSorts: number;
  /** Sorts enregistrés sans nom sur une ancienne fiche. */
  sortsSansNom: number;
  niveauxGratuitsRestants: number;
  niveauxGratuitsDisponibles: number;
  onEcole: (index: number, ecoleId: string) => void;
  onEcoleRituel: (index: number, ecoleId: string) => void;
  onSort: (sortId: string) => void;
  onRituel: (rituelId: string) => void;
}

const AUCUNE = "aucune";

/** Lien vers les livrets de règles hébergés sur le Drive de Barok GN. */
export const LienReglesDrive = ({ language, className = "" }: { language: Lang; className?: string }) => (
  <a href={LIEN_REGLES_DRIVE} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 underline text-primary ${className}`}>
    <BookOpen className="h-4 w-4" />
    {{ fr: "Consulter les livrets de règles sur le Drive", en: "Read the rulebooks on the Drive", nl: "Raadpleeg de regelboeken op de Drive" }[language]}
    <ExternalLink className="h-3 w-3" />
  </a>
);

export const MagieSelector = ({
  language, competences, espece, choix, coutSorts, sortsSansNom, niveauxGratuitsRestants, niveauxGratuitsDisponibles, onEcole, onEcoleRituel, onSort, onRituel,
}: Props) => {
  const L = (fr: string, en: string, nl: string) => ({ fr, en, nl }[language]);
  const acces = accesMagie(competences, espece);
  const ecolesRit = choix.ecolesRit || [];
  const opposeesRit = ecolesRit.length === 2 && getEcole(ecolesRit[0])?.opposition.includes(ecolesRit[1]);
  const aMagie = acces.choisitEcoles || acces.choisitEcolesRituels || acces.guerisseur || acces.initie || acces.ceremonialiste;
  const eSorts = ecolesSorts(choix, competences, espece);
  const eRituels = ecolesRituels(choix, competences, espece);
  const opposees = choix.ecoles.length === 2 && getEcole(choix.ecoles[0])?.opposition.includes(choix.ecoles[1]);
  const automatiques = [
    acces.guerisseur && L("Guérisseur : sorts de Guérison", "Healer: Healing spells", "Genezer: spreuken van Genezing"),
    acces.initie && L("Initié : sorts et rituels d'Alchimie", "Initiate: Alchemy spells and rituals", "Ingewijde: spreuken en rituelen van Alchemie"),
    acces.ceremonialiste && L("Cérémonialiste : rituels d'Arcanes", "Ceremonialist: Arcana rituals", "Ceremoniemeester: rituelen van Arcanen"),
  ].filter(Boolean) as string[];

  return (
    <Card className="ornament-border" data-testid="magie-selector">
      <CardHeader>
        <CardTitle>{L("Écoles, sortilèges et rituels", "Schools, spells and rituals", "Scholen, spreuken en rituelen")}</CardTitle>
        <CardDescription className="space-y-2">
          <span className="block">
            {L(
              "Un sort coûte 1 point de création par niveau (niveau 1 = 1 pt, niveau 2 = 2 pts, niveau 3 = 3 pts, niveau 4 = 4 pts). Aucun sort n'est gratuit ; pour apprendre un niveau, il faut déjà connaître un sort du niveau inférieur de la même école.",
              "A spell costs 1 creation point per level (level 1 = 1 pt, level 2 = 2 pts, level 3 = 3 pts, level 4 = 4 pts). No spell is free; to learn a level you must already know a spell of the level below in the same school.",
              "Een spreuk kost 1 creatiepunt per niveau (niveau 1 = 1 pt, niveau 2 = 2 ptn, niveau 3 = 3 ptn, niveau 4 = 4 ptn). Geen enkele spreuk is gratis; om een niveau te leren moet je al een spreuk van het lagere niveau van dezelfde school kennen.",
            )}
          </span>
          <span className="block">
            {L(
              `Rituels : ${RITUELS_PAR_ECOLE} rituels au choix par école sont connus à la création, sans point de création. En jeu, chaque rituel se paie en cartes Foi (coût indiqué).`,
              `Rituals: ${RITUELS_PAR_ECOLE} rituals of your choice per school are known at creation, at no creation-point cost. In play, each ritual is paid in Faith cards (cost shown).`,
              `Rituelen: ${RITUELS_PAR_ECOLE} rituelen naar keuze per school zijn gekend bij de creatie, zonder creatiepunten. In het spel betaal je elk ritueel met Geloofskaarten (kost vermeld).`,
            )}
          </span>
          <span className="block font-medium text-foreground" data-testid="magie-cout">
            {L("Coût des sorts", "Spell cost", "Kost van de spreuken")} : {coutSorts} {L("pts", "pts", "ptn")}
            {niveauxGratuitsDisponibles > 0 && ` — ${L("niveaux gratuits (événements)", "free levels (events)", "gratis niveaus (evenementen)")} : ${niveauxGratuitsRestants}/${niveauxGratuitsDisponibles}`}
          </span>
          <LienReglesDrive language={language} className="text-sm" />
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {!aMagie && (
          <p className="text-sm text-muted-foreground">
            {L(
              "Sans compétence magique, les tableaux de sortilèges et de rituels apparaîtront vides sur la fiche, à remplir lors de l'apprentissage en jeu.",
              "Without a magic skill, the spell and ritual tables will appear empty on the sheet, to be filled in when learning in play.",
              "Zonder magische vaardigheid verschijnen de tabellen voor spreuken en rituelen leeg op het blad, om in te vullen bij het leren in het spel.",
            )}
          </p>
        )}

        {sortsSansNom > 0 && (
          <p className="text-sm p-3 rounded-lg border border-border bg-accent/20">
            {L(
              `Cette fiche compte ${sortsSansNom} sort(s) enregistré(s) sans nom. Sélectionnez-les ci-dessous : le coût sera recalculé d'après votre sélection.`,
              `This sheet has ${sortsSansNom} spell(s) recorded without a name. Select them below: the cost will be recalculated from your selection.`,
              `Dit blad telt ${sortsSansNom} spreuk(en) zonder naam. Selecteer ze hieronder: de kost wordt herberekend volgens je selectie.`,
            )}
          </p>
        )}

        {acces.choisitEcoles && (
          <div className="space-y-2" data-testid="ecoles-sorts">
            <div>
              <h4 className="font-semibold">{L("Écoles de sortilèges", "Spell schools", "Spreukenscholen")}</h4>
              <p className="text-xs text-muted-foreground">
                {L(
                  "Tisseur ou Clerc : ces deux écoles ouvrent uniquement des sortilèges. Les rituels sont une pratique distincte, ouverte par Ritualiste ou Cérémonialiste.",
                  "Weaver or Cleric: these two schools only open spells. Rituals are a separate practice, opened by Ritualist or Ceremonialist.",
                  "Spreukwever of Clericus: deze twee scholen openen alleen spreuken. Rituelen zijn een aparte praktijk, geopend door Ritualist of Ceremoniemeester.",
                )}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[0, 1].map((index) => {
                const verrouillee = index === 0 && !!acces.ecoleImposee;
                return (
                  <div key={index} className="space-y-2">
                    <Label>{L("École de sortilèges", "Spell school", "Spreukenschool")} {index + 1}{verrouillee ? ` (${L("imposée", "imposed", "opgelegd")})` : ""}</Label>
                    <Select value={choix.ecoles[index] || AUCUNE} disabled={verrouillee} onValueChange={(v) => onEcole(index, v === AUCUNE ? "" : v)}>
                      <SelectTrigger data-testid={`ecole-${index + 1}`}><SelectValue /></SelectTrigger>
                      <SelectContent className="max-h-[400px]">
                        <SelectItem value={AUCUNE}>{L("— Aucune —", "— None —", "— Geen —")}</SelectItem>
                        {ECOLES_MAGIE.map((e) => {
                          const v = ecoleChoisissable(e.id, competences, espece);
                          const prise = choix.ecoles.includes(e.id) && choix.ecoles[index] !== e.id;
                          const note = v.raison?.[language] || avertissementEcole(e.id)?.[language];
                          return (
                            <SelectItem key={e.id} value={e.id} disabled={!v.ok || prise}>
                              {e.titre[language]}{note ? ` — ${note}` : ""}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                );
              })}
            </div>
            {opposees && (
              <p className="text-xs text-destructive">
                {L(
                  "Ces deux écoles sont opposées : en jeu, apprendre de nouveaux sorts ou rituels d'une école opposée prend deux fois plus de temps.",
                  "These two schools are opposed: in play, learning new spells or rituals of an opposed school takes twice as long.",
                  "Deze twee scholen zijn tegengesteld: in het spel duurt het leren van nieuwe spreuken of rituelen van een tegengestelde school dubbel zo lang.",
                )}
              </p>
            )}
            {espece === "Korrigans" && acces.tisseur && (
              <p className="text-xs text-muted-foreground">{L("Korrigans : Lyrisme sur 4 niveaux, deuxième école limitée au niveau 2.", "Korrigans: Lyricism on 4 levels, second school limited to level 2.", "Korrigans: Lyriek op 4 niveaus, tweede school beperkt tot niveau 2.")}</p>
            )}
          </div>
        )}

        {acces.choisitEcolesRituels && (
          <div className="space-y-2" data-testid="ecoles-rituels">
            <div>
              <h4 className="font-semibold">{L("Écoles de rituels", "Ritual schools", "Rituelenscholen")}</h4>
              <p className="text-xs text-muted-foreground">
                {L(
                  "Ritualiste : choisissez librement deux écoles de rituels, indépendantes de vos écoles de sortilèges (elles peuvent être les mêmes ou d'autres).",
                  "Ritualist: freely choose two ritual schools, independent of your spell schools (they may be the same or different).",
                  "Ritualist: kies vrij twee rituelenscholen, los van je spreukenscholen (ze mogen dezelfde of andere zijn).",
                )}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[0, 1].map((index) => (
                <div key={index} className="space-y-2">
                  <Label>{L("École de rituels", "Ritual school", "Rituelenschool")} {index + 1}</Label>
                  <Select value={ecolesRit[index] || AUCUNE} onValueChange={(v) => onEcoleRituel(index, v === AUCUNE ? "" : v)}>
                    <SelectTrigger data-testid={`ecole-rituel-${index + 1}`}><SelectValue /></SelectTrigger>
                    <SelectContent className="max-h-[400px]">
                      <SelectItem value={AUCUNE}>{L("— Aucune —", "— None —", "— Geen —")}</SelectItem>
                      {ECOLES_MAGIE.map((e) => {
                        const v = ecoleRituelChoisissable(e.id, espece);
                        const prise = ecolesRit.includes(e.id) && ecolesRit[index] !== e.id;
                        const note = v.raison?.[language] || avertissementEcole(e.id)?.[language];
                        return (
                          <SelectItem key={e.id} value={e.id} disabled={!v.ok || prise}>
                            {e.titre[language]}{note ? ` — ${note}` : ""}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
            {opposeesRit && (
              <p className="text-xs text-destructive">
                {L(
                  "Ces deux écoles sont opposées : en jeu, apprendre de nouveaux rituels d'une école opposée prend deux fois plus de temps.",
                  "These two schools are opposed: in play, learning new rituals of an opposed school takes twice as long.",
                  "Deze twee scholen zijn tegengesteld: in het spel duurt het leren van nieuwe rituelen van een tegengestelde school dubbel zo lang.",
                )}
              </p>
            )}
          </div>
        )}

        {automatiques.length > 0 && (
          <ul className="text-sm list-disc pl-5 text-muted-foreground">
            {automatiques.map((a) => <li key={a}>{a}</li>)}
          </ul>
        )}

        {eSorts.map((id) => {
          const ecole = getEcole(id)!;
          const choisis = choix.sorts.filter((s) => ecoleDe(s) === id).length;
          return (
            <details key={`s-${id}`} open className="rounded-lg border border-border p-3" data-testid={`sorts-${id}`}>
              <summary className="cursor-pointer font-semibold">
                {L("Sortilèges", "Spells", "Spreuken")} — {ecole.titre[language]} <span className="text-primary">({choisis})</span>
              </summary>
              <div className="mt-3 space-y-3">
                {[1, 2, 3, 4].filter((n) => n <= niveauMaxEcole(id, espece)).map((niveau) => (
                  <div key={niveau}>
                    <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">
                      {L("Niveau", "Level", "Niveau")} {niveau} — {niveau} {L(niveau > 1 ? "pts/sort" : "pt/sort", niveau > 1 ? "pts/spell" : "pt/spell", niveau > 1 ? "ptn/spreuk" : "pt/spreuk")}
                    </div>
                    <div className="space-y-1">
                      {ecole.sorts.filter((s) => s.niveau === niveau).map((s) => {
                        const coche = choix.sorts.includes(s.id);
                        const verdict = coche ? sortRetirable(s.id, choix) : sortAjoutable(s.id, choix, competences, espece);
                        return (
                          <label key={s.id} className={`flex items-start gap-2 text-sm rounded p-1.5 ${coche ? "bg-accent/30" : ""} ${verdict.ok ? "cursor-pointer" : "opacity-60"}`}>
                            <input type="checkbox" className="h-4 w-4 mt-0.5 shrink-0" checked={coche} disabled={!verdict.ok} onChange={() => onSort(s.id)} data-testid={`sort-${s.id}`} />
                            <span>
                              <span className="font-medium">{s.nom[language]}</span>
                              <span className="block text-xs text-muted-foreground">{s.detail[language]}</span>
                              {!verdict.ok && verdict.raison && <span className="block text-xs text-destructive">{verdict.raison[language]}</span>}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          );
        })}

        {eRituels.map((id) => {
          const ecole = getEcole(id)!;
          const choisis = choix.rituels.filter((r) => ecoleDe(r) === id).length;
          return (
            <details key={`r-${id}`} open className="rounded-lg border border-border p-3" data-testid={`rituels-${id}`}>
              <summary className="cursor-pointer font-semibold">
                {L("Rituels", "Rituals", "Rituelen")} — {ecole.titre[language]} <span className="text-primary">({choisis}/{RITUELS_PAR_ECOLE})</span>
              </summary>
              <div className="mt-3 space-y-1">
                {ecole.rituels.map((r) => {
                  const coche = choix.rituels.includes(r.id);
                  const verdict = coche ? { ok: true as const, raison: undefined } : rituelAjoutable(r.id, choix, competences, espece);
                  return (
                    <label key={r.id} className={`flex items-start gap-2 text-sm rounded p-1.5 ${coche ? "bg-accent/30" : ""} ${verdict.ok ? "cursor-pointer" : "opacity-60"}`}>
                      <input type="checkbox" className="h-4 w-4 mt-0.5 shrink-0" checked={coche} disabled={!verdict.ok} onChange={() => onRituel(r.id)} data-testid={`rituel-${r.id}`} />
                      <span>
                        <span className="font-medium">{r.nom[language]}{r.alerte ? " ⚠️" : ""}</span>
                        <span className="block text-xs text-muted-foreground">{r.detail[language]}</span>
                      </span>
                    </label>
                  );
                })}
                <p className="text-xs text-muted-foreground pt-1">⚠️ = {L("prévenir les Argousin-es avant le rituel", "tell the Argousines before the ritual", "verwittig de Argousines vóór het ritueel")}</p>
              </div>
            </details>
          );
        })}
      </CardContent>
    </Card>
  );
};
