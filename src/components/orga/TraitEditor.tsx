import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ECOLES_MAGIE } from "@/data/magieData";
import { ANNONCES, type Lang, type Trait } from "@/lib/ficheSpeciale";

interface Props { id: string; titre: string; aide?: string; langue: Lang; valeur: Trait; onChange: (t: Trait) => void }

const basculer = (liste: string[], v: string) => (liste.includes(v) ? liste.filter((x) => x !== v) : [...liste, v]);

/** Attaques spéciales, résistances ou sensibilités : annonces et écoles à cocher, plus texte libre. */
export const TraitEditor = ({ id, titre, aide, langue, valeur, onChange }: Props) => {
  const L = (fr: string, en: string, nl: string) => ({ fr, en, nl }[langue]);
  const puce = (actif: boolean) => `cursor-pointer rounded border px-2 py-0.5 text-xs ${actif ? "border-primary bg-primary/15 font-semibold" : "border-border text-muted-foreground"}`;
  return (
    <fieldset className="rounded-lg border border-border p-3 space-y-2" data-testid={`trait-${id}`}>
      <legend className="px-1 font-semibold text-sm">{titre}</legend>
      {aide && <p className="text-xs text-muted-foreground">{aide}</p>}
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">{L("Annonces", "Calls", "Aankondigingen")}</div>
        <div className="flex flex-wrap gap-1">
          {ANNONCES.map((a) => (
            <label key={a} className={puce(valeur.annonces.includes(a))}>
              <input type="checkbox" className="sr-only" checked={valeur.annonces.includes(a)} onChange={() => onChange({ ...valeur, annonces: basculer(valeur.annonces, a) })} />
              {a}
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">{L("Écoles de magie", "Schools of magic", "Magiescholen")}</div>
        <div className="flex flex-wrap gap-1">
          {ECOLES_MAGIE.map((e) => (
            <label key={e.id} className={puce(valeur.ecoles.includes(e.id))}>
              <input type="checkbox" className="sr-only" checked={valeur.ecoles.includes(e.id)} onChange={() => onChange({ ...valeur, ecoles: basculer(valeur.ecoles, e.id) })} />
              {e.nom[langue]}
            </label>
          ))}
        </div>
      </div>
      <details>
        <summary className="cursor-pointer text-xs font-bold uppercase tracking-wide text-muted-foreground">
          {L("Sorts précis", "Specific spells", "Specifieke spreuken")} ({valeur.sorts.length})
        </summary>
        <div className="mt-1 space-y-1">
          {ECOLES_MAGIE.filter((e) => e.sorts.length).map((e) => (
            <div key={e.id} className="flex flex-wrap items-center gap-1">
              <span className="text-xs font-semibold w-28 shrink-0">{e.nom[langue]}</span>
              {e.sorts.map((so) => (
                <label key={so.id} className={puce(valeur.sorts.includes(so.id))}>
                  <input type="checkbox" className="sr-only" checked={valeur.sorts.includes(so.id)} onChange={() => onChange({ ...valeur, sorts: basculer(valeur.sorts, so.id) })} />
                  {so.nom[langue]}
                </label>
              ))}
            </div>
          ))}
        </div>
      </details>
      <div className="space-y-1">
        <Label htmlFor={`trait-texte-${id}`} className="text-xs">{L("Précisions (sorts, effets, conditions)", "Details (spells, effects, conditions)", "Details (spreuken, effecten, voorwaarden)")}</Label>
        <Textarea id={`trait-texte-${id}`} rows={2} maxLength={400} value={valeur.texte} onChange={(e) => onChange({ ...valeur, texte: e.target.value })} />
      </div>
    </fieldset>
  );
};
