// Règles du simulateur de fiches spéciales de l'Organisation (PJ, PPJ, PNJ, Monstres).
// Tout est indicatif : rien ne bloque, les écarts aux règles deviennent de simples avis.
import { competencesDisponibles } from "@/data/competences";
import { COMPETENCES_ORGA } from "@/data/competencesOrga";
import { especes } from "@/data/especes";
import { ECOLES_MAGIE, type EcoleMagie, type Tri } from "@/data/magieData";
import { ECOLES_INTERDITES, ECOLES_MENTION, type EnchantementMagie } from "@/data/magieInterdite";
import { translateGameData } from "@/i18n/gameData";
import { translations } from "@/i18n/translations";
import { ecoleDe } from "@/lib/magie";

export type Lang = "fr" | "en" | "nl";
export type TypeFiche = "pj" | "ppj" | "pnj" | "monstre";
export type StatutFiche = "brouillon" | "prete" | "archivee";

export const TYPES_FICHE: Record<TypeFiche, Tri> = {
  pj: { fr: "PJ", en: "PC", nl: "PJ" },
  ppj: { fr: "PPJ", en: "PPC", nl: "PPC" },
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
/** Repère indicatif de l'Organisation : normalement, sauf exception, trois attaques, trois résistances et trois sensibilités au plus. */
export const MAX_TRAITS_INDICATIF = 3;
/** Nombre d'éléments d'un trait : chaque annonce, école ou sort coché, et chaque ligne des précisions saisies à la main. */
export const compterTrait = (t: Trait) =>
  t.annonces.length + t.ecoles.length + t.sorts.length + t.texte.split(/\n|;/).filter((l) => l.trim()).length;

/** Sort, rituel ou enchantement inventé par l'Organisation : nom et note saisis tels qu'ils seront imprimés. */
export interface ElementPerso { id: string; niveau?: number; nom: string; detail: string }
/** Magie à configurer soi-même (exemple : la Thaumaturgie) : elle n'existe que sur la fiche qui la porte. */
export interface MagiePerso { id: string; nom: string; description: string; sorts: ElementPerso[]; rituels: ElementPerso[]; enchantements: ElementPerso[] }
export const MAX_MAGIES_PERSO = 6;
export const MAX_ELEMENTS_PERSO = 12;
let compteur = 0;
const cle = () => `${Date.now().toString(36)}${(compteur++).toString(36)}`;
export const magiePersoVide = (nom = "", description = ""): MagiePerso => ({ id: `perso${cle()}`, nom, description, sorts: [], rituels: [], enchantements: [] });
export const elementPersoVide = (magieId: string, genre: "s" | "r" | "e"): ElementPerso =>
  ({ id: `${magieId}-${genre}${cle()}`, nom: "", detail: "", ...(genre === "s" ? { niveau: 1 } : {}) });

export type EcoleSimulateur = EcoleMagie & { enchantements: EnchantementMagie[]; description?: Tri; statut?: Tri; etat?: Tri; perso?: boolean; annexe?: boolean };
/** Écoles du simulateur : les onze du Livre de Magie puis les six écoles oubliées ou interdites de l'annexe. */
export const ECOLES_SIMULATEUR: EcoleSimulateur[] = [
  ...ECOLES_MAGIE.map((e) => ({ ...e, enchantements: [] })),
  ...ECOLES_INTERDITES.map((e) => ({ ...e, annexe: true })),
];
const uni = (texte: string): Tri => ({ fr: texte, en: texte, nl: texte });
const nommes = (liste: ElementPerso[]) => (liste || []).filter((x) => x.nom.trim());
export const ecolePerso = (m: MagiePerso): EcoleSimulateur => ({
  id: m.id, nom: uni(m.nom.trim() || "…"), titre: uni(m.nom.trim() || "…"), opposition: [], perso: true, description: uni(m.description || ""),
  sorts: nommes(m.sorts).map((x) => ({ id: x.id, niveau: Math.min(4, Math.max(1, x.niveau || 1)), nom: uni(x.nom.trim()), detail: uni(x.detail) })),
  rituels: nommes(m.rituels).map((x) => ({ id: x.id, alerte: false, nom: uni(x.nom.trim()), detail: uni(x.detail) })),
  enchantements: nommes(m.enchantements).map((x) => ({ id: x.id, nom: uni(x.nom.trim()), detail: uni(x.detail) })),
});
/** Nom d'une école, qu'elle vienne du Livre de Magie, de l'annexe ou des écoles sans mécanique publiée. */
export const nomEcoleSimulateur = (id: string, langue: Lang): string =>
  (ECOLES_SIMULATEUR.find((e) => e.id === id) || ECOLES_MENTION.find((e) => e.id === id))?.nom[langue] || id;
const sortSimulateur = (id: string) => ECOLES_SIMULATEUR.find((e) => e.id === ecoleDe(id))?.sorts.find((x) => x.id === id);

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
  /** Enchantements spéciaux des écoles de l'annexe. */
  ecolesEnchantements: string[];
  enchantementsChoisis: string[];
  /** Magies inventées pour cette fiche : tout ce qui y est nommé figure sur la fiche. */
  magiesPerso: MagiePerso[];
  attaques: Trait; resistances: Trait; sensibilites: Trait;
  /** Valeurs saisies à la main ; une clé absente reprend la valeur calculée. */
  manuel: Partial<ValeursFiche>;
  notes: string;
}

export const ficheVide = (langue: Lang = "fr"): FicheSpecialeData => ({
  typeFiche: "pnj", langue, nomTO: "", nomTI: "", guilde: "", espece: "", especeSpeciale: null, competences: [],
  ecolesMagie: [], ecolesRituelsMagie: [], sortsChoisis: [], rituelsChoisis: [], ecolesEnchantements: [], enchantementsChoisis: [], magiesPerso: [],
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
    ecolesEnchantements: o.ecolesEnchantements || [], enchantementsChoisis: o.enchantementsChoisis || [],
    magiesPerso: (Array.isArray(o.magiesPerso) ? o.magiesPerso : []).map((m) => ({
      ...magiePersoVide(), ...m, sorts: m?.sorts || [], rituels: m?.rituels || [], enchantements: m?.enchantements || [],
    })),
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

type ChampsMagie = Pick<FicheSpecialeData, "ecolesMagie" | "ecolesRituelsMagie" | "ecolesEnchantements" | "sortsChoisis" | "rituelsChoisis" | "enchantementsChoisis" | "magiesPerso">;
/** Magie réellement portée par la fiche : ce qui est coché dans les écoles des livrets, plus tout ce qui est nommé dans les magies inventées. */
export const magieFiche = (d: ChampsMagie) => {
  const perso = (d.magiesPerso || []).map(ecolePerso);
  const connue = (id: string) => ECOLES_SIMULATEUR.find((e) => e.id === id);
  const bloc = (ecoles: string[], choisis: string[], genre: "sorts" | "rituels" | "enchantements") =>
    [
      // Une école reste affichée dès qu'un de ses éléments est choisi, même si elle n'est plus cochée
      ...Array.from(new Set([...ecoles, ...choisis.map(ecoleDe)])).map(connue).filter(Boolean).map((e) => ({ ecole: e!, elements: (e![genre] as { id: string }[]).filter((x) => choisis.includes(x.id)) })),
      ...perso.filter((e) => e[genre].length).map((e) => ({ ecole: e, elements: e[genre] as { id: string }[] })),
    ] as { ecole: EcoleSimulateur; elements: { id: string; niveau?: number; nom: Tri; detail: Tri }[] }[];
  return {
    sorts: bloc(d.ecolesMagie, d.sortsChoisis, "sorts"),
    rituels: bloc(d.ecolesRituelsMagie, d.rituelsChoisis, "rituels"),
    enchantements: bloc(d.ecolesEnchantements || [], d.enchantementsChoisis || [], "enchantements"),
  };
};
const sortsFiche = (d: ChampsMagie) => magieFiche(d).sorts.flatMap((b) => b.elements);
/** 1 point par niveau de sort, sorts inventés compris. */
export const coutSorts = (d: ChampsMagie) => sortsFiche(d).reduce((t, x) => t + (x.niveau || 0), 0);

/** Total indicatif : compétences de création payantes (hors gratuites d'espèce) + 1 point par niveau de sort. */
export const coutIndicatif = (d: FicheSpecialeData) => {
  const gratuites = competencesGratuites(d);
  const competences = d.competences.reduce((t, c) => t + (gratuites.includes(c) ? 0 : competenceCreation(c)?.cout || 0), 0);
  const sorts = coutSorts(d);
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
  if (a("Tisseur") || a("Clerc")) pierres += 2 * coutSorts(d);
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
  const magie = magieFiche(d);
  [1, 2, 3, 4].forEach((niveau) => {
    const n = magie.sorts.flatMap((b) => b.elements).filter((x) => x.niveau === niveau).length;
    if (n > SORTS_PAR_NIVEAU_FICHE) {
      avis.push(L(
        `Sorts de niveau ${niveau} : ${n} choisis, la fiche imprimée n'en affiche que ${SORTS_PAR_NIVEAU_FICHE}`,
        `Level ${niveau} spells: ${n} chosen, the printed sheet only shows ${SORTS_PAR_NIVEAU_FICHE}`,
        `Spreuken van niveau ${niveau}: ${n} gekozen, het afgedrukte blad toont er maar ${SORTS_PAR_NIVEAU_FICHE}`,
      ));
    }
  });
  magie.rituels.forEach(({ ecole, elements }) => {
    if (elements.length > RITUELS_PAR_ECOLE_FICHE) {
      const nom = ecole.nom[langue];
      avis.push(L(
        `Rituels — ${nom} : ${elements.length} choisis, la fiche imprimée n'en affiche que ${RITUELS_PAR_ECOLE_FICHE}`,
        `Rituals — ${nom}: ${elements.length} chosen, the printed sheet only shows ${RITUELS_PAR_ECOLE_FICHE}`,
        `Rituelen — ${nom}: ${elements.length} gekozen, het afgedrukte blad toont er maar ${RITUELS_PAR_ECOLE_FICHE}`,
      ));
    }
  });
  if (magie.sorts.length > ECOLES_PAR_TITRE_FICHE || magie.rituels.length > ECOLES_PAR_TITRE_FICHE) {
    avis.push(L(
      "Plus de deux écoles : vérifiez dans l'aperçu que la fiche tient toujours sur ses trois pages",
      "More than two schools: check in the preview that the sheet still fits on its three pages",
      "Meer dan twee scholen: controleer in het voorbeeld of het blad nog op drie pagina's past",
    ));
  }
  (d.magiesPerso || []).forEach((m) => {
    if (!m.nom.trim() && (m.sorts.length || m.rituels.length || m.enchantements.length)) {
      avis.push(L("Une magie à configurer n'a pas encore de nom", "A custom magic has no name yet", "Een zelf in te stellen magie heeft nog geen naam"));
    }
  });
  ([
    ["attaques", L("Attaques spéciales", "Special attacks", "Speciale aanvallen")],
    ["resistances", L("Résistances", "Resistances", "Weerstanden")],
    ["sensibilites", L("Sensibilités", "Sensitivities", "Gevoeligheden")],
  ] as const).forEach(([cle, titre]) => {
    const n = compterTrait(d[cle]);
    if (n > MAX_TRAITS_INDICATIF) {
      avis.push(L(
        `${titre} : ${n} éléments ; normalement, sauf exception, ${MAX_TRAITS_INDICATIF} au maximum (indicatif)`,
        `${titre}: ${n} items; normally, barring exceptions, ${MAX_TRAITS_INDICATIF} at most (indicative)`,
        `${titre}: ${n} elementen; normaal, behoudens uitzondering, hoogstens ${MAX_TRAITS_INDICATIF} (indicatief)`,
      ));
    }
  });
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
    t.ecoles.map((id) => nomEcoleSimulateur(id, langue)).join(", "),
    t.sorts.map((id) => sortSimulateur(id)?.nom[langue] || id).join(", "),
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
  const magie = magieFiche(d);
  magie.sorts.flatMap((b) => b.elements).forEach((x) => { sorts[`niv${x.niveau}` as keyof typeof sorts]++; });
  return {
    nom: d.nomTI, prenom: d.nomTO, faction: d.guilde, espece: d.espece, competences: d.competences,
    pvTotal: v.pv, paTotal: v.pa, scoreBagarre: v.bagarre, email: contact, pierresDeVie: v.pierres, abime: v.abime, goOrigine: v.go,
    especeGratuit: d.especeSpeciale ? liste(d.especeSpeciale.competences_gratuites) || "Aucun" : especes.find((e) => e.nom === d.espece)?.gratuit,
    especeInterdit: d.especeSpeciale ? liste(d.especeSpeciale.competences_interdites) || "Aucun" : especes.find((e) => e.nom === d.espece)?.interdit,
    sorts, afficherSortilleges: true,
    ecolesMagie: [], ecolesRituelsMagie: [], sortsChoisis: [], rituelsChoisis: [],
    special: {
      type: TYPES_FICHE[d.typeFiche][langue],
      espece: nomEspeceFiche(d, langue),
      nomsCompetences: noms,
      attaques: texteTrait(d.attaques, langue), resistances: texteTrait(d.resistances, langue), sensibilites: texteTrait(d.sensibilites, langue),
      obsidiennes: v.obsidiennes, notes: d.notes,
      // Noms déjà résolus : écoles du Livre de Magie, écoles de l'annexe et magies inventées
      magie: {
        ecolesSorts: magie.sorts.map((b) => b.ecole.nom[langue]),
        sortsParNiveau: [1, 2, 3, 4].map((n) => magie.sorts.flatMap((b) => b.elements).filter((x) => x.niveau === n).map((x) => x.nom[langue])),
        rituels: magie.rituels.map((b) => ({ ecole: b.ecole.nom[langue], noms: b.elements.map((x) => x.nom[langue]) })),
        enchantements: magie.enchantements.filter((b) => b.elements.length)
          .map((b) => `${b.ecole.nom[langue]} — ${b.elements.map((x) => x.nom[langue]).join(", ")}`).join(" · "),
      },
    },
  };
};
