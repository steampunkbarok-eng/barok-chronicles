# Project conventions
- Use the shared sheet-preview confirmation dialog before creation emails and PDF downloads; cancellation must leave the form and stored data unchanged.
- Generate sheet PDFs in an isolated iframe, from explicit A4 page blocks; reuse the same HTML generator for download, printing and email attachments to prevent blank renders and language drift.

- Keep the creation guide on a public `/guide` page with a shared header link and trilingual content; players can consult it before signing in.
- Translate faction game labels through the same faction and game-data helpers in creation and management; stored names remain canonical French identifiers.- Only orga may change a sheet's email/faction or a faction's contact email (DB triggers enforce it); soft-deleting a sheet goes through the `mettre_fiche_corbeille` RPC because managers cannot see trashed rows. Why: keeps ownership stable and makes the bin work for managers.
- `/verification-droits` (orga only) calls the `verifier-permissions` function, which creates temporary accounts, tests each role for real, then deletes everything. Update its checks whenever access rules change.
- Sheet PDFs (html2canvas) avoid filled pills/inline-blocks behind text and use 'Times New Roman'/Arial stacks; character sheets print Orga contact via `src/utils/sheetContact.ts`. Why: html2canvas misplaces text vertically with fallback fonts.
- The Orga print edition of the blank sheet (`orgaBlankSheetHTML.ts`, button in /orga) reuses the standard blank sheet's style and page 3. Why: one source for the announcements page.
- Magic catalogue lives in `src/data/magieData.ts` (generated from the FR/EN/NL Magic book, line-aligned) and every access/cost rule in `src/lib/magie.ts`; the form, recap and sheet HTML only call those helpers. Why: one source for schools, spells and rituals across UI and PDF.
- Spell counts (`sorts.nivN`) are derived from `sortsChoisis` whenever the selection changes; older sheets keep their unnamed counts until edited. Why: cost, Life Stones and emails still read the counts.
- Rule tests run with Vitest 3 (`bunx vitest run`, Vite 5 compatible); `tests/pdf_regression.py` checks the trilingual PDFs including the magic selection.
- Existing sheets reach the magic selection through `/personnages/:id?magie=1` (scrolls to `#section-magie`); `magieAChoisir` in `src/lib/magie.ts` decides who still has to choose. Why: one rule for the list notice and the sheet notice.
- Spell schools (`ecolesMagie`) and ritual schools (`ecolesRituelsMagie`) are stored and chosen separately; sheets saved before the split derive ritual schools from their chosen rituals via `ecolesRituelsFiche`. Why: spells and rituals are distinct practices unlocked by different skills.
