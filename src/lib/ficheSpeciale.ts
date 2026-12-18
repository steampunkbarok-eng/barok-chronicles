// Règles du simulateur de fiches spéciales de l'Organisation (PJ, PPJ, PNJ, Monstres).
// Tout est indicatif : rien ne bloque, les écarts aux règles deviennent de simples avis.
import { competencesDisponibles } from "@/data/competences";
import { COMPETENCES_ORGA } from "@/data/competencesOrga";
import { especes } from "@/data/especes";
import type { Tri } from "@/data/magieData";
import { translateGameData } from "@/i18n/gameData";
import { translations } from "@/i18n/translations";
import { ecoleDe, getEcole, getRituel, getSort } from "@/lib/magie";

export type Lang = "fr" | "en" | "nl";
export type TypeFiche = "pj" | "ppj" | "pnj" | "monstre";
export type StatutFiche = "brouillon" | "prete" | "archivee";

export const TYPES_FICHE: Record<TypeFiche, Tri> = {
  pj: { fr: "PJ", en: "PC", nl: "SP" },
  ppj: { fr: "PPJ", en: "PPC", nl: "PSP" },
  pnj: { fr: "PNJ", en: "NPC", nl: "NPC" },
  monstre: { fr: "Monstre", en: "Monster", nl: "Monster" },
};
export const STATUTS_FICHE: Record<StatutFiche, Tri> = {
  brouillon: { fr: "Brouillon", en: "Draft", nl: "Concept" },
  prete: { fr: "Prête", en: "Ready", nl: "Klaar" },
  archivee: { fr: "Archivée", en: "Archived", nl: "Gearchiveerd" },
};

/** Annonces du jeu (page 3 de la fiche + livrets) : identiques dans les trois langues. */
export const ANNONCES = [
  "abyss", "acid", "animate dead", "back off", "blind", "bonfire", "burn", "charm", "crush", "dead", "destroy", "disarm",
  "dispel magic", "dominate", "enchanted", "fear", "flash", "glue", "grace", "headache", "heal", "holy", "ice", "mass fear",
  "mercury", "mute", "paf", "paralyze", "raise dead", "resist", "rust", "shock", "sickness", "silver", "sleep", "step back",
  "strike down", "through", "toxic",
];

/** Attaques spéciales, résistances ou sensibilités : annonces et écoles cochées, plus texte libre. */
export interface Trait { annonces: string[]; ecoles: string[]; sorts: string[]; texte: string }
export const traitVide = (): Trait => ({ annonces: [], ecoles: [], sorts: [], texte: "" });

export interface EspeceSpeciale {
  id?: string;
  nom: string; nom_en?: string | null; nom_nl?: string | null;
  description?: string | null; description_en?: string | null; description_nl?: string | null;
  competences_gratuites: string[];
  competences_interdites: string[];
  attaques: Trait; resistances: Trait; sensibilites: Trait;
  pv_par_localisation?: number | null;
  pa_naturelle?: number | null;
}

export interface ValeursFiche { pv: number; pa: number; bagarre: number; pierres: number; obsidiennes: number; go: number; abime: number }
export const CLES_VALEURS: (keyof ValeursFiche)[] = ["pv", "pa", "bagarre", "pierres", "obsidiennes", "go", "abime"];

export interface FicheSpecialeData {
  typeFiche: TypeFiche;
  langue: Lang;
  nomTO: string;
  nomTI: string;
  guilde: string;
  /** Espèce des règles (nom canonique) ; vide quand une espèce de l'Organisation est choisie. */
  espece: string;
  /** Copie de l'espèce de l'Organisation au moment du choix : la fiche ne change pas si la bibliothèque change. */
  especeSpeciale?: EspeceSpeciale | null;
  /** Noms canoniques des compétences de création, ou `orga:<id>` pour celles du livret PNJ/Orga. */
  competences: string[];
  ecolesMagie: string[];
  ecolesRituelsMagie: string[];
  sortsChoisis: string[];
  rituelsChoisis: string[];
  attaques: Trait; resistances: Trait; sensibilites: Trait;
  /** Valeurs saisies à la main ; une clé absente reprend la valeur calculée. */
  manuel: Partial<ValeursFiche>;
  notes: string;
}

export const ficheVide = (langue: Lang = "fr"): FicheSpecialeData => ({
  typeFiche: "pnj", langue, nomTO: "", nomTI: "", guilde: "", espece: "", especeSpeciale: null, competences: [],
  ecolesMagie: [], ecolesRituelsMagie: [], sortsChoisis: [], rituelsChoisis: [],
  attaques: traitVide(), resistances: traitVide(), sensibilites: traitVide(), manuel: {}, notes: "",
});

const trait = (t: unknown): Trait => {
  const o = (t || {}) as Partial<Trait>;
  return { annonces: Array.isArray(o.annonces) ? o.annonces : [], ecoles: Array.isArray(o.ecoles) ? o.ecoles : [], sorts: Array.isArray(o.sorts) ? o.sorts : [], texte: typeof o.texte === "string" ? o.texte : "" };
};
/** Remet d'aplomb une fiche ou une espèce relue depuis la base (champs manquants, anciens formats). */
export const normaliserEspece = (e: any): EspeceSpeciale => ({
  ...e, competences_gratuites: e?.competences_gratuites || [], competences_interdites: e?.competences_interdites || [],
  attaques: trait(e?.attaques), resistances: trait(e?.resistances), sensibilites: trait(e?.sensibilites),
});
export const normaliserFiche = (d: any): FicheSpecialeData => {
  const base = ficheVide();
  const o = (d || {}) as Partial<FicheSpecialeData>;
  return {
    ...base, ...o,
    especeSpeciale: o.especeSpeciale ? normaliserEspece(o.especeSpeciale) : null,
    competences: o.competences || [], ecolesMagie: o.ecolesMagie || [], ecolesRituelsMagie: o.ecolesRituelsMagie || [],
    sortsChoisis: o.sortsChoisis || [], rituelsChoisis: o.rituelsChoisis || [],
    attaques: trait(o.attaques), resistances: trait(o.resistances), sensibilites: trait(o.sensibilites), manuel: o.manuel || {},
  };
};

const ORGA = "orga:";
export const idOrga = (id: string) => `${ORGA}${id}`;
export const competenceOrga = (cle: string) => (cle.startsWith(ORGA) ? COMPETENCES_ORGA.find((c) => c.id === cle.slice(ORGA.length)) : undefined);
export const competenceCreation = (cle: string) => competencesDisponibles.find((c) => c.nom === cle);

export const nomCompetence = (cle: string, langue: Lang): string =>
  competenceOrga(cle)?.nom[langue] || translateGameData(cle, "competence", langue);

export const nomEspeceSpeciale = (e: EspeceSpeciale, langue: Lang): string =>
  (langue === "en" ? e.nom_en : langue === "nl" ? e.nom_nl : "") || e.nom;
export const nomEspeceFiche = (d: FicheSpecialeData, langue: Lang): string =>
  d.especeSpeciale ? nomEspeceSpeciale(d.especeSpeciale, langue) : d.espece ? translateGameData(d.espece, "espece", langue) : "";

/** Abréviations employées dans les compétences gratuites des espèces des règles. */
const ABREVIATIONS: Record<string, string> = {
  "Alphab. avancée": "Alphabétisation avancée", "Détection Magie": "Détection naturelle magie", "Résistance Flatterie": "Résistance à la flatterie",
  Chasseur: "Chasseur niv.1", Sauvage: "Sauvage niv.1", Crochetage: "Crochetage niv.1", Navigation: "Navigation niv.1",
  Rumeurs: "Rumeurs niv.1", Transcendance: "Transcendance niv.1", Alchimie: "Alchimiste",
};
const jetons = (texte: string) =>
  texte.split("+").map((j) => j.replace(/\s*\(.*?\)\s*/g, "").trim()).filter((j) => j && j !== "Aucun").map((j) => ABREVIATIONS[j] || j);

/** Compétences offertes par l'espèce de la fiche (espèce des règles ou espèce de l'Organisation). */
export const competencesGratuites = (d: Pick<FicheSpecialeData, "espece" | "especeSpeciale">): string[] => {
  if (d.especeSpeciale) return d.especeSpeciale.competences_gratuites;
  const e = especes.find((x) => x.nom === d.espece);
  return e ? jetons(e.gratuit).filter((n) => !!competenceCreation(n)) : [];
};
export const competencesInterdites = (d: Pick<FicheSpecialeData, "espece" | "especeSpeciale">): string[] => {
  if (d.especeSpeciale) return d.especeSpeciale.competences_interdites;
  const e = especes.find((x) => x.nom === d.espece);
  return e ? jetons(e.interdit).filter((n) => !!competenceCreation(n)) : [];
};

/** Choisir une espèce coche ses compétences gratuites et reprend ses attaques, résistances et sensibilités. */
export const appliquerEspece = (d: FicheSpecialeData, choix: { espece?: string; especeSpeciale?: EspeceSpeciale | null }): FicheSpecialeData => {
  const anciennes = competencesGratuites(d);
  const suivant: FicheSpecialeData = { ...d, espece: choix.espece || "", especeSpeciale: choix.especeSpeciale || null };
  const nouvelles = competencesGratuites(suivant);
  const competences = Array.from(new Set([...d.competences.filter((c) => !anciennes.includes(c)), ...nouvelles]));
  const s = suivant.especeSpeciale;
  return {
    ...suivant, competences,
    attaques: s ? { ...s.attaques } : d.especeSpeciale ? traitVide() : d.attaques,
    resistances: s ? { ...s.resistances } : d.especeSpeciale ? traitVide() : d.resistances,
    sensibilites: s ? { ...s.sensibilites } : d.especeSpeciale ? traitVide() : d.sensibilites,
  };
};

export const coutSorts = (sorts: string[]) => sorts.reduce((t, id) => t + (getSort(id)?.niveau || 0), 0);

/** Total indicatif : compétences de création payantes (hors gratuites d'espèce) + 1 point par niveau de sort. */
export const coutIndicatif = (d: FicheSpecialeData) => {
  const gratuites = competencesGratuites(d);
  const competences = d.competences.reduce((t, c) => t + (gratuites.includes(c) ? 0 : competenceCreation(c)?.cout || 0), 0);
  const sorts = coutSorts(d.sortsChoisis);
  return { competences, sorts, total: competences + sorts, horsBareme: d.competences.filter((c) => !!competenceOrga(c)).length };
};

/** Valeurs calculées comme à la création principale ; l'Organisation peut ensuite les remplacer à la main. */
export const valeursCalculees = (d: FicheSpecialeData): ValeursFiche => {
  const a = (n: string) => d.competences.includes(n);
  const regle = especes.find((x) => x.nom === d.espece);
  const speciale = d.especeSpeciale;
  let pv = speciale?.pv_par_localisation ?? 1 + (regle?.effetsPV || 0);
  if (a("Endurance accrue")) pv += 1;
  if (a(idOrga("endurance-superieure"))) pv += 1;
  const armurePossible = d.espece !== "Draconide";
  const pa = (speciale?.pa_naturelle ?? regle?.effetsPA ?? 0)
    + (armurePossible ? ["Armure niv.1", "Armure niv.2", "Armure niv.3"].filter(a).length : 0);
  const bagarre = pv + ["Sauvage niv.1", "Sauvage niv.2", "Sauvage niv.3"].filter(a).length;
  let pierres = 0;
  if (a("Tisseur")) pierres += 10;
  if (a("Clerc")) pierres += 10;
  if (a("Cérémonialiste")) pierres += 10;
  if (a("Ritualiste")) pierres += 10;
  if (a("Initié")) pierres += 20;
  if (a("Transcendance niv.1")) pierres += 2;
  if (a("Transcendance niv.2")) pierres += 4;
  if (a("Transcendance niv.3")) pierres += 8;
  if (a("Tisseur") || a("Clerc")) pierres += 2 * coutSorts(d.sortsChoisis);
  return { pv, pa, bagarre, pierres, obsidiennes: 0, go: 0, abime: d.espece === "Êtres Mécaniques" ? 0 : 10 };
};
export const valeursFiche = (d: FicheSpecialeData): ValeursFiche => ({ ...valeursCalculees(d), ...d.manuel });

export const SORTS_PAR_NIVEAU_FICHE = 6;
export const RITUELS_PAR_ECOLE_FICHE = 5;
export const ECOLES_PAR_TITRE_FICHE = 2;
export const COMPETENCES_FICHE = 28;

/** Avis non bloquants : prérequis manquants, interdits d'espèce, place disponible sur la fiche imprimée. */
export const avisFiche = (d: FicheSpecialeData, langue: Lang): string[] => {
  const L = (fr: string, en: string, nl: string) => ({ fr, en, nl }[langue]);
  const avis: string[] = [];
  const interdites = competencesInterdites(d);
  d.competences.forEach((cle) => {
    const nom = nomCompetence(cle, langue);
    const creation = competenceCreation(cle);
    const manquants = (creation?.prerequis || "").split("+").map((p) => p.trim()).filter((p) => p && competenceCreation(p) && !d.competences.includes(p));
    if (manquants.length) {
      const liste = manquants.map((p) => nomCompetence(p, langue)).join(", ");
      avis.push(L(`${nom} : prérequis non pris (${liste})`, `${nom}: prerequisite not taken (${liste})`, `${nom}: vereiste niet genomen (${liste})`));
    }
    if (interdites.includes(cle)) {
      avis.push(L(`${nom} : interdite à cette espèce`, `${nom}: forbidden to this species`, `${nom}: verboden voor deze soort`));
    }
  });
  [1, 2, 3, 4].forEach((niveau) => {
    const n = d.sortsChoisis.filter((id) => getSort(id)?.niveau === niveau).length;
    if (n > SORTS_PAR_NIVEAU_FICHE) {
      avis.push(L(
        `Sorts de niveau ${niveau} : ${n} choisis, la fiche imprimée n'en affiche que ${SORTS_PAR_NIVEAU_FICHE}`,
        `Level ${niveau} spells: ${n} chosen, the printed sheet only shows ${SORTS_PAR_NIVEAU_FICHE}`,
        `Spreuken van niveau ${niveau}: ${n} gekozen, het afgedrukte blad toont er maar ${SORTS_PAR_NIVEAU_FICHE}`,
      ));
    }
  });
  d.ecolesRituelsMagie.forEach((ecole) => {
    const n = d.rituelsChoisis.filter((id) => ecoleDe(id) === ecole).length;
    if (n > RITUELS_PAR_ECOLE_FICHE) {
      const nom = getEcole(ecole)?.nom[langue] || ecole;
      avis.push(L(
        `Rituels — ${nom} : ${n} choisis, la fiche imprimée n'en affiche que ${RITUELS_PAR_ECOLE_FICHE}`,
        `Rituals — ${nom}: ${n} chosen, the printed sheet only shows ${RITUELS_PAR_ECOLE_FICHE}`,
        `Rituelen — ${nom}: ${n} gekozen, het afgedrukte blad toont er maar ${RITUELS_PAR_ECOLE_FICHE}`,
      ));
    }
  });
  if (d.ecolesMagie.length > ECOLES_PAR_TITRE_FICHE || d.ecolesRituelsMagie.length > ECOLES_PAR_TITRE_FICHE) {
    avis.push(L(
      "Plus de deux écoles : vérifiez dans l'aperçu que la fiche tient toujours sur ses trois pages",
      "More than two schools: check in the preview that the sheet still fits on its three pages",
      "Meer dan twee scholen: controleer in het voorbeeld of het blad nog op drie pagina's past",
    ));
  }
  if (d.competences.length > COMPETENCES_FICHE) {
    avis.push(L(
      `${d.competences.length} compétences : vérifiez dans l'aperçu que la première page ne déborde pas`,
      `${d.competences.length} skills: check in the preview that the first page does not overflow`,
      `${d.competences.length} vaardigheden: controleer in het voorbeeld of de eerste pagina niet overloopt`,
    ));
  }
  return avis;
};

export const texteTrait = (t: Trait, langue: Lang): string =>
  [
    t.annonces.map((a) => `« ${a} »`).join(", "),
    t.ecoles.map((id) => getEcole(id)?.nom[langue] || id).join(", "),
    t.sorts.map((id) => getSort(id)?.nom[langue] || id).join(", "),
    t.texte.trim(),
  ].filter(Boolean).join(" · ");

/** Traducteur de la fiche dans SA langue, indépendante de la langue du site. */
export const traducteur = (langue: Lang) => (cle: string): string =>
  (translations[langue] as Record<string, string>)[cle] || (translations.en as Record<string, string>)[cle] || cle;

/** Prépare la fiche pour le générateur HTML partagé (aperçu, impression, téléchargement). */
export const versFicheImprimable = (d: FicheSpecialeData, contact = "") => {
  const langue = d.langue;
  const v = valeursFiche(d);
  const noms = Object.fromEntries(d.competences.map((c) => [c, nomCompetence(c, langue)]));
  const liste = (cles: string[]) => cles.map((c) => nomCompetence(c, langue)).join(" + ");
  const sorts = { niv1: 0, niv2: 0, niv3: 0, niv4: 0 };
  d.sortsChoisis.forEach((id) => { const s = getSort(id); if (s) sorts[`niv${s.niveau}` as keyof typeof sorts]++; });
  return {
    nom: d.nomTI, prenom: d.nomTO, faction: d.guilde, espece: d.espece, competences: d.competences,
    pvTotal: v.pv, paTotal: v.pa, scoreBagarre: v.bagarre, email: contact, pierresDeVie: v.pierres, abime: v.abime, goOrigine: v.go,
    especeGratuit: d.especeSpeciale ? liste(d.especeSpeciale.competences_gratuites) || "Aucun" : especes.find((e) => e.nom === d.espece)?.gratuit,
    especeInterdit: d.especeSpeciale ? liste(d.especeSpeciale.competences_interdites) || "Aucun" : especes.find((e) => e.nom === d.espece)?.interdit,
    sorts, afficherSortilleges: true,
    ecolesMagie: d.ecolesMagie, ecolesRituelsMagie: d.ecolesRituelsMagie, sortsChoisis: d.sortsChoisis, rituelsChoisis: d.rituelsChoisis.filter((id) => !!getRituel(id)),
    special: {
      type: TYPES_FICHE[d.typeFiche][langue],
      espece: nomEspeceFiche(d, langue),
      nomsCompetences: noms,
      attaques: texteTrait(d.attaques, langue), resistances: texteTrait(d.resistances, langue), sensibilites: texteTrait(d.sensibilites, langue),
      obsidiennes: v.obsidiennes, notes: d.notes,
    },
  };
};
