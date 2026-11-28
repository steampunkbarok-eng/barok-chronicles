import { tri, type Lang } from "@/i18n/tri";
import { generateBlankCharacterSheetHTML } from "./blankCharacterSheetHTML";
import { ORGA_CONTACT_LINE } from "./sheetContact";

/** Lined writing area: explicit rows so pencil/pen entries get real space. */
const lines = (count: number, height = 0.75) =>
  Array.from({ length: count }, () => `<div class="line" style="height:${height}cm"></div>`).join("");

const field = (label: string, height = 1.1) =>
  `<div class="field"><div class="lbl">${label}</div><div style="height:${height}cm"></div></div>`;

/**
 * Organisation print edition of the blank sheet: 3 A4 pages with generous,
 * empty writing spaces for filling in by hand on site. Page 3 reuses the
 * standard announcements/brawl reference page.
 */
export function generateOrgaBlankSheetHTML(language: Lang, t: (key: string) => string): string {
  const L = (fr: string, en: string, nl: string) => tri(language, fr, en, nl);
  const standard = generateBlankCharacterSheetHTML(language, t);
  const page3 = standard.slice(standard.indexOf("<!-- PAGE 3 -->"), standard.lastIndexOf("</body>"));
  const style = standard.slice(standard.indexOf("<style>") + 7, standard.indexOf("</style>"));
  const num = (n: number, start = 1) =>
    Array.from({ length: n }, (_, i) => `<div class="numbox"><span>${i + start}.</span></div>`).join("");

  return `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="UTF-8">
<title>${L("Fiche vierge – édition Organisation", "Blank sheet – Organisation edition", "Blanco blad – editie Organisatie")}</title>
<style>${style}
  body { font-size: 9.5pt; }
  h1 { font-size: 15pt; }
  h2 { margin: 0.35cm 0 0.15cm 0; }
  .grid { display: grid; gap: 0.2cm; }
  .g2 { grid-template-columns: 1fr 1fr; } .g3 { grid-template-columns: repeat(3, 1fr); } .g6 { grid-template-columns: repeat(6, 1fr); }
  .field { border: 1px solid #000; padding: 0.1cm 0.15cm; }
  .lbl { font-weight: bold; font-size: 7.5pt; text-transform: uppercase; }
  .linebox { border: 1px solid #000; padding: 0 0.2cm 0.1cm; }
  .line { border-bottom: 1px dotted #888; }
  .numbox { border: 1px solid #000; height: 1.05cm; padding: 0.08cm 0.15cm; font-size: 8pt; font-weight: bold; }
  .orga-tag { text-align: center; font-size: 7.5pt; color: #444; margin: -0.1cm 0 0.2cm; }
</style>
</head>
<body>
  <!-- PAGE 1 -->
  <div class="page">
    <h1>${t("sheet.title")}</h1>
    <div class="orga-tag">${L("Édition Organisation – à remplir au crayon ou au bic", "Organisation edition – fill in with pencil or pen", "Editie Organisatie – in te vullen met potlood of balpen")}</div>
    <div class="grid g2">
      ${field(t("sheet.nameTO"))}${field(t("sheet.nameTI"))}
      ${field(t("sheet.faction"))}${field(t("sheet.species"))}
      ${field(L("Origine(s) / Titre", "Origin(s) / Title", "Afkomst / Titel"))}${field(L("Marque individuelle", "Individual Mark", "Individueel Merkteken"))}
      ${field(L("Email du joueur ou de la joueuse", "Player email", "E-mail van de speler"))}${field(L("Épisodes joués / XP", "Episodes played / XP", "Gespeelde episodes / XP"))}
    </div>
    <h2>${L("Caractéristiques", "Characteristics", "Kenmerken")}</h2>
    <div class="grid g6">
      ${field(t("sheet.pvTotal"), 1.2)}${field(t("sheet.paTotal"), 1.2)}${field(t("sheet.bagarre"), 1.2)}${field("GM", 1.2)}${field("GO", 1.2)}${field("GA", 1.2)}
    </div>
    <div class="grid g3" style="margin-top:0.2cm">
      ${field(t("sheet.lifeStones"), 1)}${field(t("sheet.abyss"), 1)}${field(t("sheet.deathObsidian"), 1)}
    </div>
    <h2>${t("sheet.skillsChosen")}</h2>
    <div class="grid g2">
      <div class="linebox">${lines(12)}</div><div class="linebox">${lines(12)}</div>
    </div>
    <h2>${t("sheet.spells")}</h2>
    <table>
      <tr>${[1, 2, 3, 4].map((n) => `<th style="width:25%">${t("sheet.level")} ${n}</th>`).join("")}</tr>
      ${Array.from({ length: 4 }, () => `<tr>${"<td style=\"height:0.85cm\"></td>".repeat(4)}</tr>`).join("")}
    </table>
    <div class="footer"><div>${ORGA_CONTACT_LINE(language)}</div></div>
  </div>

  <!-- PAGE 2 -->
  <div class="page">
    <h1>${t("sheet.progression")}</h1>
    <h2>${t("sheet.rituals")}</h2>
    <table>
      <tr><th style="width:50%">${t("sheet.school")} 1</th><th style="width:50%">${t("sheet.school")} 2</th></tr>
      ${Array.from({ length: 3 }, () => `<tr><td style="height:0.85cm"></td><td style="height:0.85cm"></td></tr>`).join("")}
    </table>
    <h2>${t("sheet.learnedSkills")}</h2>
    <div class="grid g2"><div class="grid">${num(6)}</div><div class="grid">${num(6, 7)}</div></div>
    <h2>${t("sheet.freeSkills")} / ${t("sheet.forbiddenSkills")}</h2>
    <div class="grid g2"><div class="linebox">${lines(4)}</div><div class="linebox">${lines(4)}</div></div>
    <h2>${t("sheet.sequelae")}</h2>
    <div class="grid g3">${num(6)}</div>
    <h2>${t("sheet.diseases")}</h2>
    <div class="grid g3">${num(3)}</div>
    <h2>${t("sheet.argousineContract")}</h2>
    <div class="linebox">${lines(2)}</div>
    <h2>${t("sheet.remarks")}</h2>
    <div class="linebox">${lines(4)}</div>
    <div class="footer">
      <div>${ORGA_CONTACT_LINE(language)}</div>
      <div>${t("sheet.contactOrga")}</div>
    </div>
  </div>

  ${page3}
</body>
</html>`;
}
