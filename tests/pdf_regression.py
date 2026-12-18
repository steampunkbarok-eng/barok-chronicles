import asyncio, base64, json
from pathlib import Path
from playwright.async_api import async_playwright
OUT=Path('/tmp/browser/pdf-regression')
OUT.mkdir(parents=True, exist_ok=True)
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  page=await browser.new_page()
  await page.goto('http://localhost:8080',wait_until='networkidle')
  for lang in ['fr','en','nl']:
   result=await page.evaluate("""async (lang) => {
    const {generateCharacterSheetHTML}=await import('/src/utils/characterSheetHTML.ts');
    const {generateFactionSheetHTML}=await import('/src/components/FactionSheet.tsx');
    const {generateBlankCharacterSheetHTML}=await import('/src/utils/blankCharacterSheetHTML.ts');
    const {generateOrgaBlankSheetHTML}=await import('/src/utils/orgaBlankSheetHTML.ts');
    const {generateCharacterSheetPdfBase64}=await import('/src/utils/characterSheetPdf.ts');
    const {translations}=await import('/src/i18n/translations.ts');
    const t=k=>translations[lang][k]||translations.en[k]||k;
    const c={nom:'Test PDF '+lang, prenom:'Contrôle Orga', faction:'Test Orga 2026-2027', espece:'Draconide', competences:['Initié','Tisseur','Ritualiste','Clerc','Guérisseur','Mystique','Forgeron','Armurier','Endurance','Bretteur','Alphabétisation commune','Alphabétisation avancée'],pvTotal:3,paTotal:2,scoreBagarre:4,email:'steampunk.barok@gmail.com',pierresDeVie:24,abime:10,sorts:{niv1:2,niv2:2,niv3:1,niv4:1},glandeDraconique:'Mauve',marqueIndividuelle:'Semence du Dragon', origines:['Bande organisée','Bourgeois'], ecolesMagie:['arcanes','chamanisme'], ecolesRituelsMagie:['chamanisme'], sortsChoisis:['arcanes-1-1','arcanes-2-1','chamanisme-1-1','chamanisme-2-1','chamanisme-3-1','chamanisme-4-1','alchimie-1-1','guerison-1-1'], rituelsChoisis:['chamanisme-r1','chamanisme-r2','chamanisme-r3','alchimie-r1','alchimie-r2','alchimie-r5']};
    const f={nom:'Test PDF '+lang,propriete:'Fief de test',batiment:{type:'Bâtiment',nom:'Distillerie des Mille Saveurs',avantages:'3 Oliga sabré + 3 Alcool pur + 1 Tonnelet'},origines:['Bande organisée','Bourgeois'],marqueCollective:'Marque secrète',marqueCollectiveDetail:'Contacter Orga',descriptionCourte:'Test de génération',background:'Test de la fiche de faction complète.',contactEmail:'steampunk.barok@gmail.com',dateCreation:'27/11/2026'};
    const characterHTML=generateCharacterSheetHTML(c,lang,t),factionHTML=generateFactionSheetHTML(f,lang),blankHTML=generateBlankCharacterSheetHTML(lang,t),orgaHTML=generateOrgaBlankSheetHTML(lang,t);
    const fsp=await import('/src/lib/ficheSpeciale.ts');
    const espece={id:'x',nom:'Goule des brumes',nom_en:'Mist ghoul',nom_nl:'Mistghoul',competences_gratuites:[fsp.idOrga('morsure'),'Endurance accrue'],competences_interdites:['Clerc'],attaques:{annonces:['toxic'],ecoles:[],sorts:[],texte:''},resistances:{annonces:['fear','sleep'],ecoles:['necromancie'],sorts:[],texte:''},sensibilites:{annonces:['holy'],ecoles:['arcanes'],sorts:[],texte:'feu'},pv_par_localisation:3,pa_naturelle:1};
    const fiche=fsp.appliquerEspece({...fsp.ficheVide(lang),typeFiche:'monstre',nomTI:'Test PDF '+lang,nomTO:'Contrôle Orga',competences:['Tisseur',fsp.idOrga('sang-froid'),fsp.idOrga('devoreur')],ecolesMagie:['necromancie','ferromancie'],ecolesRituelsMagie:['necromancie'],sortsChoisis:['necromancie-1-1','necromancie-2-1','ferromancie-1-3'],rituelsChoisis:['necromancie-r1'],ecolesEnchantements:['spiritisme'],enchantementsChoisis:['spiritisme-e1'],magiesPerso:[{id:'persox',nom:'Thaumaturgie',description:'',sorts:[{id:'persox-s1',niveau:3,nom:'Mutation Krak',detail:''}],rituels:[{id:'persox-r1',nom:'Creuset Krak',detail:''}],enchantements:[{id:'persox-e1',nom:'Rune instable',detail:''}]}],manuel:{go:25,obsidiennes:4},notes:'Garde le pont.'},{especeSpeciale:espece});
    const specialHTML=generateCharacterSheetHTML(fsp.versFicheImprimable(fiche,'steampunk.barok@gmail.com'),lang,fsp.traducteur(lang));
    return {specialHTML,specialPDF:await generateCharacterSheetPdfBase64(specialHTML),orgaHTML,orgaPDF:await generateCharacterSheetPdfBase64(orgaHTML),characterHTML,factionHTML,blankHTML,blankPDF:await generateCharacterSheetPdfBase64(blankHTML),characterPDF:await generateCharacterSheetPdfBase64(characterHTML),factionPDF:await generateCharacterSheetPdfBase64(factionHTML)};
   }""",lang)
   for kind in ['character','faction','blank','orga','special']:
    (OUT/f'{kind}_{lang}.pdf').write_bytes(base64.b64decode(result[kind+'PDF']))
    (OUT/f'{kind}_{lang}.html').write_text(result[kind+'HTML'])
    await page.set_content(result[kind+'HTML'])
    await page.evaluate("""async () => {const {fitSheetForPrint}=await import('/src/utils/characterSheetPdf.ts'); await document.fonts.ready;fitSheetForPrint(document);}""")
    await page.pdf(path=str(OUT/f'{kind}_{lang}_print.pdf'),format='A4',print_background=True,prefer_css_page_size=True)
    from pypdf import PdfReader
    from PIL import ImageStat
    from io import BytesIO
    pdf = PdfReader(BytesIO(base64.b64decode(result[kind+'PDF'])))
    assert len(pdf.pages) == (2 if kind == 'faction' else 3), (lang, kind, 'page count')
    for pdf_page in pdf.pages:
     image = next(iter(pdf_page.images)).image.convert('RGB')
     assert min(ImageStat.Stat(image).extrema[0]) < 100, (lang, kind, 'blank page')
    printed = PdfReader(OUT/f'{kind}_{lang}_print.pdf')
    assert len(printed.pages) == len(pdf.pages), (lang, kind, 'print pagination')
    if kind == 'character':
     assert 'steampunk.barok@gmail.com' in (printed.pages[1].extract_text() or ''), (lang,'missing orga contact under remarks')
    if kind == 'character':
     page1 = printed.pages[0].extract_text() or ''
     for word in {'fr':['Arcanes','Chamanisme','Alchimie','Gri-gri','Barrière fantôme'],'en':['Arcana','Shamanism','Alchemy','Gris-gris','Phantom barrier'],'nl':['Arcanen','Sjamanisme','Alchemie','Gri-gri','Spookbarrière']}[lang]:
      assert word in page1, (lang, 'missing magic selection on sheet', word)
    if kind == 'special':
     page1 = printed.pages[0].extract_text() or ''
     for word in {'fr':['Monstre','Goule des brumes','Morsure','Sang-froid','Dévoreur','Nécromancie','Sensibilités','holy','Arcanes','Ferromancie','Le Lien de Fer','Thaumaturgie','Mutation Krak','Creuset Krak','Enchantements spéciaux','Mémoire','Rune instable'],'en':['Monster','Mist ghoul','Bite','Composure','Devourer','Necromancy','Sensitivities','holy','Arcana','Ferromancy','The Iron Bond','Thaumaturgie','Mutation Krak','Creuset Krak','Special enchantments','Memory','Rune instable'],'nl':['Monster','Mistghoul','Beet','Koelbloedigheid','Verslinder','Necromantie','Gevoeligheden','holy','Arcanen','Ferromantie','De IJzeren Band','Thaumaturgie','Mutation Krak','Creuset Krak','Bijzondere betoveringen','Geheugen','Rune instable']}[lang]:
      assert word in page1, (lang, 'missing data on special sheet', word)
     assert 'Garde le pont.' in (printed.pages[1].extract_text() or ''), (lang, 'missing scenario notes')
    if kind not in ('blank','orga'):
     assert 'Test PDF '+lang in (printed.pages[0].extract_text() or ''), (lang,kind,'missing character/faction data')
    print(lang, kind, 'populated PDF and A4 print: PASS')
   await page.goto('http://localhost:8080',wait_until='networkidle')
  await browser.close()
asyncio.run(main())
