import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { especes, type Espece } from "@/data/especes";
import { translateGameData } from "@/i18n/gameData";
import { useTri } from "@/i18n/tri";

interface SpeciesSelectorProps {
  value: string;
  onChange: (espece: string) => void;
  /** Simulateur de l'Organisation : les Kouklas, encore en construction, y sont sélectionnables. */
  kouklasSelectionnables?: boolean;
}

type SpeciesOption = {
  key: string;
  label: string;
  espece?: Espece;
  construction?: string;
};

const finEspecesJouables = especes.findIndex((espece) => espece.nom === "Néo-Félis");
const debutEspecesAvecAccord = especes.findIndex((espece) => espece.nom === "Chyroptas");

const especesJouables = especes
  .slice(0, finEspecesJouables + 1)
  .filter((espece) => espece.nom !== "Vorélannes");
const especesAvecAccord = especes
  .slice(debutEspecesAvecAccord)
  .filter((espece) => !["Draconide", "Planaire"].includes(espece.nom));
const especesSpeciales = especes.filter((espece) => ["Vorélannes", "Draconide"].includes(espece.nom));
const especesPlanaires = especes.filter((espece) => espece.nom === "Planaire");

/** Quatre menus visuels, mais une seule espèce canonique enregistrée dans le formulaire. */
export const SpeciesSelector = ({ value, onChange, kouklasSelectionnables = false }: SpeciesSelectorProps) => {
  const { t, language } = useLanguage();
  const { L } = useTri();

  const renderOptions = (liste: Espece[], avecKouklas = false) => {
    const options: SpeciesOption[] = liste.map((espece) => ({
      key: espece.nom,
      label: translateGameData(espece.nom, "espece", language),
      espece,
    }));

    if (avecKouklas) {
      options.push({
        key: kouklasSelectionnables ? "Kouklas" : "__kouklas_a_venir__",
        label: L("Kouklas (Poupées artificielles)", "Kouklas (Artificial dolls)", "Kouklas (Kunstmatige poppen)"),
        construction: L(
          "En cours de construction, cette espèce sera bientôt révélée !",
          "Under construction — this species will be revealed soon!",
          "In opbouw — deze soort wordt binnenkort onthuld!",
        ),
      });
    }

    return options
      .sort((a, b) => a.label.localeCompare(b.label, language, { sensitivity: "base" }))
      .map(({ key, label, espece, construction }) => (
        <SelectItem
          key={key}
          value={key}
          textValue={label}
          disabled={!espece && !(kouklasSelectionnables && key === "Kouklas")}
          className="items-start"
        >
          <div className="flex flex-col whitespace-normal">
            <span className="font-medium">{label}</span>
            {espece ? (
              <>
                <span className="text-xs text-muted-foreground">
                  {t("selection.free")} : {espece.gratuit.split(" + ").map((partie) => translateGameData(partie.trim(), "especeSpecial", language)).join(" + ")}
                </span>
                <span className="text-xs text-destructive">
                  {t("selection.forbidden")} : {espece.interdit.split(" + ").map((partie) => translateGameData(partie.trim(), "especeSpecial", language)).join(" + ")}
                </span>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">{construction}</span>
            )}
          </div>
        </SelectItem>
      ));
  };

  const groupes = [
    {
      id: "jouables",
      titre: L("Personnages jouables", "Playable characters", "Speelbare personages"),
      liste: especesJouables,
    },
    {
      id: "accord",
      titre: L(
        "Personnages avec accord de l’Orga",
        "Characters with Organizer approval",
        "Personages met toestemming van de organisatie",
      ),
      liste: especesAvecAccord,
    },
    {
      id: "speciaux",
      titre: L("Personnages spéciaux", "Special characters", "Speciale personages"),
      liste: especesSpeciales,
      avecKouklas: true,
      note: L(
        "Contactez l’Organisation pour régler la création de ces personnages.",
        "Please contact the Organizers to arrange the creation of these characters.",
        "Neem contact op met de organisatie om de creatie van deze personages af te stemmen.",
      ),
    },
    {
      id: "planaires",
      titre: L(
        "Personnages planaires ou venant d’une autre dimension ou GN",
        "Characters from the Planes, from another dimension, or from LARP",
        "Personages uit de Planes of uit een andere dimensie of uit een rollenspel (Larp)",
      ),
      liste: especesPlanaires,
      note: L(
        "Contactez l’Organisation pour organiser la transition en jeu.",
        "Please contact the Organizers to arrange the in-game transition.",
        "Neem contact op met de organisatie om de overgang in het spel te regelen.",
      ),
    },
  ];

  return (
    <div className="space-y-3">
      <Label>{t("characters.species")}</Label>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {groupes.map((groupe) => {
          const selectionnee = groupe.liste.some((espece) => espece.nom === value) || (!!groupe.avecKouklas && kouklasSelectionnables && value === "Kouklas");
          return (
            <div
              key={groupe.id}
              className="flex h-full flex-col space-y-2 rounded-lg border border-primary/25 bg-primary/5 p-3"
            >
              <Label htmlFor={`espece-${groupe.id}`} className="text-sm font-semibold leading-snug">
                {groupe.titre}
              </Label>
              <Select value={selectionnee ? value : ""} onValueChange={onChange}>
                <SelectTrigger id={`espece-${groupe.id}`} aria-label={groupe.titre}>
                  <SelectValue placeholder={t("characters.speciesPlaceholder")}>
                    {selectionnee ? translateGameData(value, "espece", language) : undefined}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="max-h-[420px] max-w-[calc(100vw-2rem)]">
                  {renderOptions(groupe.liste, groupe.avecKouklas)}
                </SelectContent>
              </Select>
              {groupe.note && <p className="text-xs leading-relaxed text-muted-foreground">{groupe.note}</p>}
              {groupe.avecKouklas && (
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <strong>{L("Kouklas", "Kouklas", "Kouklas")}</strong> — {L(
                    "en cours de construction, cette espèce sera bientôt révélée !",
                    "under construction — this species will be revealed soon!",
                    "in opbouw — deze soort wordt binnenkort onthuld!",
                  )}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
