import { describe, expect, it } from "vitest";
import { appliquerEspece, avisFiche, coutIndicatif, ficheVide, idOrga, nomCompetence, traitVide, valeursCalculees, valeursFiche, versFicheImprimable, type EspeceSpeciale } from "./ficheSpeciale";
import { COMPETENCES_ORGA } from "@/data/competencesOrga";
import { ECOLES_MAGIE } from "@/data/magieData";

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
});
