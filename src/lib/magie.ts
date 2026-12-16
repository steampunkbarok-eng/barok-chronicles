// Règles de sélection des écoles, sortilèges et rituels à la création
// (Livre de Magie, Rituels et Religion + Règles générales).
import { ECOLES_MAGIE, EcoleMagie, SortMagie, RituelMagie, Tri } from "@/data/magieData";
import { especes } from "@/data/especes";

export interface ChoixMagie {
  ecoles: string[]; // les deux écoles de sortilèges (Tisseur / Clerc)
  ecolesRit?: string[]; // les deux écoles de rituels (Ritualiste), choisies séparément
  sorts: string[]; // ids des sortilèges choisis
  rituels: string[]; // ids des rituels choisis
}

export interface VerdictMagie { ok: boolean; raison?: Tri }

export const MAX_SORTS_PAR_NIVEAU = 4;
export const RITUELS_PAR_ECOLE = 3;
export const COMPETENCES_MAGIQUES = ["Initié", "Ritualiste", "Tisseur", "Guérisseur", "Clerc", "Cérémonialiste"];
export const LIEN_REGLES_DRIVE = "https://drive.google.com/drive/folders/16Rowu7doBjA4KfKv-EhSkTFdGNiE48ac?usp=sharing";

export const getEcole = (id: string): EcoleMagie | undefined => ECOLES_MAGIE.find((e) => e.id === id);
export const getSort = (id: string): SortMagie | undefined => getEcole(id.split("-")[0])?.sorts.find((s) => s.id === id);
export const getRituel = (id: string): RituelMagie | undefined => getEcole(id.split("-")[0])?.rituels.find((r) => r.id === id);
export const ecoleDe = (id: string) => id.split("-")[0];

const sansAccent = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Mots repérés dans les interdits d'espèce → école concernée. */
const MOTS_INTERDITS: Record<string, string> = {
  mecanarcanum: "mecanarcanum", necromancie: "necromancie", tenebres: "tenebres", maldou: "maldou", arcanique: "arcanes",
};

export const ecolesInterditesEspece = (espece: string): string[] => {
  const txt = sansAccent(especes.find((e) => e.nom === espece)?.interdit || "");
  return Object.entries(MOTS_INTERDITS).filter(([mot]) => txt.includes(mot)).map(([, id]) => id);
};

export interface AccesMagie {
  tisseur: boolean; clerc: boolean; guerisseur: boolean; initie: boolean; ritualiste: boolean; ceremonialiste: boolean;
  /** Le personnage choisit-il deux écoles de sortilèges ? (Tisseur, Clerc) */
  choisitEcoles: boolean;
  /** Le personnage choisit-il deux écoles de rituels ? (Ritualiste) — pratique distincte des sortilèges */
  choisitEcolesRituels: boolean;
  /** École imposée comme première école (Clerc : Arcanes ; Elvendornen : Ténèbres ; Korrigans : Lyrisme). */
  ecoleImposee?: string;
}

export const accesMagie = (competences: string[], espece: string): AccesMagie => {
  const a = (n: string) => competences.includes(n);
  const tisseur = a("Tisseur"), clerc = a("Clerc"), ritualiste = a("Ritualiste");
  let ecoleImposee: string | undefined;
  if (clerc) ecoleImposee = "arcanes";
  else if (tisseur && espece === "Elfes Elvendornen") ecoleImposee = "tenebres";
  else if (tisseur && espece === "Korrigans") ecoleImposee = "lyrisme";
  return {
    tisseur, clerc, ritualiste, guerisseur: a("Guérisseur"), initie: a("Initié"), ceremonialiste: a("Cérémonialiste"),
    choisitEcoles: tisseur || clerc, choisitEcolesRituels: ritualiste, ecoleImposee,
  };
};

/** Une école peut-elle être prise comme l'une des deux écoles de sortilèges ? */
export const ecoleChoisissable = (ecoleId: string, competences: string[], espece: string): VerdictMagie => {
  const acces = accesMagie(competences, espece);
  if (ecolesInterditesEspece(espece).includes(ecoleId)) {
    return { ok: false, raison: { fr: "Interdite à votre espèce", en: "Forbidden to your species", nl: "Verboden voor je soort" } };
  }
  if (ecoleId === "arcanes" && !acces.clerc) {
    return { ok: false, raison: { fr: "Réservée aux Clercs (rituels : Cérémonialistes)", en: "Reserved for Clerics (rituals: Ceremonialists)", nl: "Voorbehouden aan Clerici (rituelen: Ceremoniemeesters)" } };
  }
  if (ecoleId === "alchimie") {
    return { ok: false, raison: { fr: "Réservée aux Initiés (accès automatique)", en: "Reserved for Initiates (automatic access)", nl: "Voorbehouden aan Ingewijden (automatische toegang)" } };
  }
  if (ecoleId === "guerison" && !acces.clerc) {
    return { ok: false, raison: { fr: "Réservée aux Clercs et aux Guérisseurs", en: "Reserved for Clerics and Healers", nl: "Voorbehouden aan Clerici en Genezers" } };
  }
  return { ok: true };
};

/** Écoles de rituels que le Ritualiste ne choisit pas : elles viennent d'une autre compétence. */
const RITUELS_AUTOMATIQUES = ["arcanes", "alchimie"];

/** Une école peut-elle être prise comme l'une des deux écoles de rituels du Ritualiste ? */
export const ecoleRituelChoisissable = (ecoleId: string, espece: string): VerdictMagie => {
  if (ecolesInterditesEspece(espece).includes(ecoleId)) {
    return { ok: false, raison: { fr: "Interdite à votre espèce", en: "Forbidden to your species", nl: "Verboden voor je soort" } };
  }
  if (ecoleId === "arcanes") {
    return { ok: false, raison: { fr: "Rituels réservés aux Cérémonialistes (accès automatique)", en: "Rituals reserved for Ceremonialists (automatic access)", nl: "Rituelen voorbehouden aan Ceremoniemeesters (automatische toegang)" } };
  }
  if (ecoleId === "alchimie") {
    return { ok: false, raison: { fr: "Réservée aux Initiés (accès automatique)", en: "Reserved for Initiates (automatic access)", nl: "Voorbehouden aan Ingewijden (automatische toegang)" } };
  }
  if ((getEcole(ecoleId)?.rituels.length || 0) === 0) {
    return { ok: false, raison: { fr: "Aucun rituel dans cette école", en: "No rituals in this school", nl: "Geen rituelen in deze school" } };
  }
  return { ok: true };
};

/** Écoles dont le personnage peut acheter des sortilèges. */
export const ecolesSorts = (choix: ChoixMagie, competences: string[], espece: string): string[] => {
  const acces = accesMagie(competences, espece);
  const interdites = ecolesInterditesEspece(espece);
  const ids = [
    ...(acces.tisseur || acces.clerc ? choix.ecoles : []),
    ...(acces.guerisseur ? ["guerison"] : []),
    ...(acces.initie ? ["alchimie"] : []),
  ];
  return Array.from(new Set(ids)).filter((id) => !interdites.includes(id) && (getEcole(id)?.sorts.length || 0) > 0);
};

/** Écoles dont le personnage connaît des rituels (3 par école à la création). */
export const ecolesRituels = (choix: ChoixMagie, competences: string[], espece: string): string[] => {
  const acces = accesMagie(competences, espece);
  const interdites = ecolesInterditesEspece(espece);
  const ids = [
    ...(acces.ritualiste ? (choix.ecolesRit || []).filter((e) => !RITUELS_AUTOMATIQUES.includes(e)) : []),
    ...(acces.ceremonialiste ? ["arcanes"] : []),
    ...(acces.initie ? ["alchimie"] : []),
  ];
  return Array.from(new Set(ids)).filter((id) => !interdites.includes(id) && (getEcole(id)?.rituels.length || 0) > 0);
};

/** Niveau maximal accessible dans une école (Korrigans : 2e école limitée au niveau 2). */
export const niveauMaxEcole = (ecoleId: string, espece: string): number =>
  espece === "Korrigans" && ecoleId !== "lyrisme" ? 2 : 4;

export const compterSorts = (sorts: string[]) => {
  const c = { niv1: 0, niv2: 0, niv3: 0, niv4: 0 };
  sorts.forEach((id) => { const s = getSort(id); if (s) c[`niv${s.niveau}` as keyof typeof c]++; });
  return c;
};

/** Coût en points de création : 1 point par niveau de sort. */
export const coutSortsChoisis = (sorts: string[]) => sorts.reduce((t, id) => t + (getSort(id)?.niveau || 0), 0);

/** Peut-on ajouter ce sortilège ? (école accessible, palier inférieur maîtrisé, plafonds) */
export const sortAjoutable = (sortId: string, choix: ChoixMagie, competences: string[], espece: string): VerdictMagie => {
  const sort = getSort(sortId);
  const ecoleId = ecoleDe(sortId);
  if (!sort || !ecolesSorts(choix, competences, espece).includes(ecoleId)) {
    return { ok: false, raison: { fr: "École non accessible", en: "School not accessible", nl: "School niet toegankelijk" } };
  }
  if (sort.niveau > niveauMaxEcole(ecoleId, espece)) {
    return { ok: false, raison: { fr: "Deuxième école limitée au niveau 2", en: "Second school limited to level 2", nl: "Tweede school beperkt tot niveau 2" } };
  }
  if (sort.niveau > 1 && !choix.sorts.some((id) => ecoleDe(id) === ecoleId && getSort(id)?.niveau === sort.niveau - 1)) {
    return {
      ok: false,
      raison: {
        fr: `Maîtrisez d'abord un sort de niveau ${sort.niveau - 1} de cette école`,
        en: `First master a level ${sort.niveau - 1} spell of this school`,
        nl: `Beheers eerst een spreuk van niveau ${sort.niveau - 1} van deze school`,
      },
    };
  }
  if (choix.sorts.filter((id) => getSort(id)?.niveau === sort.niveau).length >= MAX_SORTS_PAR_NIVEAU) {
    return { ok: false, raison: { fr: `Maximum ${MAX_SORTS_PAR_NIVEAU} sorts par niveau`, en: `Maximum ${MAX_SORTS_PAR_NIVEAU} spells per level`, nl: `Maximaal ${MAX_SORTS_PAR_NIVEAU} spreuken per niveau` } };
  }
  return { ok: true };
};

/** Peut-on retirer ce sortilège sans casser un palier supérieur de la même école ? */
export const sortRetirable = (sortId: string, choix: ChoixMagie): VerdictMagie => {
  const sort = getSort(sortId);
  if (!sort) return { ok: true };
  const ecoleId = ecoleDe(sortId);
  const memeEcole = choix.sorts.filter((id) => id !== sortId && ecoleDe(id) === ecoleId).map((id) => getSort(id)!.niveau);
  if (memeEcole.includes(sort.niveau + 1) && !memeEcole.includes(sort.niveau)) {
    return { ok: false, raison: { fr: "Retirez d'abord les sorts de niveau supérieur de cette école", en: "First remove this school's higher-level spells", nl: "Verwijder eerst de spreuken van een hoger niveau van deze school" } };
  }
  return { ok: true };
};

export const rituelAjoutable = (rituelId: string, choix: ChoixMagie, competences: string[], espece: string): VerdictMagie => {
  const ecoleId = ecoleDe(rituelId);
  if (!getRituel(rituelId) || !ecolesRituels(choix, competences, espece).includes(ecoleId)) {
    return { ok: false, raison: { fr: "École non accessible", en: "School not accessible", nl: "School niet toegankelijk" } };
  }
  if (choix.rituels.filter((id) => ecoleDe(id) === ecoleId).length >= RITUELS_PAR_ECOLE) {
    return { ok: false, raison: { fr: `${RITUELS_PAR_ECOLE} rituels par école à la création`, en: `${RITUELS_PAR_ECOLE} rituals per school at creation`, nl: `${RITUELS_PAR_ECOLE} rituelen per school bij de creatie` } };
  }
  return { ok: true };
};

/** Retire les choix devenus invalides (compétence retirée, espèce changée, école remplacée). */
export const nettoyerChoix = (choix: ChoixMagie, competences: string[], espece: string): ChoixMagie => {
  const acces = accesMagie(competences, espece);
  let ecoles = acces.choisitEcoles ? choix.ecoles.filter((e) => ecoleChoisissable(e, competences, espece).ok) : [];
  if (acces.ecoleImposee && acces.choisitEcoles) ecoles = [acces.ecoleImposee, ...ecoles.filter((e) => e !== acces.ecoleImposee)];
  ecoles = Array.from(new Set(ecoles)).slice(0, 2);
  // Écoles de rituels : choix propre au Ritualiste. Une fiche enregistrée avant la séparation
  // garde les écoles de ses rituels déjà choisis.
  let ecolesRit = choix.ecolesRit || [];
  if (ecolesRit.length === 0) ecolesRit = choix.rituels.map(ecoleDe);
  ecolesRit = acces.choisitEcolesRituels
    ? Array.from(new Set(ecolesRit)).filter((e) => ecoleRituelChoisissable(e, espece).ok).slice(0, 2)
    : [];
  const base: ChoixMagie = { ecoles, ecolesRit, sorts: [], rituels: [] };
  const es = ecolesSorts(base, competences, espece);
  let sorts = choix.sorts.filter((id) => getSort(id) && es.includes(ecoleDe(id)) && getSort(id)!.niveau <= niveauMaxEcole(ecoleDe(id), espece));
  // Paliers : un sort de niveau N exige un sort de niveau N-1 de la même école
  let change = true;
  while (change) {
    const avant = sorts.length;
    sorts = sorts.filter((id) => {
      const s = getSort(id)!;
      return s.niveau === 1 || sorts.some((o) => ecoleDe(o) === ecoleDe(id) && getSort(o)!.niveau === s.niveau - 1);
    });
    change = sorts.length !== avant;
  }
  const er = ecolesRituels(base, competences, espece);
  const rituels = choix.rituels.filter((id) => getRituel(id) && er.includes(ecoleDe(id)));
  return { ecoles, ecolesRit, sorts, rituels };
};

export const memeChoix = (a: ChoixMagie, b: ChoixMagie) =>
  a.ecoles.join() === b.ecoles.join() && (a.ecolesRit || []).join() === (b.ecolesRit || []).join() && a.sorts.join() === b.sorts.join() && a.rituels.join() === b.rituels.join();

/** Écoles proscrites ou tolérées : simple avertissement, le choix reste possible. */
export const avertissementEcole = (ecoleId: string): Tri | undefined => ({
  necromancie: { fr: "Proscrite partout (sauf exception d'étude)", en: "Outlawed everywhere (study exception only)", nl: "Overal verboden (behalve uitzondering voor studie)" },
  tenebres: { fr: "Arts sombres, proscrite partout", en: "Dark arts, outlawed everywhere", nl: "Duistere kunsten, overal verboden" },
  maldou: { fr: "Tolérée ou proscrite selon les Nations", en: "Tolerated or outlawed depending on the Nation", nl: "Gedoogd of verboden naargelang de Natie" },
} as Record<string, Tri>)[ecoleId];

/** Noms courts de toutes les écoles pratiquées (pour les titres de la fiche). */
export const ecolesPratiquees = (choix: ChoixMagie, competences: string[], espece: string): string[] =>
  Array.from(new Set([...choix.ecoles, ...(choix.ecolesRit || []), ...ecolesSorts(choix, competences, espece), ...ecolesRituels(choix, competences, espece)]));

/**
 * Une fiche déjà enregistrée doit-elle encore choisir ses sortilèges et rituels ?
 * Vrai si le personnage a une compétence magique mais aucun sort ni rituel nommé.
 */
export const magieAChoisir = (data: { competences?: { nom: string }[]; sortsChoisis?: string[]; rituelsChoisis?: string[] } | null | undefined): boolean => {
  const noms = (data?.competences || []).map((c) => c?.nom);
  if (!noms.some((n) => COMPETENCES_MAGIQUES.includes(n))) return false;
  return (data?.sortsChoisis || []).length === 0 && (data?.rituelsChoisis || []).length === 0;
};

export const aCompetenceMagique = (data: { competences?: { nom: string }[] } | null | undefined): boolean =>
  (data?.competences || []).some((c) => COMPETENCES_MAGIQUES.includes(c?.nom));

/**
 * Fiche enregistrée avant la séparation sortilèges / rituels : sans écoles de rituels,
 * on reprend celles des rituels déjà choisis pour que la fiche reste complète.
 */
export const ecolesRituelsFiche = (choix: ChoixMagie): ChoixMagie =>
  (choix.ecolesRit || []).length > 0 ? choix : { ...choix, ecolesRit: Array.from(new Set(choix.rituels.map(ecoleDe))).filter((e) => !RITUELS_AUTOMATIQUES.includes(e)).slice(0, 2) };
