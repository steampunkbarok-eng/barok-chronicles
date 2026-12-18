import { ORGA_CONTACT_LINE } from './sheetContact';
import { translateGameData } from "@/i18n/gameData";
import { getGlande, glandeTexte } from '@/data/glandesDraconiques';
import { translateFactionText } from "@/i18n/factionTexts2027";
import { ecolesRituelsFiche as nettoyerEcolesFiche, ecoleDe, ecolesRituels, ecolesSorts, getEcole, getRituel, getSort } from "@/lib/magie";

interface SheetCharacter {
  nom: string;
  prenom: string;
  faction: string;
  espece: string;
  competences: string[];
  pvTotal: number;
  paTotal: number;
  scoreBagarre: number;
  email: string;
  pierresDeVie: number;
  abime: number;
  goOrigine?: number;
  especeGratuit?: string;
  especeInterdit?: string;
  factionInterdit?: string;
  origines?: string[];
  marqueCollective?: string;
  marqueCollectiveDetail?: string;
  marqueIndividuelle?: string;
  marqueIndividuelleDetail?: string;
  glandeDraconique?: string;
  sorts?: { niv1: number; niv2: number; niv3: number; niv4: number };
  afficherSortilleges?: boolean;
  ecolesMagie?: string[];
  ecolesRituelsMagie?: string[];
  sortsChoisis?: string[];
  rituelsChoisis?: string[];
  /** Fiche spéciale de l'Organisation (PJ, PPJ, PNJ, Monstre) : libellés déjà traduits, magie sans restriction d'accès. */
  special?: {
    type: string;
    espece?: string;
    nomsCompetences?: Record<string, string>;
    attaques?: string;
    resistances?: string;
    sensibilites?: string;
    obsidiennes?: number;
    notes?: string;
    /** Magie aux noms déjà résolus (écoles des livrets, écoles oubliées ou interdites, magies inventées). */
    magie?: { ecolesSorts: string[]; sortsParNiveau: string[][]; rituels: { ecole: string; noms: string[] }[]; enchantements: string };
  };
}

export function generateCharacterSheetHTML(
  character: SheetCharacter,
  language: 'fr' | 'en' | 'nl',
  t: (key: string) => string
): string {
  const competencesMagiques = ["Initié", "Ritualiste", "Tisseur", "Guérisseur", "Clerc", "Cérémonialiste"];
  const aCompetenceMagique = character.competences.some(c => competencesMagiques.includes(c));
  const afficherMagie = aCompetenceMagique || character.afficherSortilleges;
  // Téphromancie : les Pierres de Vie deviennent des Obsidiennes de la Mort
  const tephromancie = character.marqueIndividuelle === "Téphromancie";

  // Écoles choisies, sortilèges et rituels nommés (mêmes tableaux, mêmes lignes que la fiche à remplir)
  const choixMagie = nettoyerEcolesFiche({ ecoles: character.ecolesMagie || [], ecolesRit: character.ecolesRituelsMagie || [], sorts: character.sortsChoisis || [], rituels: character.rituelsChoisis || [] });
  const court = (texte: string, max: number) => (texte.length > max ? `${texte.slice(0, max - 1).trimEnd()}…` : texte);
  const nomEcole = (id: string) => getEcole(id)?.nom[language] || '';
  const titreEcoles = (noms: string[]) =>
    noms.map((nom, i) => `<span style="padding-left: ${i === 0 ? '2.5cm' : '1cm'};">${nom}</span>`).join('');
  const special = character.special;
  const echapper = (texte: string) => texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const nomCompetence = (comp: string) => special?.nomsCompetences?.[comp] || translateGameData(comp, 'competence', language);
  const libelleSpecial = language === 'en'
    ? { a: 'Special attacks', r: 'Resistances and immunities', s: 'Sensitivities (what wounds it)', e: 'Special enchantments', t: 'Type' }
    : language === 'nl'
    ? { a: 'Speciale aanvallen', r: 'Weerstanden en immuniteiten', s: 'Gevoeligheden (wat het verwondt)', e: 'Bijzondere betoveringen', t: 'Type' }
    : { a: 'Attaques spéciales', r: 'Résistances et immunités', s: 'Sensibilités (ce qui la blesse)', e: 'Enchantements spéciaux', t: 'Type' };
  // Fiche spéciale : la magie arrive déjà résolue (aucune règle d'accès) ; fiche de joueur : écoles permises par ses compétences
  const magieSpeciale = special?.magie;
  const ecolesDesSorts = ecolesSorts(choixMagie, character.competences, character.espece);
  const ecolesDesRituels = ecolesRituels(choixMagie, character.competences, character.espece);
  const lignesDeRituels: { ecole: string; noms: string[] }[] = magieSpeciale
    ? magieSpeciale.rituels.map((r) => ({ ecole: echapper(r.ecole), noms: r.noms }))
    : ecolesDesRituels.map((id) => ({ ecole: nomEcole(id), noms: choixMagie.rituels.filter((r) => ecoleDe(r) === id).map((r) => getRituel(r)?.nom[language] || '') }));
  const enTeteSorts = titreEcoles(magieSpeciale ? magieSpeciale.ecolesSorts.map(echapper) : (ecolesDesSorts.length ? ecolesDesSorts : choixMagie.ecoles).map(nomEcole));
  const enTeteRituels = titreEcoles(lignesDeRituels.map((l) => l.ecole));
  const sortsParNiveau = magieSpeciale
    ? magieSpeciale.sortsParNiveau
    : [1, 2, 3, 4].map((niveau) => choixMagie.sorts.map(getSort).filter((s) => s && s.niveau === niveau).map((s) => s!.nom[language]));
  const celluleVide = '<td style="min-height: 1.5cm; padding: 0.2cm;"></td>';
  const cellule = (texte: string | undefined, max: number) =>
    texte ? `<td style="padding: 0 0.1cm 0.16cm 0.1cm; font-size: 7.5pt; line-height: 1.25;">${echapper(court(texte, max))}</td>` : celluleVide;
  // Deux lignes d'écoles comme sur la fiche vierge ; une ligne de plus seulement si une 3e école de rituels existe
  const lignesRituels = Math.max(2, lignesDeRituels.length);

  return `
<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <title>Fiche Personnage - ${character.prenom} ${character.nom}</title>
  <style>
    @page {
      size: A4;
      margin: 1cm;
    }
    * {
      box-sizing: border-box;
      font-variant-ligatures: none;
      font-kerning: none;
      letter-spacing: normal;
    }
    body {
      font-family: Arial, sans-serif;
      font-size: 9pt;
      line-height: 1.3;
      color: #000;
      max-width: 21cm;
      margin: 0 auto;
      padding: 0.5cm;
    }
    .page {
      display: flow-root;
      page-break-after: always;
    }
    .page:last-child {
      page-break-after: auto;
    }
    h1 {
      text-align: center;
      font-size: 14pt;
      font-weight: bold;
      margin: 0 0 0.2cm 0;
      padding: 0.15cm;
      border: 2px solid #000;
      background: #e0e0e0;
    }
    h2 {
      line-height: 1.4;
      font-size: 10pt;
      font-weight: bold;
      margin: 0.3cm 0 0.15cm 0;
      padding: 0.1cm 0.15cm;
      border-bottom: 2px solid #000;
      background: #f0f0f0;
    }
    .section {
      margin-bottom: 0.2cm;
    }
    .info-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.15cm;
      margin-bottom: 0.2cm;
    }
    .info-item {
      border: 1px solid #000;
      padding: 0.1cm;
    }
    .info-label {
      font-weight: bold;
      font-size: 7pt;
      text-transform: uppercase;
      margin-bottom: 0.08cm;
    }
    .info-value {
      font-size: 9pt;
    }
    .stats-row {
      display: flex;
      justify-content: space-around;
      padding: 0.2cm;
      border: 2px solid #000;
      background: #f5f5f5;
      margin-bottom: 0.2cm;
    }
    .stat {
      text-align: center;
    }
    .stat-label {
      font-weight: bold;
      font-size: 7pt;
      text-transform: uppercase;
    }
    .stat-value {
      font-size: 14pt;
      font-weight: bold;
      margin-top: 0.08cm;
    }
    .two-columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.2cm;
    }
    .competences-box {
      border: 1px solid #000;
      padding: 0.15cm;
      min-height: 4cm;
    }
    .competence-item {
      padding: 0.08cm;
      margin-bottom: 0.08cm;
      border-left: 2px solid #000;
      padding-left: 0.15cm;
    }
    .empty-boxes {
      display: flex;
      gap: 0.15cm;
      margin-bottom: 0.2cm;
    }
    .empty-box {
      flex: 1;
      border: 1px solid #000;
      padding: 0.15cm;
      min-height: 1cm;
    }
    .empty-box-label {
      font-weight: bold;
      font-size: 8pt;
      margin-bottom: 0.1cm;
    }
    .long-box {
      border: 1px solid #000;
      padding: 0.15cm;
      min-height: 1.5cm;
      margin-bottom: 0.2cm;
    }
    .rect-box {
      border: 2px solid #000;
      padding: 0.3cm;
      text-align: center;
      min-height: 1.5cm;
      margin-bottom: 0.3cm;
    }
    .rect-box-label {
      font-weight: bold;
      font-size: 8pt;
      margin-bottom: 0.3cm;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8pt;
      margin-bottom: 0.3cm;
    }
    table td, table th {
      border: 1px solid #000;
      padding: 0.1cm;
      text-align: left;
    }
    table th {
      background: #e0e0e0;
      font-weight: bold;
    }
    .footer {
      line-height: 1.5;
      padding-bottom: 0.3cm;
      margin-top: 0.5cm;
      padding-top: 0.2cm;
      border-top: 1px solid #666;
      font-size: 7pt;
      color: #666;
    }
    @media print {
      body {
        padding: 0;
      }
      .no-print {
        display: none;
      }
    }
  </style>
</head>
<body>
  <!-- PAGE 1 -->
  <div class="page">
    <h1>${t('sheet.title')}${special ? ` — ${special.type}` : ''}</h1>
    
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">${t('sheet.nameTO')}</div>
        <div class="info-value">${character.prenom}</div>
      </div>
      <div class="info-item">
        <div class="info-label">${t('sheet.nameTI')}</div>
        <div class="info-value">${character.nom}</div>
      </div>
      <div class="info-item">
        <div class="info-label">${t('sheet.faction')}</div>
        <div class="info-value">${special ? echapper(character.faction) : character.faction || t('sheet.none')}</div>
      </div>
      <div class="info-item">
        <div class="info-label">${t('sheet.species')}</div>
        <div class="info-value">${special ? echapper(special.espece || '') : translateGameData(character.espece, 'espece', language)}</div>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat">
        <div class="stat-label">${t('sheet.pvTotal')}</div>
        <div class="stat-value">${character.pvTotal}</div>
      </div>
      <div class="stat">
        <div class="stat-label">${t('sheet.paTotal')}</div>
        <div class="stat-value">${character.paTotal}</div>
      </div>
      <div class="stat">
        <div class="stat-label">${t('sheet.bagarre')}</div>
        <div class="stat-value">${character.scoreBagarre}</div>
      </div>
      <div class="stat">
        <div class="stat-label">GM</div>
        <div class="stat-value"></div>
      </div>
      <div class="stat">
        <div class="stat-label">GO</div>
        <div class="stat-value">${character.goOrigine || ''}</div>
      </div>
      <div class="stat">
        <div class="stat-label">GA</div>
        <div class="stat-value"></div>
      </div>
    </div>

    <div class="info-grid" style="margin-bottom: 0.2cm;">
      <div class="info-item" style="grid-column: span 2;">
        <div class="info-label">${tephromancie ? t('sheet.deathObsidian') : t('sheet.lifeStones')}</div>
        <div class="info-value" style="min-height: 0.6cm; font-size: 12pt; font-weight: bold;">${character.pierresDeVie}</div>
      </div>
      <div class="info-item" style="grid-column: span 2;">
        <div class="info-label">${t('sheet.abyss')}</div>
        <div class="info-value" style="min-height: 0.6cm; font-size: 12pt; font-weight: bold;">${character.abime}</div>
      </div>
    </div>

    ${tephromancie ? '' : `
    <div style="font-weight: bold; font-size: 8pt; margin: 0.15cm 0 0.05cm 0;">${t('sheet.deathObsidian')}</div>
    <div style="min-height: 1cm; padding: 0.2cm; margin-bottom: 0.1cm; font-size: 12pt; font-weight: bold;">${special?.obsidiennes ? special.obsidiennes : ''}</div>`}

    <h2>${t('sheet.skillsChosen')} (${character.competences.length})</h2>
    <div class="two-columns">
      <div class="competences-box" style="min-height: 4cm;">
        ${character.competences.slice(0, Math.ceil(character.competences.length / 2)).map(comp => `<div class="competence-item">✓ ${nomCompetence(comp)}</div>`).join('')}
        ${character.sorts && (character.sorts.niv1 > 0 || character.sorts.niv2 > 0 || character.sorts.niv3 > 0 || character.sorts.niv4 > 0) ? `
          <div style="margin-top: 0.3cm; padding-top: 0.2cm; border-top: 1px dashed #666;">
            <div style="font-weight: bold; font-size: 8pt; margin-bottom: 0.1cm;">${t('sheet.spells').toUpperCase()}:</div>
            ${character.sorts.niv1 > 0 ? `<div class="competence-item" style="font-size: 8pt;">✓ ${character.sorts.niv1} ${t('sheet.spell')}(s) ${t('sheet.level')} 1</div>` : ''}
            ${character.sorts.niv2 > 0 ? `<div class="competence-item" style="font-size: 8pt;">✓ ${character.sorts.niv2} ${t('sheet.spell')}(s) ${t('sheet.level')} 2</div>` : ''}
          </div>
        ` : ''}
      </div>
      <div class="competences-box" style="min-height: 4cm;">
        ${character.competences.slice(Math.ceil(character.competences.length / 2)).map(comp => `<div class="competence-item">✓ ${nomCompetence(comp)}</div>`).join('')}
        ${character.sorts && (character.sorts.niv3 > 0 || character.sorts.niv4 > 0) ? `
          <div style="margin-top: 0.3cm; padding-top: 0.2cm; border-top: 1px dashed #666;">
            ${character.sorts.niv3 > 0 ? `<div class="competence-item" style="font-size: 8pt;">✓ ${character.sorts.niv3} ${t('sheet.spell')}(s) ${t('sheet.level')} 3</div>` : ''}
            ${character.sorts.niv4 > 0 ? `<div class="competence-item" style="font-size: 8pt;">✓ ${character.sorts.niv4} ${t('sheet.spell')}(s) ${t('sheet.level')} 4</div>` : ''}
          </div>
        ` : ''}
      </div>
    </div>

    ${afficherMagie ? `<h2>${t('sheet.spells')}${enTeteSorts}</h2>
    <table>
      <tr>
        <th style="width: 25%;">${t('sheet.level')} 1</th>
        <th style="width: 25%;">${t('sheet.level')} 2</th>
        <th style="width: 25%;">${t('sheet.level')} 3</th>
        <th style="width: 25%;">${t('sheet.level')} 4</th>
      </tr>
      ${Array(6).fill(0).map((_, ligne) => `<tr>${sortsParNiveau.map((noms) => cellule(noms[ligne], 34)).join('')}</tr>`).join('')}
    </table>` : ''}

    ${afficherMagie ? `<h2>${t('sheet.rituals')}${enTeteRituels}</h2>
    <table>
      ${Array(lignesRituels).fill(0).map((_, ligne) => {
        const ecoleLigne = lignesDeRituels[ligne];
        const rituels = ecoleLigne ? ecoleLigne.noms : [];
        const enTete = (n: number) => ecoleLigne ? `${ecoleLigne.ecole} ${n}` : `${t('sheet.school')} ${ligne + 1} ${t('sheet.spell')} ${n}`;
        return `<tr>${[1, 2, 3, 4, 5].map((n) => `<th style="width: 20%;">${enTete(n)}</th>`).join('')}</tr>
      <tr>${[0, 1, 2, 3, 4].map((n) => cellule(rituels[n], 25)).join('')}</tr>`;
      }).join('')}
    </table>` : ''}

    <div class="two-columns">
      <div>
        <h3 style="font-size: 10pt; font-weight: bold; margin: 0.2cm 0; padding: 0.1cm; background: #e0e0e0; border: 1px solid #000;">${t('sheet.freeSkills')}</h3>
        <div class="competences-box" style="min-height: 2.5cm;">
          ${character.especeGratuit && character.especeGratuit !== 'Aucun' ? 
            `<div style="font-size: 8pt;">${character.especeGratuit.split('+').map(comp => `<div class="competence-item">✓ ${translateGameData(comp.trim(), 'especeSpecial', language)}</div>`).join('')}</div>` : 
            `<div style="font-size: 8pt; font-style: italic;">${t('sheet.noFreeSkills')}</div>`}
        </div>
      </div>
      <div>
        <h3 style="font-size: 10pt; font-weight: bold; margin: 0.2cm 0; padding: 0.1cm; background: #e0e0e0; border: 1px solid #000;">${t('sheet.forbiddenSkills')}</h3>
        <div class="competences-box" style="min-height: 2.5cm;">
          ${character.especeInterdit && character.especeInterdit !== 'Aucun' ? 
            `<div style="font-size: 8pt;">${character.especeInterdit.split('+').map(comp => `<div class="competence-item">✗ ${translateGameData(comp.trim(), 'especeSpecial', language)}</div>`).join('')}</div>` : 
            `<div style="font-size: 8pt; font-style: italic;">${t('sheet.noForbiddenSkills')}</div>`}
        </div>
      </div>
    </div>

    ${character.factionInterdit && character.factionInterdit !== 'Aucun' ? `
    <div style="border: 2px solid #c00; background: #ffe0e0; padding: 0.3cm; margin: 0.3cm 0; page-break-inside: avoid; page-break-after: auto;">
      <div style="font-weight: bold; font-size: 9pt; color: #c00; margin-bottom: 0.1cm;">⚠️ ${t('sheet.factionForbidden')}</div>
      <div style="font-size: 8pt; color: #000;">${character.factionInterdit.split('+').map(comp => translateGameData(comp.trim(), 'titre', language)).join(', ')}</div>
    </div>
    ` : ''}

    ${(character.origines?.length || character.marqueCollective || character.marqueIndividuelle) ? `
    <div style="border: 1px solid #000; padding: 0.3cm; margin: 0.3cm 0; page-break-inside: avoid;">
      <div style="font-weight: bold; font-size: 9pt; margin-bottom: 0.1cm;">${language === 'en' ? 'Origins & Marks' : language === 'nl' ? 'Oorsprongen & Merken' : 'Origines & Marques'}</div>
      ${character.origines?.length ? `<div style="font-size: 8pt;">${language === 'en' ? 'Faction origins' : language === 'nl' ? 'Factie-oorsprongen' : 'Origines de faction'} : ${character.origines.map((o) => translateFactionText(o, language)).join(' · ')}</div>` : ''}
      ${character.marqueCollective ? `<div style="font-size: 8pt;">${language === 'en' ? 'Collective Mark' : language === 'nl' ? 'Collectief Merk' : 'Marque collective'} : ${translateFactionText(character.marqueCollective, language)}${character.marqueCollectiveDetail ? ` — <em>${character.marqueCollectiveDetail}</em>` : ''}</div>` : ''}
      ${character.marqueIndividuelle ? `<div style="font-size: 8pt; font-weight: bold;">${language === 'en' ? 'Individual Mark' : language === 'nl' ? 'Individueel Merk' : 'Marque individuelle'} : ${translateFactionText(character.marqueIndividuelle, language)}${character.marqueIndividuelleDetail ? ` — <em>${character.marqueIndividuelleDetail}</em>` : ''}</div>` : ''}
    </div>
    ` : ''}

    ${special && (special.attaques || special.resistances || special.sensibilites || special.magie?.enchantements) ? `
    <div style="border: 1px solid #000; padding: 0.3cm; margin: 0.3cm 0; page-break-inside: avoid;">
      ${special.attaques ? `<div style="font-size: 8pt;"><strong>${libelleSpecial.a}</strong> : ${echapper(special.attaques)}</div>` : ''}
      ${special.resistances ? `<div style="font-size: 8pt;"><strong>${libelleSpecial.r}</strong> : ${echapper(special.resistances)}</div>` : ''}
      ${special.sensibilites ? `<div style="font-size: 8pt;"><strong>${libelleSpecial.s}</strong> : ${echapper(special.sensibilites)}</div>` : ''}
      ${special.magie?.enchantements ? `<div style="font-size: 8pt;"><strong>${libelleSpecial.e}</strong> : ${echapper(special.magie.enchantements)}</div>` : ''}
    </div>
    ` : ''}

    ${(() => {
      const g = getGlande(character.glandeDraconique);
      if (!g) return '';
      const tx = glandeTexte(g, language);
      const lbl = language === 'en'
        ? { t: 'Draconic glands', s: 'Spit', r: 'Resistance and particularity', v: 'Vulnerability', d: 'day' }
        : language === 'nl'
        ? { t: 'Drakenklieren', s: 'Spuwsel', r: 'Weerstand en eigenheid', v: 'Gevoeligheid', d: 'dag' }
        : { t: 'Glandes draconiques', s: 'Crachat', r: 'Résistance et particularité', v: 'Sensibilité', d: 'jour' };
      return `
    <div style="border: 1px solid #000; padding: 0.3cm; margin: 0.3cm 0; page-break-inside: avoid;">
      <div style="font-weight: bold; font-size: 9pt; margin-bottom: 0.1cm;">${lbl.t} : ${tx.couleur}</div>
      <div style="font-size: 8pt;"><strong>${lbl.s}</strong> : ${tx.crachat} (« ${g.annonce} », 1×/${lbl.d})</div>
      <div style="font-size: 8pt;"><strong>${lbl.r}</strong> : ${tx.resistance}</div>
      <div style="font-size: 8pt;"><strong>${lbl.v}</strong> : ${tx.sensibilite}</div>
      ${tx.note ? `<div style="font-size: 8pt;"><em>${tx.note}</em></div>` : ''}
    </div>`;
    })()}


  </div>
  <div class="page">
    <h2>${t('sheet.learnedSkills')}</h2>
    <div class="two-columns">
      <div style="display: grid; grid-template-columns: 1fr; gap: 0.2cm;">
        ${Array(6).fill(0).map((_, i) => `<div class="empty-box" style="min-height: 0.8cm;"><div class="empty-box-label">${i + 1}.</div></div>`).join('')}
      </div>
      <div style="display: grid; grid-template-columns: 1fr; gap: 0.2cm;">
        ${Array(6).fill(0).map((_, i) => `<div class="empty-box" style="min-height: 0.8cm;"><div class="empty-box-label">${i + 7}.</div></div>`).join('')}
      </div>
    </div>

    <div style="page-break-inside: avoid;">
    <h2>${t('sheet.sequelae')}</h2>
    <div class="empty-boxes">
      <div class="empty-box">
        <div class="empty-box-label">1.</div>
      </div>
      <div class="empty-box">
        <div class="empty-box-label">2.</div>
      </div>
      <div class="empty-box">
        <div class="empty-box-label">3.</div>
      </div>
      <div class="empty-box">
        <div class="empty-box-label">4.</div>
      </div>
      <div class="empty-box">
        <div class="empty-box-label">5.</div>
      </div>
    </div>
    </div>

    <h2>${t('sheet.diseases')}</h2>
    <div class="empty-boxes">
      <div class="empty-box" style="min-height: 1.2cm;">
        <div class="empty-box-label">1.</div>
      </div>
      <div class="empty-box" style="min-height: 1.2cm;">
        <div class="empty-box-label">2.</div>
      </div>
      <div class="empty-box" style="min-height: 1.2cm;">
        <div class="empty-box-label">3.</div>
      </div>
      <div class="empty-box" style="min-height: 1.2cm;">
        <div class="empty-box-label">4.</div>
      </div>
      <div class="empty-box" style="min-height: 1.2cm;">
        <div class="empty-box-label">5.</div>
      </div>
    </div>

    <div style="font-size: 7pt; color: #666; font-style: italic; margin: 0.3cm 0; padding: 0.2cm; background: #f9f9f9; border-left: 2px solid #666;">
      ℹ️ ${t('sheet.note')}
    </div>

    <h2>${t('sheet.argousineContract')}</h2>
    <div class="long-box"></div>

    <h2>${t('sheet.remarks')}</h2>
    <div class="long-box" style="font-size: 8pt; white-space: pre-wrap;">${special?.notes ? echapper(special.notes) : ''}</div>

    <div class="footer">
      <div><strong>${t('sheet.contact')}</strong> ${character.email} &nbsp;|&nbsp; <strong>${t('sheet.creationDate')}</strong> ${new Date().toLocaleDateString(language === 'en' ? 'en-US' : language === 'nl' ? 'nl-NL' : 'fr-FR')}</div>
      <div>${ORGA_CONTACT_LINE(language)}</div>
      <div>${t('sheet.contactOrga')}</div>
    </div>
  </div>

  <!-- PAGE 2 -->
  <div class="page">
    <h1>${t('announcements.title')}</h1>
    
    <table>
      <tr>
        <th style="width: 20%;">${t('announcements.announcement')}</th>
        <th>${t('announcements.effect')}</th>
      </tr>
      <tr><td><strong>ABÎME X</strong></td><td>${t('announcements.abyss')}</td></tr>
      <tr><td><strong>ANIMATE DEAD</strong></td><td>${t('announcements.animateDead')}</td></tr>
      <tr><td><strong>BACK OFF</strong></td><td>${t('announcements.backOff')}</td></tr>
      <tr><td><strong>BLIND</strong></td><td>${t('announcements.blind')}</td></tr>
      <tr><td><strong>BONFIRE</strong></td><td>${t('announcements.bonfire')}</td></tr>
      <tr><td><strong>BURN</strong></td><td>${t('announcements.burn')}</td></tr>
      <tr><td><strong>CRUSH</strong></td><td>${t('announcements.crush')}</td></tr>
      <tr><td><strong>DEAD</strong></td><td>${t('announcements.dead')}</td></tr>
      <tr><td><strong>DISPEL MAGIC</strong></td><td>${t('announcements.dispelMagic')}</td></tr>
      <tr><td><strong>ENCHANTED</strong></td><td>${t('announcements.enchanted')}</td></tr>
      <tr><td><strong>GRACE</strong></td><td>${t('announcements.grace')}</td></tr>
      <tr><td><strong>HEAL</strong></td><td>${t('announcements.heal')}</td></tr>
      <tr><td><strong>HEADACHE</strong></td><td>${t('announcements.headache')}</td></tr>
      <tr><td><strong>HOLY</strong></td><td>${t('announcements.holy')}</td></tr>
      <tr><td><strong>ICE</strong></td><td>${t('announcements.ice')}</td></tr>
      <tr><td><strong>MERCURY</strong></td><td>${t('announcements.mercury')}</td></tr>
      <tr><td><strong>MUTE</strong></td><td>${t('announcements.mute')}</td></tr>
      <tr><td><strong>PAF</strong></td><td>${t('announcements.paf')}</td></tr>
      <tr><td><strong>RAISE DEAD</strong></td><td>${t('announcements.raiseDead')}</td></tr>
      <tr><td><strong>RESIST</strong></td><td>${t('announcements.resist')}</td></tr>
      <tr><td><strong>REVEAL</strong></td><td>${t('announcements.reveal')}</td></tr>
      <tr><td><strong>SILVER</strong></td><td>${t('announcements.silver')}</td></tr>
      <tr><td><strong>SHOCK</strong></td><td>${t('announcements.shock')}</td></tr>
      <tr><td><strong>SLEEP</strong></td><td>${t('announcements.sleep')}</td></tr>
      <tr><td><strong>STEP BACK</strong></td><td>${t('announcements.stepBack')}</td></tr>
      <tr><td><strong>STRIKE DOWN</strong></td><td>${t('announcements.strikeDown')}</td></tr>
      <tr><td><strong>THROUGH</strong></td><td>${t('announcements.through')}</td></tr>
      <tr><td><strong>TOXIC</strong></td><td>${t('announcements.toxic')}</td></tr>
    </table>

    <h2>${t('brawl.title')}</h2>
    <div style="border: 2px solid #000; padding: 0.3cm; background: #f9f9f9; margin-bottom: 0.4cm;">
      <p style="margin: 0.1cm 0;"><strong>${t('brawl.conditions')}</strong></p>
      <ul style="margin: 0.1cm 0; padding-left: 0.5cm;">
        <li>${t('brawl.condition1')}</li>
        <li>${t('brawl.condition2')}</li>
      </ul>
      <p style="margin: 0.2cm 0;"><strong>${t('brawl.rules')}</strong></p>
      <ul style="margin: 0.1cm 0; padding-left: 0.5cm;">
        <li>${t('brawl.rule1')}</li>
        <li>${t('brawl.rule2')}</li>
        <li>${t('brawl.rule3')}</li>
      </ul>
      <p style="margin: 0.2cm 0; color: #c00;"><strong>⚠ ${t('brawl.prohibitions')}</strong></p>
      <ul style="margin: 0.1cm 0; padding-left: 0.5cm; color: #c00;">
        <li>${t('brawl.prohibition1')}</li>
        <li>${t('brawl.prohibition2')}</li>
      </ul>
    </div>

    <div class="footer" style="margin-top: 0.5cm;">
      <strong>${t('brawl.reference')}</strong> | 
      ${t('brawl.mustAnnounce')}
    </div>
  </div>
</body>
</html>`;
}
