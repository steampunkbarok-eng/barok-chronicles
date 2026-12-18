import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ECOLES_MENTION } from "@/data/magieInterdite";
import { elementPersoVide, magiePersoVide, MAX_ELEMENTS_PERSO, MAX_MAGIES_PERSO, type ElementPerso, type Lang, type MagiePerso } from "@/lib/ficheSpeciale";

interface Props { langue: Lang; langueFiche: Lang; valeur: MagiePerso[]; onChange: (m: MagiePerso[]) => void }
type Genre = "sorts" | "rituels" | "enchantements";
const LETTRE: Record<Genre, "s" | "r" | "e"> = { sorts: "s", rituels: "r", enchantements: "e" };
const selectCls = "h-9 rounded-md border border-input bg-background px-2 text-sm";

/** Magies à configurer soi-même : on nomme l'école, puis on invente ses sortilèges, rituels et enchantements. */
export const MagiesPersoEditor = ({ langue, langueFiche, valeur, onChange }: Props) => {
  const L = (fr: string, en: string, nl: string) => ({ fr, en, nl }[langue]);
  const majMagie = (id: string, p: Partial<MagiePerso>) => onChange(valeur.map((m) => (m.id === id ? { ...m, ...p } : m)));
  const majElement = (m: MagiePerso, genre: Genre, id: string, p: Partial<ElementPerso>) =>
    majMagie(m.id, { [genre]: m[genre].map((x) => (x.id === id ? { ...x, ...p } : x)) } as Partial<MagiePerso>);
  const plein = valeur.length >= MAX_MAGIES_PERSO;
  const titres: Record<Genre, string> = {
    sorts: L("Sortilèges", "Spells", "Spreuken"), rituels: L("Rituels magiques", "Magical rituals", "Magische rituelen"), enchantements: L("Enchantements", "Enchantments", "Betoveringen"),
  };
  const ajouts: Record<Genre, string> = {
    sorts: L("Ajouter un sortilège", "Add a spell", "Spreuk toevoegen"), rituels: L("Ajouter un rituel", "Add a ritual", "Ritueel toevoegen"), enchantements: L("Ajouter un enchantement", "Add an enchantment", "Betovering toevoegen"),
  };

  return (
    <div className="space-y-3 rounded-lg border border-primary/25 bg-primary/5 p-3" data-testid="magies-perso">
      <div>
        <h4 className="font-semibold">{L("Magies à configurer soi-même", "Magics to configure yourself", "Zelf in te stellen magieën")}</h4>
        <p className="text-xs text-muted-foreground">
          {L(
            "Nommez une magie nouvelle (par exemple la Thaumaturgie), puis inventez ses sortilèges, rituels et enchantements. Tout ce qui est nommé ici s'imprime sur la fiche, tel que vous l'écrivez ; un sortilège compte 1 point par niveau dans le total indicatif.",
            "Name a new magic (Thaumaturgy, for example), then invent its spells, rituals and enchantments. Everything named here is printed on the sheet exactly as you write it; a spell counts 1 point per level in the indicative total.",
            "Geef een nieuwe magie een naam (bijvoorbeeld Thaumaturgie) en bedenk dan haar spreuken, rituelen en betoveringen. Alles wat hier een naam krijgt, wordt op het blad afgedrukt zoals je het schrijft; een spreuk telt 1 punt per niveau in het indicatieve totaal.",
          )}
        </p>
      </div>

      {valeur.map((m, i) => (
        <fieldset key={m.id} className="space-y-3 rounded-lg border border-border bg-background p-3" data-testid={`magie-perso-${i}`}>
          <legend className="px-1 text-sm font-semibold">{m.nom.trim() || L("Nouvelle magie", "New magic", "Nieuwe magie")}</legend>
          <div className="grid gap-2 md:grid-cols-[1fr_auto]">
            <div className="space-y-1">
              <Label htmlFor={`mp-nom-${m.id}`}>{L("Nom de la magie", "Name of the magic", "Naam van de magie")}</Label>
              <Input id={`mp-nom-${m.id}`} maxLength={40} list="mp-suggestions" value={m.nom} placeholder={L("Thaumaturgie", "Thaumaturgy", "Thaumaturgie")} onChange={(e) => majMagie(m.id, { nom: e.target.value })} />
            </div>
            <Button type="button" variant="outline" size="sm" className="self-end gap-1" onClick={() => onChange(valeur.filter((x) => x.id !== m.id))}>
              <Trash2 className="h-4 w-4" />{L("Retirer cette magie", "Remove this magic", "Deze magie verwijderen")}
            </Button>
          </div>
          <div className="space-y-1">
            <Label htmlFor={`mp-desc-${m.id}`}>{L("Description (pour l'Organisation, non imprimée)", "Description (for the Organisation, not printed)", "Beschrijving (voor de Organisatie, niet afgedrukt)")}</Label>
            <Textarea id={`mp-desc-${m.id}`} rows={2} maxLength={400} value={m.description} onChange={(e) => majMagie(m.id, { description: e.target.value })} />
          </div>
          {(["sorts", "rituels", "enchantements"] as Genre[]).map((genre) => (
            <div key={genre} className="space-y-1" data-testid={`magie-perso-${i}-${genre}`}>
              <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{titres[genre]} ({m[genre].length})</div>
              {m[genre].map((x, n) => (
                <div key={x.id} className="grid gap-1 md:grid-cols-[auto_1fr_1.4fr_auto] items-center">
                  {genre === "sorts" ? (
                    <select className={selectCls} aria-label={`${L("Niveau", "Level", "Niveau")} — ${titres[genre]} ${n + 1}`} value={x.niveau || 1} onChange={(e) => majElement(m, genre, x.id, { niveau: Number(e.target.value) })}>
                      {[1, 2, 3, 4].map((niv) => <option key={niv} value={niv}>{L("Niv.", "Lvl", "Niv.")} {niv}</option>)}
                    </select>
                  ) : <span />}
                  <Input maxLength={34} value={x.nom} aria-label={`${L("Nom", "Name", "Naam")} — ${titres[genre]} ${n + 1}`} placeholder={L("Nom", "Name", "Naam")} onChange={(e) => majElement(m, genre, x.id, { nom: e.target.value })} />
                  <Input maxLength={300} value={x.detail} aria-label={`${L("Note", "Note", "Notitie")} — ${titres[genre]} ${n + 1}`} placeholder={L("Portée, annonce, durée, effet, coût…", "Range, call, duration, effect, cost…", "Bereik, aankondiging, duur, effect, kost…")} onChange={(e) => majElement(m, genre, x.id, { detail: e.target.value })} />
                  <Button type="button" variant="ghost" size="icon" aria-label={`${L("Retirer", "Remove", "Verwijderen")} — ${titres[genre]} ${n + 1}`} onClick={() => majMagie(m.id, { [genre]: m[genre].filter((y) => y.id !== x.id) } as Partial<MagiePerso>)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" className="gap-1" disabled={m[genre].length >= MAX_ELEMENTS_PERSO}
                onClick={() => majMagie(m.id, { [genre]: [...m[genre], elementPersoVide(m.id, LETTRE[genre])] } as Partial<MagiePerso>)}>
                <Plus className="h-4 w-4" />{ajouts[genre]}
              </Button>
            </div>
          ))}
        </fieldset>
      ))}
      <datalist id="mp-suggestions">{ECOLES_MENTION.map((e) => <option key={e.id} value={e.nom[langueFiche]} />)}</datalist>

      <Button type="button" className="gap-1" disabled={plein} onClick={() => onChange([...valeur, magiePersoVide()])} data-testid="ajouter-magie-perso">
        <Plus className="h-4 w-4" />{L("Créer une magie", "Create a magic", "Magie aanmaken")}
      </Button>
      {plein && <p className="text-xs text-muted-foreground">{L(`${MAX_MAGIES_PERSO} magies au plus par fiche.`, `${MAX_MAGIES_PERSO} magics at most per sheet.`, `Hoogstens ${MAX_MAGIES_PERSO} magieën per blad.`)}</p>}

      <details>
        <summary className="cursor-pointer text-sm font-semibold">
          {L("Écoles sans mécanique publiée", "Schools with no published mechanics", "Scholen zonder gepubliceerde regels")} ({ECOLES_MENTION.length})
        </summary>
        <p className="mt-1 text-xs text-muted-foreground">
          {L("Leur contenu se découvre en jeu : partez de l'une d'elles pour inventer ses sortilèges, rituels et enchantements.", "Their content is discovered in play: start from one of them to invent its spells, rituals and enchantments.", "Hun inhoud wordt in het spel ontdekt: vertrek van een ervan om haar spreuken, rituelen en betoveringen te bedenken.")}
        </p>
        <ul className="mt-2 space-y-2">
          {ECOLES_MENTION.map((e) => (
            <li key={e.id} className="flex flex-wrap items-start justify-between gap-2 rounded border border-border bg-background p-2 text-sm">
              <span className="min-w-0 flex-1">
                <span className="font-medium">{e.nom[langue]}</span> <span className="text-xs text-muted-foreground">— {e.statut[langue]} · {e.etat[langue]}</span>
                <span className="block text-xs text-muted-foreground">{e.description[langue]}</span>
              </span>
              <Button type="button" variant="outline" size="sm" disabled={plein} data-testid={`configurer-${e.id}`}
                onClick={() => onChange([...valeur, magiePersoVide(e.nom[langueFiche], e.description[langueFiche])])}>
                {L("Configurer", "Configure", "Instellen")}
              </Button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
};
