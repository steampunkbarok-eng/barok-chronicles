import { describe, expect, it } from "vitest";
import { appliquerEspece, avisFiche, compterTrait, coutIndicatif, elementPersoVide, ECOLES_SIMULATEUR, magiePersoVide, TYPES_FICHE, ficheVide, idOrga, nomCompetence, traitVide, valeursCalculees, valeursFiche, versFicheImprimable, type EspeceSpeciale } from "./ficheSpeciale";
import { COMPETENCES_ORGA } from "@/data/competencesOrga";
import { ECOLES_MAGIE } from "@/data/magieData";
import { ECOLES_INTERDITES, ECOLES_MENTION } from "@/data/magieInterdite";

const sortNiveau = (ecole: string, niveau: number) => ECOLES_MAGIE.find((e) => e.id === ecole)!.sorts.find((s) => s.niveau === niveau)!.id;

describe("fiche spéciale de l'Organisation", () => {
  it("total indicatif : compétences payantes + 1 point par niveau de sort, PNJ/Orga hors barème", () => {
    const f = { ...ficheVide(), competences: ["Tisseur", "Alphabétisation avancée", idOrga("sang-froid")], sortsChoisis: [sortNiveau("necromancie", 1), sortNiveau("necromancie", 2)] };
    expect(coutIndicatif(f)).toEqual({ competences: 5, sorts: 3, total: 8, horsBareme: 1 });
  });

  it("rien n'est bloquant : prérequis manquant et interdit d'espèce deviennent des avis", () => {
    const f = appliquerEspece(ficheVide(), { espece: "Nains" });
    expect(f.competences).toEqual(expect.arrayContaining(["Mineur", "Forgeron", "Armurier"]));
    expect(coutIndicatif(f).competences).toBe(0);
    const g = { ...f, competences: [...f.competences, "Flatterie", "Tisseur"] };
    const avis = avisFiche(g, "fr");
    expect(avis.some((a) => a.includes("Flatterie") && a.includes("interdite"))).toBe(true);
    expect(avis.some((a) => a.includes("Tisseur") && a.includes("prérequis"))).toBe(true);
  });

  it("une espèce de l'Organisation coche ses gratuites et reporte attaques, résistances et sensibilités", () => {
    const espece: EspeceSpeciale = {
      id: "e1", nom: "Goule des brumes", nom_en: "Mist ghoul", competences_gratuites: [idOrga("morsure"), "Endurance accrue"], competences_interdites: ["Clerc"],
      attaques: { ...traitVide(), annonces: ["toxic"] }, resistances: { ...traitVide(), annonces: ["fear"] }, sensibilites: { ...traitVide(), annonces: ["holy"], ecoles: ["arcanes"] },
      pv_par_localisation: 3, pa_naturelle: 1,
    };
    const f = appliquerEspece({ ...ficheVide("en"), competences: ["Clerc"] }, { especeSpeciale: espece });
    expect(f.competences).toEqual(["Clerc", idOrga("morsure"), "Endurance accrue"]);
    expect(f.sensibilites.annonces).toEqual(["holy"]);
    expect(valeursCalculees(f)).toMatchObject({ pv: 4, pa: 1, bagarre: 4 });
    expect(avisFiche(f, "en").some((a) => a.includes("forbidden"))).toBe(true);
    const imprimable = versFicheImprimable(f);
    expect(imprimable.special.espece).toBe("Mist ghoul");
    expect(imprimable.special.sensibilites).toContain("holy");
    expect(imprimable.special.sensibilites).toContain("Arcana");
    // Changer d'espèce retire les gratuites de l'ancienne, pas les choix faits à la main
    expect(appliquerEspece(f, { espece: "Humains" }).competences).toEqual(["Clerc"]);
  });

  it("une valeur saisie à la main remplace le calcul", () => {
    const f = { ...ficheVide(), espece: "Orques", competences: ["Tisseur"], sortsChoisis: [sortNiveau("necromancie", 1)], manuel: { pv: 7, go: 25 } };
    expect(valeursCalculees(f)).toMatchObject({ pv: 2, pierres: 12, go: 0 });
    expect(valeursFiche(f)).toMatchObject({ pv: 7, pierres: 12, go: 25 });
  });

  it("le catalogue PNJ/Orga est complet dans les trois langues", () => {
    expect(COMPETENCES_ORGA).toHaveLength(82);
    COMPETENCES_ORGA.forEach((c) => (["fr", "en", "nl"] as const).forEach((l) => { expect(c.nom[l]).toBeTruthy(); expect(c.effet[l]).toBeTruthy(); }));
    expect(nomCompetence(idOrga("sang-froid"), "en")).toBe("Composure");
    expect(nomCompetence(idOrga("sang-froid"), "nl")).toBe("Koelbloedigheid");
  });

  it("écoles oubliées et interdites : six écoles trilingues, réservées au simulateur", () => {
    expect(ECOLES_INTERDITES.map((e) => e.id)).toEqual(["dragoniculaire", "pourriture", "spiritisme", "sang", "aquamancie", "ferromancie"]);
    expect(ECOLES_INTERDITES.reduce((t, e) => t + e.sorts.length, 0)).toBe(66);
    expect(ECOLES_INTERDITES.reduce((t, e) => t + e.rituels.length, 0)).toBe(30);
    expect(ECOLES_INTERDITES.reduce((t, e) => t + e.enchantements.length, 0)).toBe(18);
    const textes = ECOLES_INTERDITES.flatMap((e) => [e.nom, e.description, ...[...e.sorts, ...e.rituels, ...e.enchantements].flatMap((x) => [x.nom, x.detail])]);
    textes.forEach((t) => (["fr", "en", "nl"] as const).forEach((l) => expect(t[l].trim().length).toBeGreaterThan(2)));
    const ids = ECOLES_SIMULATEUR.flatMap((e) => [...e.sorts, ...e.rituels, ...e.enchantements].map((x) => x.id));
    expect(new Set(ids).size).toBe(ids.length);
    // La création des joueurs garde ses onze écoles
    expect(ECOLES_MAGIE).toHaveLength(11);
    expect(ECOLES_MAGIE.some((e) => ECOLES_INTERDITES.some((i) => i.id === e.id))).toBe(false);
    // Corrections de l'Orga : Hastur devient le Roi Safrané, PPJ se dit PPC en néerlandais, Thaumaturgie en exemple
    const pourriture = ECOLES_INTERDITES.find((e) => e.id === "pourriture")!;
    expect(pourriture.description.fr).toContain("Roi Safrané");
    expect(pourriture.description.en).toContain("Saffron King");
    expect(pourriture.description.nl).toContain("De Saffraan Koning");
    expect(JSON.stringify(ECOLES_INTERDITES)).not.toMatch(/Jaune|Yellow|Gele |Geel/);
    expect(pourriture.sorts.filter((x) => x.nom.fr.includes("Safran")).map((x) => x.nom)).toEqual([
      { fr: "Regard Safran", en: "Saffron Gaze", nl: "Saffraanblik" }, { fr: "Nom Safran", en: "Saffron Name", nl: "Saffraannaam" },
    ]);
    expect(TYPES_FICHE.ppj).toEqual({ fr: "PPJ", en: "PPC", nl: "PPC" });
    expect(ECOLES_MENTION.find((e) => e.id === "thaumaturgie")?.nom).toEqual({ fr: "Thaumaturgie", en: "Thaumaturgy", nl: "Thaumaturgie" });
  });

  it("une école de l'annexe se coche comme les autres : coût, titres et enchantements sur la fiche", () => {
    const f = { ...ficheVide("nl"), ecolesMagie: ["ferromancie"], sortsChoisis: ["ferromancie-1-1", "ferromancie-4-2"], ecolesRituelsMagie: ["sang"], rituelsChoisis: ["sang-r1"], ecolesEnchantements: ["aquamancie"], enchantementsChoisis: ["aquamancie-e2"] };
    expect(coutIndicatif(f).sorts).toBe(5);
    const magie = versFicheImprimable(f).special.magie;
    expect(magie.ecolesSorts).toEqual(["Ferromantie"]);
    expect(magie.sortsParNiveau[0]).toEqual(["Het Gefluister van het Metaal"]);
    expect(magie.sortsParNiveau[3]).toEqual(["Het Grote Werk"]);
    expect(magie.rituels).toEqual([{ ecole: "Bloed (Bloedmagie)", noms: ["Bloedeed"] }]);
    expect(magie.enchantements).toBe("Aquamantie — De Adem van de Diepzee");
  });

  it("magie à configurer soi-même : tout ce qui est nommé figure sur la fiche et compte 1 point par niveau", () => {
    const m = magiePersoVide("Thaumaturgie");
    m.sorts = [{ ...elementPersoVide(m.id, "s"), niveau: 3, nom: "Mutation contrôlée" }, { ...elementPersoVide(m.id, "s"), niveau: 2, nom: "  " }];
    m.rituels = [{ ...elementPersoVide(m.id, "r"), nom: "Creuset des Kraks" }];
    m.enchantements = [{ ...elementPersoVide(m.id, "e"), nom: "Rune instable" }];
    const f = { ...ficheVide("en"), competences: ["Tisseur"], magiesPerso: [m] };
    expect(coutIndicatif(f)).toMatchObject({ competences: 3, sorts: 3, total: 6 });
    expect(valeursCalculees(f).pierres).toBe(16);
    const imprimable = versFicheImprimable(f);
    expect(imprimable.sorts).toEqual({ niv1: 0, niv2: 0, niv3: 1, niv4: 0 });
    expect(imprimable.special.magie).toEqual({
      ecolesSorts: ["Thaumaturgie"], sortsParNiveau: [[], [], ["Mutation contrôlée"], []],
      rituels: [{ ecole: "Thaumaturgie", noms: ["Creuset des Kraks"] }], enchantements: "Thaumaturgie — Rune instable",
    });
    expect(avisFiche({ ...f, magiesPerso: [{ ...m, nom: "" }] }, "fr").some((a) => a.includes("pas encore de nom"))).toBe(true);
  });

  it("attaques, résistances et sensibilités : trois au maximum, à titre indicatif seulement", () => {
    const trois = { ...traitVide(), annonces: ["holy", "silver"], texte: "feu" };
    const quatre = { ...trois, ecoles: ["spiritisme"] };
    expect(compterTrait(trois)).toBe(3);
    expect(compterTrait({ ...traitVide(), texte: "feu\nargent ; eau bénite" })).toBe(3);
    const sans = avisFiche({ ...ficheVide(), attaques: trois, resistances: trois, sensibilites: trois }, "fr");
    expect(sans.some((a) => a.includes("au maximum"))).toBe(false);
    const avec = avisFiche({ ...ficheVide(), sensibilites: quatre }, "fr");
    expect(avec.filter((a) => a.includes("au maximum"))).toEqual(["Sensibilités : 4 éléments ; normalement, sauf exception, 3 au maximum (indicatif)"]);
    // Rien n'est bloqué : la fiche s'imprime avec ses quatre sensibilités, école de l'annexe comprise
    expect(versFicheImprimable({ ...ficheVide("en"), sensibilites: quatre }).special.sensibilites).toContain("Spiritism");
  });
});
