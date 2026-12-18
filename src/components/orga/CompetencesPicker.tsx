import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { competencesDisponibles } from "@/data/competences";
import { CATEGORIES_ORGA, COMPETENCES_ORGA } from "@/data/competencesOrga";
import { translateGameData } from "@/i18n/gameData";
import { idOrga, type Lang } from "@/lib/ficheSpeciale";

interface Props {
  langue: Lang;
  valeur: string[];
  onToggle: (cle: string) => void;
  gratuites?: string[];
  interdites?: string[];
  testId?: string;
}

interface Ligne { cle: string; nom: string; effet: string; note: string; cout: string }

/** Toutes les compétences : celles de la création, puis les douze familles du livret PNJ / Orga / Argousin. */
export const CompetencesPicker = ({ langue, valeur, onToggle, gratuites = [], interdites = [], testId = "competences" }: Props) => {
  const L = (fr: string, en: string, nl: string) => ({ fr, en, nl }[langue]);
  const [recherche, setRecherche] = useState("");
  const groupes = useMemo(() => {
    const g: { id: string; titre: string; lignes: Ligne[] }[] = [];
    const creation = new Map<string, Ligne[]>();
    competencesDisponibles.forEach((c) => {
      const lignes = creation.get(c.categorie) || [];
      lignes.push({
        cle: c.nom, nom: translateGameData(c.nom, "competence", langue), effet: translateGameData(c.effet, "effet", langue),
        note: c.prerequis ? `${L("Prérequis", "Prerequisite", "Vereiste")} : ${c.prerequis.split("+").map((p) => translateGameData(p.trim(), "competence", langue)).join(" + ")}` : "",
        cout: `${c.cout} ${L("pt(s)", "pt(s)", "pt(n)")}`,
      });
      creation.set(c.categorie, lignes);
    });
    creation.forEach((lignes, cat) => g.push({ id: `c-${cat}`, titre: `${L("Création", "Creation", "Creatie")} — ${translateGameData(cat, "categorie", langue)}`, lignes }));
    Object.entries(CATEGORIES_ORGA).forEach(([cat, titre]) => {
      g.push({
        id: `o-${cat}`, titre: `${L("PNJ / Orga", "NPC / Orga", "NPC / Orga")} — ${titre[langue]}`,
        lignes: COMPETENCES_ORGA.filter((c) => c.cat === cat).map((c) => ({
          cle: idOrga(c.id), nom: c.nom[langue], effet: c.effet[langue], note: c.mention[langue], cout: L("hors barème", "off scale", "buiten schaal"),
        })),
      });
    });
    return g;
  }, [langue]);
  const filtre = recherche.trim().toLowerCase();
  return (
    <div className="space-y-2" data-testid={testId}>
      <Input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder={L("Rechercher une compétence…", "Search a skill…", "Zoek een vaardigheid…")} aria-label={L("Rechercher une compétence", "Search a skill", "Zoek een vaardigheid")} />
      {groupes.map((g) => {
        const lignes = filtre ? g.lignes.filter((l) => `${l.nom} ${l.effet}`.toLowerCase().includes(filtre)) : g.lignes;
        if (!lignes.length) return null;
        const choisies = g.lignes.filter((l) => valeur.includes(l.cle)).length;
        return (
          <details key={g.id} open={!!filtre} className="rounded-lg border border-border p-3">
            <summary className="cursor-pointer font-semibold text-sm">{g.titre} <span className="text-primary">({choisies}/{g.lignes.length})</span></summary>
            <div className="mt-2 space-y-1">
              {lignes.map((l) => {
                const coche = valeur.includes(l.cle);
                return (
                  <label key={l.cle} className={`flex items-start gap-2 text-sm rounded p-1.5 cursor-pointer ${coche ? "bg-accent/30" : ""}`}>
                    <input type="checkbox" className="h-4 w-4 mt-0.5 shrink-0" checked={coche} onChange={() => onToggle(l.cle)} data-testid={`comp-${l.cle}`} />
                    <span>
                      <span className="font-medium">{l.nom}</span> <span className="text-xs text-muted-foreground">— {l.cout}</span>
                      {gratuites.includes(l.cle) && <span className="ml-1 text-xs text-primary">({L("gratuite pour l'espèce", "free for the species", "gratis voor de soort")})</span>}
                      {interdites.includes(l.cle) && <span className="ml-1 text-xs text-destructive">({L("interdite à l'espèce", "forbidden to the species", "verboden voor de soort")})</span>}
                      {l.note && <span className="block text-xs italic text-muted-foreground">{l.note}</span>}
                      <span className="block text-xs text-muted-foreground">{l.effet}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
};
