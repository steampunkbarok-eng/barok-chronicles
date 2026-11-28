import { tri, type Lang } from "@/i18n/tri";

export const ORGA_EMAIL = "steampunk.barok@gmail.com";
export const ORGA_SITE = "barok-steampunk.be";

/** Organisation coordinates printed at the bottom of every character sheet. */
export const ORGA_CONTACT_LINE = (language: Lang) =>
  `<strong>${tri(language, "Organisation Barok GN", "Barok Larp organisation", "Organisatie Barok Larp")} :</strong> ${ORGA_EMAIL} &nbsp;·&nbsp; ${ORGA_SITE}`;
