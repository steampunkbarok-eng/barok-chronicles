import { describe, expect, it } from "vitest";
import { magieAChoisir,
  ChoixMagie, compterSorts, coutSortsChoisis, ecoleChoisissable, ecoleRituelChoisissable, ecolesRituels, ecolesSorts, nettoyerChoix,
  rituelAjoutable, sortAjoutable, sortRetirable,
} from "./magie";

const vide: ChoixMagie = { ecoles: [], sorts: [], rituels: [] };

describe("coût des sortilèges", () => {
  it("coûte 1 point de création par niveau de sort", () => {
    expect(coutSortsChoisis(["necromancie-1-1"])).toBe(1);
    expect(coutSortsChoisis(["necromancie-1-1", "necromancie-2-1", "necromancie-3-1", "necromancie-4-1"])).toBe(10);
    expect(compterSorts(["necromancie-1-1", "chamanisme-1-1", "chamanisme-2-1"])).toEqual({ niv1: 2, niv2: 1, niv3: 0, niv4: 0 });
  });
});

describe("accès aux écoles", () => {
  it("impose Arcanes comme première école du Clerc", () => {
    expect(nettoyerChoix({ ...vide, ecoles: ["chamanisme"] }, ["Clerc"], "Humains").ecoles).toEqual(["arcanes", "chamanisme"]);
  });
  it("réserve Arcanes aux Clercs, Alchimie aux Initiés et Guérison aux Clercs et Guérisseurs", () => {
    expect(ecoleChoisissable("arcanes", ["Tisseur"], "Humains").ok).toBe(false);
    expect(ecoleChoisissable("alchimie", ["Tisseur"], "Humains").ok).toBe(false);
    expect(ecoleChoisissable("guerison", ["Tisseur"], "Humains").ok).toBe(false);
    expect(ecoleChoisissable("guerison", ["Clerc"], "Humains").ok).toBe(true);
    expect(ecolesSorts(vide, ["Guérisseur"], "Humains")).toEqual(["guerison"]);
    expect(ecolesSorts(vide, ["Initié"], "Humains")).toEqual(["alchimie"]);
  });
  it("donne les rituels d'Arcanes au Cérémonialiste, d'Alchimie à l'Initié, des deux écoles au Ritualiste", () => {
    expect(ecolesRituels(vide, ["Cérémonialiste"], "Humains")).toEqual(["arcanes"]);
    expect(ecolesRituels(vide, ["Initié"], "Humains")).toEqual(["alchimie"]);
    expect(ecolesRituels({ ...vide, ecolesRit: ["necromancie", "chamanisme"] }, ["Ritualiste"], "Humains")).toEqual(["necromancie", "chamanisme"]);
  });
  it("sépare les écoles de sortilèges des écoles de rituels", () => {
    const c: ChoixMagie = { ecoles: ["necromancie", "chamanisme"], ecolesRit: ["lyrisme", "maldou"], sorts: [], rituels: [] };
    // Tisseur ou Clerc seul : aucun rituel, même dans ses écoles de sortilèges
    expect(ecolesRituels(c, ["Tisseur"], "Humains")).toEqual([]);
    expect(ecolesRituels({ ...vide, ecoles: ["arcanes", "chamanisme"], ecolesRit: ["chamanisme"] }, ["Clerc"], "Humains")).toEqual([]);
    expect(nettoyerChoix({ ...c, rituels: ["necromancie-r1"] }, ["Tisseur"], "Humains")).toEqual({ ecoles: ["necromancie", "chamanisme"], ecolesRit: [], sorts: [], rituels: [] });
    // Ritualiste seul : rituels de ses deux écoles, aucun sortilège
    expect(ecolesSorts(c, ["Ritualiste"], "Humains")).toEqual([]);
    expect(nettoyerChoix(c, ["Ritualiste"], "Humains").ecoles).toEqual([]);
    // Tisseur et Ritualiste : deux choix indépendants, sans doublon
    expect(ecolesSorts(c, ["Tisseur", "Ritualiste"], "Humains")).toEqual(["necromancie", "chamanisme"]);
    expect(ecolesRituels(c, ["Tisseur", "Ritualiste"], "Humains")).toEqual(["lyrisme", "maldou"]);
    expect(sortAjoutable("lyrisme-1-1", c, ["Tisseur", "Ritualiste"], "Humains").ok).toBe(false);
    expect(rituelAjoutable("necromancie-r1", c, ["Tisseur", "Ritualiste"], "Humains").ok).toBe(false);
    expect(rituelAjoutable("lyrisme-r1", c, ["Tisseur", "Ritualiste"], "Humains").ok).toBe(true);
  });
  it("ne laisse pas le Ritualiste choisir Arcanes, Alchimie ou Guérison en rituels", () => {
    expect(ecoleRituelChoisissable("arcanes", "Humains").ok).toBe(false);
    expect(ecoleRituelChoisissable("alchimie", "Humains").ok).toBe(false);
    expect(ecoleRituelChoisissable("guerison", "Humains").ok).toBe(false);
    expect(ecoleRituelChoisissable("chamanisme", "Humains").ok).toBe(true);
    expect(ecolesRituels({ ...vide, ecolesRit: ["chamanisme", "lyrisme"] }, ["Ritualiste", "Cérémonialiste"], "Humains")).toEqual(["chamanisme", "lyrisme", "arcanes"]);
  });
  it("garde les rituels d'une fiche enregistrée avant la séparation", () => {
    const ancienne: ChoixMagie = { ecoles: ["chamanisme", "lyrisme"], sorts: [], rituels: ["chamanisme-r1", "lyrisme-r1"] };
    expect(nettoyerChoix(ancienne, ["Tisseur", "Ritualiste"], "Humains")).toEqual({ ...ancienne, ecolesRit: ["chamanisme", "lyrisme"] });
  });
  it("respecte les interdits d'espèce", () => {
    expect(ecoleChoisissable("mecanarcanum", ["Tisseur"], "Draconide").ok).toBe(false);
    expect(ecoleChoisissable("maldou", ["Tisseur"], "Elfes Elvendornen").ok).toBe(false);
    expect(nettoyerChoix(vide, ["Tisseur"], "Elfes Elvendornen").ecoles).toEqual(["tenebres"]);
  });
});

describe("sélection des sortilèges", () => {
  const choix: ChoixMagie = { ecoles: ["necromancie", "chamanisme"], sorts: [], rituels: [] };
  it("exige un sort du niveau inférieur de la même école", () => {
    expect(sortAjoutable("necromancie-2-1", choix, ["Tisseur"], "Humains").ok).toBe(false);
    expect(sortAjoutable("necromancie-2-1", { ...choix, sorts: ["chamanisme-1-1"] }, ["Tisseur"], "Humains").ok).toBe(false);
    expect(sortAjoutable("necromancie-2-1", { ...choix, sorts: ["necromancie-1-1"] }, ["Tisseur"], "Humains").ok).toBe(true);
  });
  it("refuse les sorts d'une école non choisie", () => {
    expect(sortAjoutable("lyrisme-1-1", choix, ["Tisseur"], "Humains").ok).toBe(false);
  });
  it("empêche de retirer le palier qui soutient un niveau supérieur", () => {
    const c = { ...choix, sorts: ["necromancie-1-1", "necromancie-2-1"] };
    expect(sortRetirable("necromancie-1-1", c).ok).toBe(false);
    expect(sortRetirable("necromancie-2-1", c).ok).toBe(true);
  });
  it("limite la deuxième école des Korrigans au niveau 2", () => {
    const k: ChoixMagie = { ecoles: ["lyrisme", "chamanisme"], sorts: ["chamanisme-1-1", "chamanisme-2-1", "lyrisme-1-1", "lyrisme-2-1"], rituels: [] };
    expect(sortAjoutable("chamanisme-3-1", k, ["Tisseur"], "Korrigans").ok).toBe(false);
    expect(sortAjoutable("lyrisme-3-1", k, ["Tisseur"], "Korrigans").ok).toBe(true);
  });
  it("retire les sorts quand la compétence ou l'école disparaît", () => {
    const c = { ecoles: ["necromancie"], sorts: ["necromancie-1-1"], rituels: ["necromancie-r1"] };
    expect(nettoyerChoix(c, [], "Humains")).toEqual({ ...vide, ecolesRit: [] });
  });
});

describe("rituels connus à la création", () => {
  it("limite à 3 rituels par école", () => {
    const c: ChoixMagie = { ecoles: [], ecolesRit: ["chamanisme", "lyrisme"], sorts: [], rituels: ["chamanisme-r1", "chamanisme-r2", "chamanisme-r3"] };
    expect(rituelAjoutable("chamanisme-r4", c, ["Ritualiste"], "Humains").ok).toBe(false);
    expect(rituelAjoutable("lyrisme-r1", c, ["Ritualiste"], "Humains").ok).toBe(true);
  });
});

describe("fiches existantes à compléter", () => {
  it("signale une fiche magique sans sort ni rituel nommé", () => {
    expect(magieAChoisir({ competences: [{ nom: "Tisseur" }] })).toBe(true);
    expect(magieAChoisir({ competences: [{ nom: "Ritualiste" }], sortsChoisis: [], rituelsChoisis: [] })).toBe(true);
  });
  it("ne signale ni les fiches sans magie ni celles déjà complétées", () => {
    expect(magieAChoisir({ competences: [{ nom: "Forgeron" }] })).toBe(false);
    expect(magieAChoisir({ competences: [{ nom: "Tisseur" }], sortsChoisis: ["necromancie-1-1"] })).toBe(false);
    expect(magieAChoisir({ competences: [{ nom: "Ritualiste" }], rituelsChoisis: ["chamanisme-r1"] })).toBe(false);
    expect(magieAChoisir(null)).toBe(false);
  });
});
