// Compétences inaccessibles à la création (Livret résumé PNJ / Orga / Arbitre, FR/EN/NL).
// Généré depuis les trois livrets ; `traductionProposee` = compétence absente des livrets EN/NL, traduction à valider.
// `doublonCreation` = porte le même nom qu'une compétence de création : le simulateur garde celle de création.
import type { Tri } from "./magieData";
export interface CompetenceOrga { id: string; cat: string; prerequis: number; nom: Tri; mention: Tri; effet: Tri; traductionProposee?: boolean; doublonCreation?: boolean }

export const CATEGORIES_ORGA: Record<string, Tri> = {
 "soc": {
  "fr": "Sociales & économiques",
  "en": "Social & economic",
  "nl": "Sociaal & economisch"
 },
 "phy": {
  "fr": "Physiques",
  "en": "Physical",
  "nl": "Lichamelijk"
 },
 "lou": {
  "fr": "Louches",
  "en": "Shady",
  "nl": "Dubieus"
 },
 "eso": {
  "fr": "Ésotériques",
  "en": "Esoteric",
  "nl": "Esoterisch"
 },
 "mag": {
  "fr": "Magiques",
  "en": "Magical",
  "nl": "Magisch"
 },
 "med": {
  "fr": "Médicales",
  "en": "Medical",
  "nl": "Medisch"
 },
 "pro": {
  "fr": "Professionnelles",
  "en": "Professional",
  "nl": "Beroeps"
 },
 "obs": {
  "fr": "Obscurantisme",
  "en": "Obscurantism",
  "nl": "Obscurantisme"
 },
 "per": {
  "fr": "Perfectionnement",
  "en": "Perfection",
  "nl": "Vervolmaking"
 },
 "spi": {
  "fr": "Spirituelles",
  "en": "Spiritual",
  "nl": "Geestelijk"
 },
 "man": {
  "fr": "Manœuvre",
  "en": "Manoeuvre",
  "nl": "Manoeuvre"
 },
 "art": {
  "fr": "Artificielles & mécaniques",
  "en": "Artificial & mechanical",
  "nl": "Kunstmatig & mechanisch"
 }
};

export const COMPETENCES_ORGA: CompetenceOrga[] = [
 {
  "id": "apaisement",
  "cat": "soc",
  "prerequis": 0,
  "nom": {
   "fr": "Apaisement",
   "en": "Soothing",
   "nl": "Kalmering"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Dialogue <1 min → annonce \"sleep\". Cible dort 3 min (réveil par secousse possible). Cible doit être seule (<3m d'autrui). 1×/personne/jour.",
   "en": "Conversation of under 1 min → call \"sleep\". The target sleeps for 3 min (a shake can wake them). The target must be alone (more than 3 m from anyone else). 1x per person per day.",
   "nl": "Gesprek van minder dan 1 min → aankondiging \"sleep\". Het doelwit slaapt 3 min (wakker schudden kan). Het doelwit moet alleen zijn (op meer dan 3 m van anderen). 1x per persoon per dag."
  }
 },
 {
  "id": "barman-assistant",
  "cat": "soc",
  "prerequis": 0,
  "nom": {
   "fr": "Barman – assistant",
   "en": "Barman - assistant",
   "nl": "Barman - assistent"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Tu peux donner 1 fois par jour par personne des cartes bitures à tirer pour des effets des boissons que tu partages et 1 fois par jour envoyé un message prioritaire au pigeonnier. Tu peux aider le barman – chef-fe à servir à l’aide des cartes boissons. (Enseignable au PJ)",
   "en": "Once a day per person you may hand out bender cards to be drawn for the effects of the drinks you share, and once a day you may send a priority message through the dovecote. You may help the head barman serve, using the drink cards. (Can be taught to a PC)",
   "nl": "Je mag 1 keer per dag per persoon zatkaarten laten trekken voor de effecten van de dranken die je uitdeelt, en 1 keer per dag een voorrangsbericht naar de duiventil sturen. Je mag de barman-chef helpen bedienen met behulp van de drankkaarten. (Aan een PJ te onderwijzen)"
  }
 },
 {
  "id": "barman-chef-fe",
  "cat": "soc",
  "prerequis": 1,
  "nom": {
   "fr": "Barman – chef-fe",
   "en": "Barman - head",
   "nl": "Barman - chef"
  },
  "mention": {
   "fr": "Barman – assistant",
   "en": "Barman - assistant",
   "nl": "Barman - assistent"
  },
  "effet": {
   "fr": "Tu peux gérer le Bar et son organisation, les messages du pigeonnier, le paiement des cartes boissons et l’intendance. Tu es le seul habiliter à recevoir pour l’Organisation de l’argent. Tu as accès à la Mafia locale et des informations de premier ordre ainsi que des rumeurs loufoques. (Non- enseignable au PJ).",
   "en": "You run the Bar and its workings, the dovecote messages, payment for the drink cards and the housekeeping. You are the only one authorised to receive money on behalf of the Organisation. You have access to the local Mafia and to first-rate information, as well as to outlandish rumours. (Cannot be taught to a PC).",
   "nl": "Je beheert de Bar en de werking ervan, de berichten van de duiventil, de betaling van de drankkaarten en de intendance. Jij bent de enige die gemachtigd is om voor de Organisatie geld te ontvangen. Je hebt toegang tot de plaatselijke Mafia en tot informatie van de eerste orde, en tot dwaze geruchten. (Niet aan een PJ te onderwijzen)."
  }
 },
 {
  "id": "domptable",
  "cat": "soc",
  "prerequis": 1,
  "nom": {
   "fr": "Domptable",
   "en": "Tameable",
   "nl": "Tembaar"
  },
  "mention": {
   "fr": "Créatures spéciales/monstres",
   "en": "Special creatures and monsters",
   "nl": "Bijzondere wezens en monsters"
  },
  "effet": {
   "fr": "Réceptif aux Dompteurs de bêtes. Dresseur : main à plat près du sol → créature fait révérence + obéit (\"nom + ordre\"). Conduite à enclos obligatoire. Nécessite nourrissage/dressage sinon révolte. 2 créatures/enclos = combat mortel. Non enseignable.",
   "en": "Responsive to Beast Tamers. The tamer: flat hand near the ground → the creature bows and obeys (\"name + order\"). Leading it to the pen is compulsory. It must be fed and trained, or it will revolt. 2 creatures in 1 pen = a fight to the death. Cannot be taught.",
   "nl": "Ontvankelijk voor de Dierentemmers. De temmer: vlakke hand dicht bij de grond → het wezen maakt een buiging en gehoorzaamt (\"naam + bevel\"). Het naar het perk brengen is verplicht. Voeren en africhten zijn nodig, anders volgt opstand. 2 wezens in 1 perk = een gevecht op leven en dood. Niet te onderwijzen."
  }
 },
 {
  "id": "morsure",
  "cat": "soc",
  "prerequis": 1,
  "nom": {
   "fr": "Morsure",
   "en": "Bite",
   "nl": "Beet"
  },
  "mention": {
   "fr": "Créatures spéciales/monstres",
   "en": "Special creatures and monsters",
   "nl": "Bijzondere wezens en monsters"
  },
  "effet": {
   "fr": "Ponction 1 PV/localisation mordue. Cible consentante (\"vampyr kiss\"). Mime obligatoire. Non enseignable. La morsure ne permet pas de créer des vampiréens à la première morsure. Seulement 1 fois par jour par personne mordue près une première morsure, vous pouvez créer un vampiréen.",
   "en": "Draws 1 HP from the location bitten. The target consents (\"vampyr kiss\"). Miming compulsory. Cannot be taught. The bite does not create a Vampyrien on the first bite. Only after a first bite may you create a Vampyrien, once a day per person bitten.",
   "nl": "Onttrekt 1 HP op de gebeten lokalisatie. Het doelwit stemt in (\"vampyr kiss\"). Naspelen verplicht. Niet te onderwijzen. Met de beet maak je bij de eerste beet nog geen Vampyrien. Pas na een eerste beet mag je, 1 keer per dag en per gebeten persoon, een Vampyrien maken."
  }
 },
 {
  "id": "sang-froid",
  "cat": "soc",
  "prerequis": 0,
  "nom": {
   "fr": "Sang-froid",
   "en": "Composure",
   "nl": "Koelbloedigheid"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Résiste 3× \"Fear\"/\"Mass Fear\" et 1x à 1 question lors d’une torture/jour. Annonce \"resist\".",
   "en": "Resists \"Fear\" or \"Mass Fear\" 3x, and 1 question during a torture once a day. Call \"resist\".",
   "nl": "Weerstaat 3x \"Fear\" of \"Mass Fear\" en 1x aan 1 vraag tijdens een foltering, per dag. Aankondiging \"resist\"."
  }
 },
 {
  "id": "recycleur",
  "cat": "soc",
  "prerequis": 0,
  "nom": {
   "fr": "Recycleur",
   "en": "Recycler",
   "nl": "Recycleerder"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Échange 2 ressources quelconques → 1 ressource choisie (chez Notaire ou accès à la réserve Orga, selon stocks).",
   "en": "Exchanges any 2 resources → 1 resource of your choice (at the Notary, or with access to the Orga reserve, stocks permitting).",
   "nl": "Ruilt 2 willekeurige grondstoffen → 1 gekozen grondstof (bij de Notaris of via toegang tot de Orga- voorraad, naargelang de stock)."
  }
 },
 {
  "id": "interdiction-de-combat",
  "cat": "phy",
  "prerequis": 0,
  "nom": {
   "fr": "Interdiction de combat",
   "en": "Ban on fighting",
   "nl": "Gevechtsverbod"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "N’hésites pas à rappeler que tu portes un brassard jaune ou que tu ne peux pas combattre, si ça devient trop dangereux : tu désignes ton brassard et crie à haute voix “Leaving without a fight”.",
   "en": "Do not hesitate to remind people that you are wearing a yellow armband or that you cannot fight. If it becomes too dangerous, point at your armband and shout out loud \"Leaving without a fight”.",
   "nl": "Herinner de anderen er gerust aan dat je een gele armband draagt of dat je niet mag vechten. Wordt het te gevaarlijk, wijs dan naar je armband en roep luid \"Leaving without a fight”."
  }
 },
 {
  "id": "rage",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Rage",
   "en": "Rage",
   "nl": "Razernij"
  },
  "mention": {
   "fr": "Assommement",
   "en": "Knockout",
   "nl": "Bewusteloos slaan"
  },
  "effet": {
   "fr": "État de fureur : immunité assommement durant un affrontement. Si \"sleep\" lancé → coma 5 min (soins requis sinon mort).",
   "en": "A state of fury: immunity to knockout during a confrontation. If \"sleep\" is cast → coma for 5 min (care required, otherwise death).",
   "nl": "Toestand van razernij: immuun voor bewusteloos slaan tijdens een confrontatie. Wordt \"sleep\" geworpen → coma van 5 min (verzorging vereist, anders de dood)."
  }
 },
 {
  "id": "robustesse",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Robustesse",
   "en": "Toughness",
   "nl": "Robuustheid"
  },
  "mention": {
   "fr": "Endurance supérieure",
   "en": "Superior endurance",
   "nl": "Hoger uithoudingsvermogen"
  },
  "effet": {
   "fr": "Résiste aux 2 premiers coups/annonces spéciales : \"paf\", \"blind\", \"silver\", \"enchanted\", \"toxic\", \"strike down\", \"crush\", \"through\", \"sleep\", \"bonfire\", \"step back\". Désactivé après usage, la régénération n’est possible qu’au prochain événement.",
   "en": "Resists the first 2 blows or special calls: \"paf\", \"blind\", \"silver\", \"enchanted\", \"toxic\", \"strike down\", \"crush\", \"through\", \"sleep\", \"bonfire\", \"step back\". Switched off once used; regeneration is only possible at the next event.",
   "nl": "Weerstaat de 2 eerste slagen of bijzondere aankondigingen: \"paf\", \"blind\", \"silver\", \"enchanted\", \"toxic\", \"strike down\", \"crush\", \"through\", \"sleep\", \"bonfire\", \"step back\". Uitgeschakeld na gebruik; de regeneratie is pas op het volgende evenement mogelijk."
  }
 },
 {
  "id": "coups-silver-enchanted-toxic-autre",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Coups silver/enchanted/toxic/autre",
   "en": "Silver/enchanted/toxic/other blows",
   "nl": "Slagen silver/enchanted/toxic/andere"
  },
  "mention": {
   "fr": "Don divin ou contrat entité",
   "en": "Divine gift or contract with an entity",
   "nl": "Goddelijke gave of contract met een entiteit"
  },
  "effet": {
   "fr": "Annonce correspondante à chaque frappe de mêlée. Permanent (don divin) ou temporaire (rituel/alchimie alambiqueur).",
   "en": "The matching call at every melee blow. Permanent (a divine gift) or temporary (ritual or still-master alchemy).",
   "nl": "De bijbehorende aankondiging bij elke slag in het handgemeen. Blijvend (goddelijke gave) of tijdelijk (ritueel of alchemie van de alambiekmeester)."
  }
 },
 {
  "id": "desarmement",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Désarmement",
   "en": "Disarming",
   "nl": "Ontwapening"
  },
  "mention": {
   "fr": "Coupe-jarret",
   "en": "Hamstring cut",
   "nl": "Hamstringsnede"
  },
  "effet": {
   "fr": "\"Disarm, weapons fall !\" → arme au sol. 1×/combat. Pas sur bâtons de mage.",
   "en": "\"Disarm, weapons fall!\" → the weapon falls to the ground. 1x per fight. Not on mages' staves.",
   "nl": "\"Disarm, weapons fall!\" → het wapen valt op de grond. 1x per gevecht. Niet op magiërsstaven."
  }
 },
 {
  "id": "endurance-superieure",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Endurance supérieure",
   "en": "Superior endurance",
   "nl": "Hoger uithoudingsvermogen"
  },
  "mention": {
   "fr": "Endurance accrue",
   "en": "Increased endurance",
   "nl": "Verhoogd uithoudingsvermogen"
  },
  "effet": {
   "fr": "+1 PV/localisation (max 3 PV/loc). Influence Bagarre.",
   "en": "+1 HP per location (3 HP per loc. max). Affects Brawling.",
   "nl": "+1 HP per lokalisatie (max. 3 HP per lok.). Beïnvloedt de Vechtpartij."
  }
 },
 {
  "id": "endurance-renforcee",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Endurance renforcée",
   "en": "Reinforced endurance",
   "nl": "Versterkt uithoudingsvermogen"
  },
  "mention": {
   "fr": "Endurance supérieure ; Créatures/monstres",
   "en": "Superior endurance ; Creatures and monsters",
   "nl": "Hoger uithoudingsvermogen ; Wezens en monsters"
  },
  "effet": {
   "fr": "+1 à +3 PV/localisation. Dépasse max normaux. Influence Bagarre. Non enseignable.",
   "en": "+1 to +3 HP per location. Goes beyond the normal maximum. Affects Brawling. Cannot be taught.",
   "nl": "+1 tot +3 HP per lokalisatie. Gaat het gewone maximum te boven. Beïnvloedt de Vechtpartij. Niet te onderwijzen."
  }
 },
 {
  "id": "endurance-legendaire",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Endurance légendaire",
   "en": "Legendary endurance",
   "nl": "Legendarisch uithoudingsvermogen"
  },
  "mention": {
   "fr": "Endurance renforcée ; Avatars/Entités",
   "en": "Reinforced endurance ; Avatars and Entities",
   "nl": "Versterkt uithoudingsvermogen ; Avatars en Entiteiten"
  },
  "effet": {
   "fr": "+1 à +4 PV/localisation (max absolu 10 PV/loc). Influence Bagarre. Non enseignable.",
   "en": "+1 to +4 HP per location (absolute maximum 10 HP per loc.). Affects Brawling. Cannot be taught.",
   "nl": "+1 tot +4 HP per lokalisatie (absoluut maximum 10 HP per lok.). Beïnvloedt de Vechtpartij. Niet te onderwijzen."
  }
 },
 {
  "id": "execution",
  "cat": "phy",
  "prerequis": 0,
  "nom": {
   "fr": "Exécution",
   "en": "Execution",
   "nl": "Executie"
  },
  "mention": {
   "fr": "rare",
   "en": "rare",
   "nl": "zeldzaam"
  },
  "effet": {
   "fr": "3 min RP → annonce \"dead\". Victime éradiquée (nouveau perso ou PNJ). Lieux d'exécution spéciaux existent. Condamnations judiciaires = exécution auto.",
   "en": "3 min of RP → call \"dead\". The victim is eradicated (a new character or an NPC). Special places of execution exist. A judicial sentence = automatic execution.",
   "nl": "3 min RP → aankondiging \"dead\". Het slachtoffer wordt uitgewist (nieuw personage of NPC). Er bestaan bijzondere executieplaatsen. Een gerechtelijke veroordeling = automatische executie."
  }
 },
 {
  "id": "galvanisation",
  "cat": "phy",
  "prerequis": 2,
  "nom": {
   "fr": "Galvanisation",
   "en": "Galvanisation",
   "nl": "Galvanisatie"
  },
  "mention": {
   "fr": "Coupe-jarret + Brise-crâne",
   "en": "Hamstring cut + Skull-breaker",
   "nl": "Hamstringsnede + Schedelbreker"
  },
  "effet": {
   "fr": "Annonce \"Two\" : +1 dégât à la touche normale. 2 touches/événement. Repos 15 min après combat spécial.",
   "en": "Call \"Two\": +1 damage on a normal hit. 2 hits per event. 15 min of rest after a special fight.",
   "nl": "Aankondiging \"Two\": +1 schade bij de gewone treffer. 2 treffers per evenement. 15 min rust na een bijzonder gevecht."
  }
 },
 {
  "id": "manipulation-experte-du-bouclier",
  "cat": "phy",
  "prerequis": 1,
  "nom": {
   "fr": "Manipulation experte du bouclier",
   "en": "Expert shield handling",
   "nl": "Deskundige schildhantering"
  },
  "mention": {
   "fr": "Bouclier",
   "en": "Shield",
   "nl": "Schild"
  },
  "effet": {
   "fr": "Résiste 3 attaques \"crush\" OU 2 \"destroy\"/\"rust\" sur bouclier. Régénération après combat sauf destruction réelle alors il faut une réparation chez l’armurier.",
   "en": "Resists 3 \"crush\" attacks OR 2 \"destroy\" or \"rust\" attacks on the shield. Regeneration after the fight, unless the shield is truly destroyed, in which case it must be repaired by the armourer.",
   "nl": "Weerstaat 3 aanvallen \"crush\" OF 2 aanvallen \"destroy\" of \"rust\" op het schild. Regeneratie na het gevecht, tenzij het schild echt vernield is; dan is een herstelling bij de wapenmaker nodig."
  }
 },
 {
  "id": "camouflage",
  "cat": "lou",
  "prerequis": 0,
  "nom": {
   "fr": "Camouflage",
   "en": "Camouflage",
   "nl": "Camouflage"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Lieu dissimulé + bras croisés (mains épaules) = invisible si immobile/silencieux. 2×/jour.",
   "en": "A hidden spot + crossed arms (hands on the shoulders) = invisible while you stay still and silent. 2x per day.",
   "nl": "Verborgen plaats + gekruiste armen (handen op de schouders) = onzichtbaar, zolang je stil en onbeweeglijk blijft. 2x per dag."
  }
 },
 {
  "id": "embuscade",
  "cat": "lou",
  "prerequis": 1,
  "nom": {
   "fr": "Embuscade",
   "en": "Ambush",
   "nl": "Hinderlaag"
  },
  "mention": {
   "fr": "Infiltration",
   "en": "Infiltration",
   "nl": "Infiltratie"
  },
  "effet": {
   "fr": "Genou à terre et arme en main + immobile= dissimulation pour écoute/embuscade. Détecte aussi les camouflés. 2×/jour.",
   "en": "Knee on the ground, weapon in hand and motionless = concealed, so as to listen in or lay an ambush. It also detects those in camouflage. 2x per day.",
   "nl": "Knie op de grond, wapen in de hand en onbeweeglijk = verborgen, om af te luisteren of een hinderlaag te leggen. Spoort ook de gecamoufleerden op. 2x per dag."
  }
 },
 {
  "id": "faussaire",
  "cat": "lou",
  "prerequis": 1,
  "nom": {
   "fr": "Faussaire",
   "en": "Forger",
   "nl": "Vervalser"
  },
  "mention": {
   "fr": "Artisan",
   "en": "Craftsman",
   "nl": "Ambachtsman"
  },
  "effet": {
   "fr": "Reproduction documents (lettres change, titres). Apprentissage chez Courtier de l'Ombre. Niv 1/2/3 = 1/2/3 faux. Détectable (manque cachet notaire).",
   "en": "Reproduction of documents (bills of exchange, title deeds). Learned from the Broker of Shadows. Level 1, 2 or 3 = 1, 2 or 3 forgeries. Detectable (the notary's seal is missing).",
   "nl": "Namaak van documenten (wisselbrieven, eigendomstitels). Leren bij de Makelaar van de Schaduwen. Niveau 1, 2 of 3 = 1, 2 of 3 vervalsingen. Op te sporen (het zegel van de notaris ontbreekt)."
  }
 },
 {
  "id": "immunite-assommement",
  "cat": "lou",
  "prerequis": 0,
  "nom": {
   "fr": "Immunité assommement",
   "en": "Immunity to knockout",
   "nl": "Immuniteit voor bewusteloos slaan"
  },
  "mention": {
   "fr": "Espèces spéciales",
   "en": "Special species",
   "nl": "Bijzondere soorten"
  },
  "effet": {
   "fr": "Résiste toutes tentatives assommement. Non enseignable.",
   "en": "Resists every attempt at knockout. Cannot be taught.",
   "nl": "Weerstaat elke poging tot bewusteloos slaan. Niet te onderwijzen."
  }
 },
 {
  "id": "immunite-entrave-tourment",
  "cat": "lou",
  "prerequis": 0,
  "nom": {
   "fr": "Immunité entrave/tourment",
   "en": "Immunity to binding and torment",
   "nl": "Immuniteit voor vastbinden en foltering"
  },
  "mention": {
   "fr": "Avatars/Entités",
   "en": "Avatars and Entities",
   "nl": "Avatars en Entiteiten"
  },
  "effet": {
   "fr": "Résiste entrave et tourment. Non enseignable.",
   "en": "Resists binding and torment. Cannot be taught.",
   "nl": "Weerstaat vastbinden en foltering. Niet te onderwijzen."
  }
 },
 {
  "id": "tourmenteur",
  "cat": "lou",
  "prerequis": 1,
  "nom": {
   "fr": "Tourmenteur",
   "en": "Tormentor",
   "nl": "Folteraar"
  },
  "mention": {
   "fr": "Entrave",
   "en": "Bind",
   "nl": "Vastbinden"
  },
  "effet": {
   "fr": "15 min torture → victime répond vérité à 3 questions OU acquiert séquelle permanente (cicatrices, rhumatismes, haine, phobie, autre). Max 3 séquelles/séance. Inscription fiche perso (mafieux/miliciens).",
   "en": "15 min of torture → the victim answers 3 questions truthfully OR acquires a permanent after-effect (scars, rheumatism, hatred, a phobia, or something else). 3 after-effects per session at most. To be written on the character sheet (mobsters and militiamen).",
   "nl": "15 min foltering → het slachtoffer antwoordt naar waarheid op 3 vragen OF krijgt een blijvende nawerking (littekens, reuma, haat, fobie of iets anders). Hoogstens 3 nawerkingen per sessie. Op het karakterblad te noteren (maffiosi en militieleden)."
  }
 },
 {
  "id": "usurpation-d-identite",
  "cat": "lou",
  "prerequis": 1,
  "nom": {
   "fr": "Usurpation d'identité",
   "en": "Identity theft",
   "nl": "Identiteitsroof"
  },
  "mention": {
   "fr": "Créatures/Avatars/Entités",
   "en": "Creatures, Avatars and Entities",
   "nl": "Wezens, Avatars en Entiteiten"
  },
  "effet": {
   "fr": "Prend identité complète (souvenirs/émotions). Max 2h. Révélé si questions précises ou vulnérable Tourmenteur. Non enseignable.",
   "en": "Takes on the complete identity (memories and emotions). 2 hours at most. Revealed by precise questions, or vulnerable to the Tormentor. Cannot be taught.",
   "nl": "Neemt de volledige identiteit over (herinneringen en gevoelens). Hoogstens 2 uur. Onthuld bij precieze vragen of kwetsbaar voor de Folteraar. Niet te onderwijzen."
  }
 },
 {
  "id": "desincarnation-accrue",
  "cat": "eso",
  "prerequis": 1,
  "nom": {
   "fr": "Désincarnation accrue",
   "en": "Increased disembodiment",
   "nl": "Verhoogde ontlichaming"
  },
  "mention": {
   "fr": "Illuminé",
   "en": "Enlightened",
   "nl": "Verlichte"
  },
  "effet": {
   "fr": "+15 min désincarné. Interaction créatures inframonde (esprits/fées/tulles). Infos monnayables avec Argousin.e. Risque esprit enragé si >30 min (tulle noir, hanté lieu, attaque PJ, calmable).",
   "en": "+15 min disembodied. Interaction with the creatures of the Netherworld (spirits, fae, tulles). The information can be traded with an Argousine. Risk of an enraged spirit beyond 30 min (black tulle, haunts the place, attacks PCs, can be calmed).",
   "nl": "+15 min ontlichaamd. Omgang met de wezens van de Sprookjeswereld (geesten, feeën, tules). De informatie is te gelde te maken bij een Argousine. Risico op een razende geest boven 30 min (zwarte tule, spookt op de plaats rond, valt PJ aan, te kalmeren)."
  }
 },
 {
  "id": "lien-mortel-reciproque",
  "cat": "eso",
  "prerequis": 0,
  "nom": {
   "fr": "Lien mortel réciproque",
   "en": "Reciprocal mortal bond",
   "nl": "Wederzijdse doodsband"
  },
  "mention": {
   "fr": "BG – Non enseignable aux PJ",
   "en": "BG - cannot be taught to PCs",
   "nl": "BG - niet aan PJ te onderwijzen"
  },
  "effet": {
   "fr": "Votre personne est lié à une autre personne ou une peluche, ce qui lui arrive vous affecte également de manière équivalente. Jouer le jeu. A déterminer et écrire avec l’Orga.",
   "en": "Your character is bound to another person or to a soft toy: whatever happens to them affects you in equal measure. Play it out. To be settled and written down with the Orga.",
   "nl": "Je personage is aan een andere persoon of aan een knuffel gebonden: wat die overkomt, treft jou in dezelfde mate. Speel het spel. Samen met de Orga te bepalen en te noteren."
  }
 },
 {
  "id": "medium-necromantique",
  "cat": "eso",
  "prerequis": 1,
  "nom": {
   "fr": "Médium Nécromantique",
   "en": "Necromantic medium",
   "nl": "Necromantisch medium"
  },
  "mention": {
   "fr": "Mystique",
   "en": "Mystic",
   "nl": "Mysticus"
  },
  "effet": {
   "fr": "Encens + touche \"cadavre frais\" → 3 questions oui/non. Silence si ignorance. 1×/cadavre. Cadavre PNJ/Orga disparaît après.",
   "en": "Incense + touching a \"fresh corpse\" → 3 yes or no questions. Silence if the corpse does not know. 1x per corpse. An NPC or Orga corpse disappears afterwards.",
   "nl": "Wierook + aanraking van een \"vers lijk\" → 3 vragen met ja of neen. Stilte als het lijk het niet weet. 1x per lijk. Een lijk van een NPC of Orga verdwijnt daarna."
  }
 },
 {
  "id": "symbolisme-cosmique",
  "cat": "eso",
  "prerequis": 2,
  "nom": {
   "fr": "Symbolisme cosmique",
   "en": "Cosmic symbolism",
   "nl": "Kosmische symboliek"
  },
  "mention": {
   "fr": "Mystique + Divination",
   "en": "Mystic + Divination",
   "nl": "Mysticus + Waarzeggerij"
  },
  "effet": {
   "fr": "Interprète signes cosmiques (notes/cartes étoiles) : révèle qui tire les ficelles ou le destin d’une personne avec un tarot ou des visions. Signes reçus au check-in.",
   "en": "Reads the cosmic signs (notes and star charts): reveals who is pulling the strings, or a person's fate, through a tarot or through visions. The signs are received at check-in.",
   "nl": "Leest de kosmische tekens (nota's en sterrenkaarten): onthult wie aan de touwtjes trekt, of het lot van iemand, met een tarot of met visioenen. De tekens ontvang je bij de check-in."
  }
 },
 {
  "id": "bouclier-magique",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Bouclier magique",
   "en": "Magic shield",
   "nl": "Magisch schild"
  },
  "mention": {
   "fr": "Tisseur",
   "en": "Weaver",
   "nl": "Wever"
  },
  "effet": {
   "fr": "Dessin airs → résiste 3 attaques OU 3 sorts. Peut attaquer entre temps. 1×/combat.",
   "en": "A drawing in the air → resists 3 attacks OR 3 spells. You may attack in the meantime. 1x per fight.",
   "nl": "Tekening in de lucht → weerstaat 3 aanvallen OF 3 spreuken. Je mag ondertussen aanvallen. 1x per gevecht."
  }
 },
 {
  "id": "savoirs-interdits",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Savoirs interdits",
   "en": "Forbidden knowledge",
   "nl": "Verboden kennis"
  },
  "mention": {
   "fr": "Métamagie",
   "en": "Metamagic",
   "nl": "Metamagie"
  },
  "effet": {
   "fr": "Grâce à cette compétence, les 2 ans d'apprentissage ou d’enseignement se transforment en 1 pour 2 écoles magies interdites/oubliées/inconnues (Exemples : Aquamancie, Magie chaotique, Magie du Sang, Ancienne nécromancie, Contre-Magie, Dieux oubliés, etc.). Prérequis : ces écoles interdites/oubliées/inconnues doivent être découverte en jeu ou enseigner par quelqu’un qui possède ces magies. Effets en anglais expliqués aux cibles. 1×/perso.",
   "en": "Thanks to this skill the 2 years of learning or teaching become 1 for 2 forbidden, forgotten or unknown schools of magic (for example: Aquamancy, Chaos magic, Blood magic, Ancient necromancy, Counter-magic, Forgotten Gods and so on). Prerequisite: these forbidden, forgotten or unknown schools must be discovered in play or taught by someone who holds that magic. The effects are explained to the targets in English. 1x per character.",
   "nl": "Dankzij deze vaardigheid worden de 2 jaar leren of onderricht er 1 voor 2 verboden, vergeten of onbekende magiescholen (bijvoorbeeld: Aquamantie, Chaotische magie, Bloedmagie, Oude necromantie, Tegenmagie, Vergeten Goden, enzovoort). Vereiste: deze verboden, vergeten of onbekende scholen moeten in het spel ontdekt worden of onderwezen worden door iemand die deze magie bezit. De effecten worden in het Engels aan de doelwitten uitgelegd. 1x per personage."
  }
 },
 {
  "id": "detection-de-l-invisibilite",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Détection de l'invisibilité",
   "en": "Detection of invisibility",
   "nl": "Detectie van de onzichtbaarheid"
  },
  "mention": {
   "fr": "Détection naturelle magie",
   "en": "Natural magic detection",
   "nl": "Natuurlijke magiedetectie"
  },
  "effet": {
   "fr": "Détecte camouflés (bras croisés) automatiquement. Permanent/instantané. Vous pouvez feindre l'ignorance.",
   "en": "Detects those in camouflage (crossed arms) automatically. Permanent and immediate. You may feign ignorance.",
   "nl": "Spoort de gecamoufleerden (gekruiste armen) automatisch op. Blijvend en onmiddellijk. Je mag onwetendheid veinzen."
  }
 },
 {
  "id": "guerisseur-des-morts-vivants",
  "cat": "mag",
  "prerequis": 0,
  "nom": {
   "fr": "Guérisseur des morts vivants",
   "en": "Healer of the undead",
   "nl": "Genezer van de ondoden"
  },
  "mention": {
   "fr": "non-accessible aux PJ",
   "en": "not available to PCs",
   "nl": "niet toegankelijk voor PJ"
  },
  "effet": {
   "fr": "En touchant un mort vivant, tu peux lui redonner un point par zone et annuler l’effet qui la détruit. L’annonce est : « Wound ». Cette annonce enlève un point de vie aux non-morts vivants sensibles aux dégâts normaux. Il se peut que vous devrez l’expliquer en jeu.",
   "en": "By touching an undead you give it back one point per area and cancel the effect that destroys that area. The call is: \" Wound ». That call takes a health point from non-undead who are susceptible to normal damage. You may have to explain it in play.",
   "nl": "Door een ondode aan te raken geef je hem 1 punt per zone terug en hef je het effect op dat die zone vernietigt. De aankondiging luidt: “Wound”. Die aankondiging neemt een levenspunt weg bij niet- ondoden die gevoelig zijn voor gewone schade. Het kan zijn dat je dat in het spel moet uitleggen."
  }
 },
 {
  "id": "immunite-au-sort-drain-de-vie",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Immunité au sort « Drain de vie »",
   "en": "Immunity to the spell \"Life Drain\"",
   "nl": "Immuniteit voor de spreuk \"Levensonttrekking\""
  },
  "mention": {
   "fr": "Créatures spéciales/monstres",
   "en": "Special creatures and monsters",
   "nl": "Bijzondere wezens en monsters"
  },
  "effet": {
   "fr": "Résiste à Drain de vie (Nécromancie). Annonce : \"Resist\". Non enseignable.",
   "en": "Resists Life Drain (Necromancy). Call: \"Resist\". Cannot be taught.",
   "nl": "Weerstaat aan Levensonttrekking (Necromantie). Aankondiging: \"Resist\". Niet te onderwijzen."
  }
 },
 {
  "id": "immunite-peur-frayeur",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Immunité \"peur\"/\"frayeur\"",
   "en": "Immunity to \"peur\" and \"frayeur\"",
   "nl": "Immuniteit voor \"peur\" en \"frayeur\""
  },
  "mention": {
   "fr": "Créatures spéciales/monstres",
   "en": "Special creatures and monsters",
   "nl": "Bijzondere wezens en monsters"
  },
  "effet": {
   "fr": "Résiste \"Fear\"/\"Mass Fear\". Non enseignable.",
   "en": "Resists \"Fear\" and \"Mass Fear\". Cannot be taught.",
   "nl": "Weerstaat \"Fear\" en \"Mass Fear\". Niet te onderwijzen."
  }
 },
 {
  "id": "concentration",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Concentration",
   "en": "Concentration",
   "nl": "Concentratie"
  },
  "mention": {
   "fr": "Tisseur",
   "en": "Weaver",
   "nl": "Wever"
  },
  "effet": {
   "fr": "Coup/annonce reçu n'interrompt pas sort. Effet subi ou blessure après la fin du lancement du sort.",
   "en": "A blow or call received does not interrupt the spell. The effect or the wound is suffered once the casting is over.",
   "nl": "Een ontvangen slag of aankondiging onderbreekt de spreuk niet. Het effect of de verwonding ondergaat je na afloop van het werpen."
  }
 },
 {
  "id": "meditation-energetique",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Méditation énergétique",
   "en": "Energetic meditation",
   "nl": "Energetische meditatie"
  },
  "mention": {
   "fr": "Transcendance",
   "en": "Transcendence",
   "nl": "Transcendentie"
  },
  "effet": {
   "fr": "30 min méditation <10m Pilier vie → reconstitue pierres vie épuisées. 1×/événement.",
   "en": "30 min of meditation within 10 m of a Life Pillar → restores spent life stones. 1x per event.",
   "nl": "30 min meditatie op minder dan 10 m van een Levenspilaar → vult de opgebruikte levensstenen weer aan. 1x per evenement."
  }
 },
 {
  "id": "metamagie",
  "cat": "mag",
  "prerequis": 1,
  "nom": {
   "fr": "Métamagie",
   "en": "Metamagic",
   "nl": "Metamagie"
  },
  "mention": {
   "fr": "Tisseur",
   "en": "Weaver",
   "nl": "Wever"
  },
  "effet": {
   "fr": "+2 nouvelles écoles magie connues ou interdites + 20 pierres vie au total. Progression doublée : vous pouvez apprendre en tout et par événement : 4 sorts dans différentes écoles et il est possible d’apprendre un sort d’un seul niveau supérieur. Cela doit toujours être d’une niveau inférieur vers le prochain en cas de nouvel apprentissage d’un sort sur un niveau supérieur de magie.",
   "en": "+2 new known or forbidden schools of magic + 20 life stones in total. Progress doubled: in all, and per event, you may learn 4 spells across different schools, and you may learn a spell one level higher. When learning a spell at a higher level of magic you must always move from the level below to the next one.",
   "nl": "+2 nieuwe gekende of verboden magiescholen + 20 levensstenen in totaal. Verdubbelde vordering: je mag in totaal en per evenement 4 spreuken in verschillende scholen leren, en je mag een spreuk van één niveau hoger leren. Bij het aanleren van een spreuk van een hoger magieniveau ga je altijd van het lagere niveau naar het volgende."
  }
 },
 {
  "id": "resistance-magie-interdite",
  "cat": "mag",
  "prerequis": 2,
  "nom": {
   "fr": "Résistance magie interdite",
   "en": "Resistance to forbidden magic",
   "nl": "Weerstand tegen verboden magie"
  },
  "mention": {
   "fr": "Tisseur ; Créatures/Avatars/Entités",
   "en": "Weaver ; Creatures, Avatars and Entities",
   "nl": "Wever ; Wezens, Avatars en Entiteiten"
  },
  "effet": {
   "fr": "Résiste 1 école magies interdites/oubliée choisie. Ne peut pas fonctionner contre la magie Cosmik ou inconnue. Non enseignable.",
   "en": "Resists 1 chosen school of forbidden or forgotten magic. It cannot work against Cosmik or unknown magic. Cannot be taught.",
   "nl": "Weerstaat 1 gekozen school van verboden of vergeten magie. Werkt niet tegen de Cosmik-magie of tegen onbekende magie. Niet te onderwijzen."
  }
 },
 {
  "id": "teleportation",
  "cat": "mag",
  "prerequis": 0,
  "nom": {
   "fr": "Téléportation",
   "en": "Teleportation",
   "nl": "Teleportatie"
  },
  "mention": {
   "fr": "Avatars/Entités/artéfacts",
   "en": "Avatars, Entities and artefacts",
   "nl": "Avatars, Entiteiten en artefacten"
  },
  "effet": {
   "fr": "\"Time freeze\" → déplace max 5 pers zone GN. 1×/événement. Abus = 2 séquelles immédiates par l’Orga ou Argousin-es. Non enseignable.",
   "en": "\"Time freeze\" → moves up to 5 people within the LARP area. 1x per event. Abuse = 2 immediate after-effects, imposed by the Orga or the Argousines. Cannot be taught.",
   "nl": "\"Time freeze\" → verplaatst hoogstens 5 personen binnen de LARP-zone. 1x per evenement. Misbruik = 2 onmiddellijke nawerkingen, opgelegd door de Orga of de Argousines. Niet te onderwijzen."
  }
 },
 {
  "id": "alieniste",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Aliéniste",
   "en": "Alienist",
   "nl": "Alienist"
  },
  "mention": {
   "fr": "Chirurgien",
   "en": "Surgeon",
   "nl": "Chirurg"
  },
  "effet": {
   "fr": "Électrochoc/lobotomie (3 min/opération) → 2 points d’abîme récupérés si l’opération est un succès. 2 tentatives maximum par jour et par patient = 1 séquelle temporaire de 30 min. Guérison séquelles se fait via sort \"régénération\".",
   "en": "Electroshock or lobotomy (3 min per operation) → 2 abyss points recovered if the operation succeeds. 2 attempts a day per patient at most = 1 temporary after-effect lasting 30 min. After- effects are healed with the spell \"regeneration\".",
   "nl": "Elektroshock of lobotomie (3 min per ingreep) → 2 krankzinnigheidspunten terug als de ingreep slaagt. Hoogstens 2 pogingen per dag en per patiënt = 1 tijdelijke nawerking van 30 min. Nawerkingen genees je met de spreuk \"regeneratie\"."
  }
 },
 {
  "id": "epidemiologiste",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Épidémiologiste",
   "en": "Epidemiologist",
   "nl": "Epidemioloog"
  },
  "mention": {
   "fr": "Médecin",
   "en": "Physician",
   "nl": "Arts"
  },
  "effet": {
   "fr": "Quarantaine + examen (RP) → 1D6 (rétablissement/convalescence/mort). 3 patients même maladie étudiés → conception remède. Test remède : pile/face ×3 (pile=soigné, face=mort). Remède validé = soins efficaces définitifs.",
   "en": "Quarantine + examination (RP) → 1D6 (recovery, convalescence or death). 3 patients with the same disease studied → a cure can be designed. Testing the cure: heads or tails, 3x (heads = cured, tails = dead). A validated cure = effective and permanent treatment.",
   "nl": "Quarantaine + onderzoek (RP) → 1D6 (herstel, herstellende of dood). 3 patiënten met dezelfde ziekte onderzocht → een remedie ontwerpen. Test van de remedie: kop of munt, 3x (kop = genezen, munt = dood). Een gevalideerde remedie = doeltreffende en definitieve verzorging."
  }
 },
 {
  "id": "thanatotherapeute",
  "cat": "med",
  "prerequis": 2,
  "nom": {
   "fr": "Thanatothérapeute",
   "en": "Thanatotherapist",
   "nl": "Thanatotherapeut"
  },
  "mention": {
   "fr": "Médecin et Tisseur",
   "en": "Physician and Weaver",
   "nl": "Arts en Wever"
  },
  "effet": {
   "fr": "En touchant un mort vivant, mimer de le recoudre, tu peux lui redonner 1 PV à chaque localisation après un sablier (3 minutes) et annuler l’effet ou l’annonce, qui a détruit les zones différentes que le torse ou la tête. Si tu fais cette guérison sur un vivant ou une vivante sensible à des dégâts normaux, il ou elle perd 1 PV au torse et le Thanatothérapeute récupère à la mort des patients vivants des cadavres frais (1 par victime de ses expériences). Il doit se rendre à la boutique Orga.",
   "en": "By touching an undead and miming the stitching, you give it back 1 HP on every location after one hourglass (3 minutes) and cancel the effect or call that destroyed areas other than the torso or the head. Perform this healing on a living person susceptible to normal damage and they lose 1 HP on the torso, and the Thanatotherapist collects fresh corpses on the death of living patients (1 per victim of their experiments). They must go to the Orga Shop for that.",
   "nl": "Door een ondode aan te raken en te doen alsof je hem dichtnaait, geef je hem na een zandloper (3 minuten) 1 HP terug op elke lokalisatie en hef je het effect of de aankondiging op die andere zones dan de romp of het hoofd vernield heeft. Doe je deze genezing bij een levende die gevoelig is voor gewone schade, dan verliest die 1 HP aan de romp, en de Thanatotherapeut haalt bij de dood van levende patiënten verse lijken op (1 per slachtoffer van zijn proeven). Daarvoor moet hij naar de Orga-winkel."
  }
 },
 {
  "id": "immunite-poisons-toxines",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Immunité poisons/toxines",
   "en": "Immunity to poisons and toxins",
   "nl": "Immuniteit voor vergiften en toxines"
  },
  "mention": {
   "fr": "Espèces spéciales",
   "en": "Special species",
   "nl": "Bijzondere soorten"
  },
  "effet": {
   "fr": "Résiste empoisonnements/cartes \"toxic\"/annonces \"toxic\". Non enseignable.",
   "en": "Resists poisonings, \"toxic\" cards and \"toxic\" calls. Cannot be taught.",
   "nl": "Weerstaat vergiftigingen, kaarten \"toxic\" en aankondigingen \"toxic\". Niet te onderwijzen."
  }
 },
 {
  "id": "immunite-maladies",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Immunité maladies",
   "en": "Immunity to diseases",
   "nl": "Immuniteit voor ziekten"
  },
  "mention": {
   "fr": "Espèces spéciales",
   "en": "Special species",
   "nl": "Bijzondere soorten"
  },
  "effet": {
   "fr": "Résiste maladies/contaminations. Non enseignable.",
   "en": "Resists diseases and contamination. Cannot be taught.",
   "nl": "Weerstaat ziekten en besmettingen. Niet te onderwijzen."
  }
 },
 {
  "id": "psychiatre",
  "cat": "med",
  "prerequis": 2,
  "nom": {
   "fr": "Psychiatre",
   "en": "Psychiatrist",
   "nl": "Psychiater"
  },
  "mention": {
   "fr": "Médecin et Entrave",
   "en": "Physician and Bind",
   "nl": "Arts en Vastbinden"
  },
  "effet": {
   "fr": "Troubles mentaux à partir de 1/4 et 0/4 = détérioration totale. Le psychiatre peut pratiquer des contentions avec Entrave + l’utilisation de substances chimiques expérimentales → récupération de tous les points abîme (1h). Séquelles possibles lorsque le patient se débat, réagit mal ou entre dans des crises destructives (jet 1D6 : 1-2 : échec – recommencer / 3-4 crise – réussite et séquelle / 5-6 : réussite). La guérison des séquelles se fait via sort \"régénération\".",
   "en": "Mental disorders from 1 out of 4, and 0 out of 4 = complete deterioration. The psychiatrist may restrain people with Bind and use experimental chemical substances → recovery of all abyss points (1 hour). After-effects are possible when the patient struggles, reacts badly or falls into destructive fits (roll 1D6: 1-2: failure, start again / 3-4: a fit, success with an after-effect / 5-6: success). After- effects are healed with the spell \"regeneration\".",
   "nl": "Geestelijke stoornissen vanaf 1 op 4, en 0 op 4 = volledige aftakeling. De psychiater mag mensen in bedwang houden met Vastbinden en experimentele chemische stoffen gebruiken → herstel van alle krankzinnigheidspunten (1 uur). Nawerkingen zijn mogelijk wanneer de patiënt zich verzet, slecht reageert of in vernielzuchtige crisissen vervalt (worp 1D6: 1-2: mislukking, opnieuw beginnen / 3-4: crisis, geslaagd met een nawerking / 5-6: geslaagd). Nawerkingen genees je met de spreuk \"regeneratie\"."
  }
 },
 {
  "id": "resilience-psychique",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Résilience psychique",
   "en": "Psychic resilience",
   "nl": "Psychische veerkracht"
  },
  "mention": {
   "fr": "Endurance accrue",
   "en": "Increased endurance",
   "nl": "Verhoogd uithoudingsvermogen"
  },
  "effet": {
   "fr": "Résiste 3× \"Abyss\"/\"Blind\"/Fear. Ignore 1 séquelle/jour.",
   "en": "Resists \"Abyss\", \"Blind\" or Fear 3x. Ignores 1 after-effect a day.",
   "nl": "Weerstaat 3x \"Abyss\", \"Blind\" of Fear. Negeert 1 nawerking per dag."
  }
 },
 {
  "id": "toxicologue",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Toxicologue",
   "en": "Toxicologist",
   "nl": "Toxicoloog"
  },
  "mention": {
   "fr": "Barbier",
   "en": "Barber",
   "nl": "Barbier"
  },
  "effet": {
   "fr": "Saignées et compresses TO → neutralise immédiatement 1 empoisonnement \"toxic\". Il peut aider au sevrage drogues/addictions (injections de liquides spéciaux + discussion 30 minutes RP). Cela annule les effets et dépendances à la drogue. Commun tavernes/lieux amusement.",
   "en": "Bloodletting and compresses TO → neutralises 1 \"toxic\" poisoning at once. They can help with withdrawal from drugs and addictions (injections of special fluids + 30 minutes of conversation in RP). This cancels the effects of and the dependence on the drug. Common in taverns and places of amusement.",
   "nl": "Aderlatingen en kompressen TO → neutraliseert onmiddellijk 1 vergiftiging \"toxic\". Hij kan helpen bij het afkicken van drugs en verslavingen (inspuitingen met bijzondere vloeistoffen + 30 minuten gesprek in RP). Dat heft de effecten en de afhankelijkheid van de drug op. Gebruikelijk in tavernen en vermaakplaatsen."
  }
 },
 {
  "id": "broderie-existentielle",
  "cat": "med",
  "prerequis": 1,
  "nom": {
   "fr": "Broderie existentielle",
   "en": "Existential embroidery",
   "nl": "Existentieel borduurwerk"
  },
  "mention": {
   "fr": "Rebouteux ; cette compétence coûte 3 PX aux PJ",
   "en": "Bonesetter; this skill costs PCs 3 XP",
   "nl": "Kraker; deze vaardigheid kost PJ's 3 XP"
  },
  "effet": {
   "fr": "Soigne la psyché des Marionnettes : +2 AFF tous les quarts d’heure, en buvant du thé, en jouant à la dinette, en chantant une berceuse et en flattant l’ego de la Marionnette affectée. Une fois par jour et par Marionnette, la séance peut s’achever par un rembourrage : +1 PV temporaire sur une localisation au choix, jusqu’à la fin de la journée. Ce PV ne se répare pas : une fois perdu, il est perdu. La Broderie ne rend aucun PV normal : la réparation reste l’affaire des artisan-es de la matière et de l’Armurier-ère.",
   "en": "Heals the psyche of Puppets: +2 AFF every quarter of an hour, by drinking tea, playing tea party, singing a lullaby and flattering the ego of the affected Puppet. Once per day and per Puppet, the session may end with a re-stuffing: +1 temporary HP on a location of your choice, until the end of the day. This HP cannot be repaired: once lost, it is lost. Embroidery restores no normal HP: repair remains the business of the craftspeople of the material and of the Armourer.",
   "nl": "Geneest de psyche van Marionetten: +2 AFF per kwartier, door thee te drinken, theekransje te spelen, een wiegenlied te zingen en het ego van de getroffen Marionet te strelen. Eén keer per dag en per Marionet mag de sessie eindigen met een opvulling: +1 tijdelijk HP op een lokalisatie naar keuze, tot het einde van de dag. Dat HP wordt niet hersteld: eenmaal verloren is het verloren. Het Borduurwerk geeft geen gewone HP terug: herstel blijft de zaak van de ambachtslieden van het materiaal en van de Wapensmid."
  },
  "traductionProposee": true
 },
 {
  "id": "archeologue-cosmique",
  "cat": "pro",
  "prerequis": 0,
  "nom": {
   "fr": "Archéologue cosmique",
   "en": "Cosmic archaeologist",
   "nl": "Kosmisch archeoloog"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Manipule objets interdits/anciens (livres/fresques/artéfacts) sans perte abîme. Pause 15 min nécessaire toutes 30 min lecture dangereuse. Collègues sans compétence = vulnérables.",
   "en": "Handles forbidden or ancient objects (books, frescoes, artefacts) without losing abyss points. A 15 min break is needed after every 30 min of dangerous reading. Colleagues without the skill remain vulnerable.",
   "nl": "Hanteert verboden of oude voorwerpen (boeken, fresco's, artefacten) zonder krankzinnigheidsverlies. Een pauze van 15 min is nodig na elke 30 min gevaarlijk lezen. Collega's zonder de vaardigheid zijn wel kwetsbaar."
  }
 },
 {
  "id": "archiviste-de-la-guilde-des-secrets-hermetiques",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Archiviste de la Guilde des Secrets Hermétiques",
   "en": "Archivist of the Guild of Hermetic Secrets",
   "nl": "Archiefbeheerder van het Gilde van de Hermetische Geheimen"
  },
  "mention": {
   "fr": "Bibliothécaire",
   "en": "Librarian",
   "nl": "Bibliothecaris"
  },
  "effet": {
   "fr": "Gère bibliothèque des secrets et mystères pour cette guilde, apporte parchemins/infos lisibles/copiables. Peux faire entrer dans son ordre d’autres et leur faire découvrir des secrets hermétiques, des documents secrets récoltés et des textes apocryphes. Option : il peut mettre des cachettes secrètes en place nécessitant des résolutions d’énigme ou un niveau 4 en crochetage de serrure (textes cryptiques/cryptex). Chaque Archiviste de la Guilde des Secrets Hermétiques gère son antenne, ses ouailles, son fonctionnement et désigne un héritier.",
   "en": "Runs the library of secrets and mysteries for that guild and brings in scrolls and readable or copiable information. You may bring others into your order and let them discover hermetic secrets, secret documents gathered over time and apocryphal texts. Option: they may set up secret hiding places calling for a riddle to be solved or for level 4 in lockpicking (cryptic texts or cryptex). Every Archivist of the Guild of Hermetic Secrets runs their own branch, their flock and its workings, and names an heir.",
   "nl": "Beheert de bibliotheek van de geheimen en de mysteries voor dat gilde en brengt perkamenten en leesbare of kopieerbare informatie aan. Je mag anderen in je orde opnemen en hun hermetische geheimen, verzamelde geheime documenten en apocriefe teksten laten ontdekken. Optie: hij mag geheime bergplaatsen inrichten die een raadsel of niveau 4 in slotkraken vergen (cryptische teksten of cryptex). Elke Archivaris van het Gilde van de Hermetische Geheimen beheert zijn eigen afdeling, zijn kudde en zijn werking, en duidt een erfgenaam aan."
  }
 },
 {
  "id": "bibliothecaire",
  "cat": "pro",
  "prerequis": 0,
  "nom": {
   "fr": "Bibliothécaire",
   "en": "Librarian",
   "nl": "Bibliothecaris"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Gère bibliothèque, apporte parchemins/infos lisibles/copiables et fait les cartes de lecteur-rices. Tous ses documents sont officiels. Il peut de lui-même avec les membres de sa confrérie contrôler et lire les documents des Notaires et Succursales et, en cas de doute sur le travail ou de faux découvert, il prévient les autorités de Parlos. Il donne des cartes spéciales et de lecteur-rices (voir Livre des Greffes) et recrute ses assistants en leur enseignant sa compétence. Il donne des avantages dont le fait d’enseigner 1 fois de plus à un autre PJ.",
   "en": "Runs the library, brings in scrolls and readable or copiable information, and makes the reader cards. All their documents are official. Together with the members of their brotherhood, they may on their own initiative inspect and read the documents of the Notaries and Branches; should they doubt the work or find a forgery, they inform the authorities of Parlos. They give out special cards and reader cards (see the Book of Registries) and recruit their assistants by teaching them their skill. They grant advantages, among them the right to teach one further time to another PC.",
   "nl": "Beheert de bibliotheek, brengt perkamenten en leesbare of kopieerbare informatie aan en maakt de lezerskaarten. Al zijn documenten zijn officieel. Samen met de leden van zijn broederschap mag hij op eigen initiatief de documenten van de Notarissen en de Bijkantoren nagaan en lezen; twijfelt hij aan het werk of ontdekt hij een vervalsing, dan verwittigt hij de overheid van Parlos. Hij geeft bijzondere kaarten en lezerskaarten (zie het Boek van de Griffies) en werft zijn helpers aan door hun zijn vaardigheid te onderwijzen. Hij verleent voordelen, waaronder het recht om 1 keer meer aan een andere PJ te onderwijzen."
  }
 },
 {
  "id": "constructeur-de-portails",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Constructeur de portails",
   "en": "Portal builder",
   "nl": "Portaalbouwer"
  },
  "mention": {
   "fr": "Espèces spéciales dont les Nain-es",
   "en": "Special species, the Dwarves among them",
   "nl": "Bijzondere soorten, waaronder de Dwergen"
  },
  "effet": {
   "fr": "Construit portails TO + appareil contrôle. Nécessite lieu installation + cristal destination.",
   "en": "Builds portals TO + a control device. Requires a place to set it up + a destination crystal.",
   "nl": "Bouwt portalen TO + een besturingstoestel. Vergt een plaats van opstelling + een bestemmingskristal."
  }
 },
 {
  "id": "cryptozoologue",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Cryptozoologue",
   "en": "Cryptozoologist",
   "nl": "Cryptozooloog"
  },
  "mention": {
   "fr": "Chasseur",
   "en": "Hunter",
   "nl": "Jager"
  },
  "effet": {
   "fr": "Années recherche → il possède le vrai Bestiaire complet. Condition : toutes pages + observations créatures OU min 2 créatures/classement ethnologique (sauf élémentaires).",
   "en": "Years of research → they own the true and complete Bestiary. Condition: every page + observations of creatures OR at least 2 creatures per ethnological classification (elementals excepted).",
   "nl": "Jarenlang onderzoek → hij bezit het echte, volledige Bestiarium. Voorwaarde: alle bladzijden + waarnemingen van wezens OF minstens 2 wezens per etnologische indeling (elementalen uitgezonderd)."
  }
 },
 {
  "id": "forgeron-legendaire",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Forgeron légendaire",
   "en": "Legendary blacksmith",
   "nl": "Legendarische smid"
  },
  "mention": {
   "fr": "Forgeron",
   "en": "Blacksmith",
   "nl": "Smid"
  },
  "effet": {
   "fr": "Forge armes légendaires anti-Dieux/Entités cosmiques. Connaît annonce secrète crainte universelle. Amélioration armes existantes possible.",
   "en": "Forges legendary weapons against Gods and cosmic Entities. Knows the secret call that is universally feared. Existing weapons can be improved.",
   "nl": "Smeedt legendarische wapens tegen Goden en kosmische Entiteiten. Kent de geheime aankondiging die universeel gevreesd is. Bestaande wapens kan hij verbeteren."
  }
 },
 {
  "id": "gardien-des-archives-secretes",
  "cat": "pro",
  "prerequis": 0,
  "nom": {
   "fr": "Gardien des Archives secrètes",
   "en": "Keeper of the Secret Archives",
   "nl": "Bewaarder van de Geheime Archieven"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Tu as accès à des textes hérmétiques et apocryphes ainsi que des mystères dans les codes spéciaux de la bibliothèque. A toi en tant que Gardien de faire découvrir aux autres des mystères et des quêtes, ainsi que des énigmes et des recherches. Cette compétence doit être enseigné à peu d’élu- es car trop puissant.",
   "en": "You have access to hermetic and apocryphal texts and to mysteries held in the library's special codes. As Keeper it is for you to let others discover mysteries and quests, and riddles and research too. This skill must be taught to only a few chosen people, as it is too powerful.",
   "nl": "Je hebt toegang tot hermetische en apocriefe teksten en tot mysteries in de bijzondere codes van de bibliotheek. Als Bewaarder is het aan jou om anderen mysteries en zoektochten te laten ontdekken, en ook raadsels en opzoekingen. Deze vaardigheid mag maar aan enkele uitverkorenen onderwezen worden: ze is te machtig."
  }
 },
 {
  "id": "greffier",
  "cat": "pro",
  "prerequis": 0,
  "nom": {
   "fr": "Greffier",
   "en": "Registrar",
   "nl": "Griffier"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Premier pas dans l’organisation d’une carrière dans le Notariat auprès de la Grande Banco ou du Crédit Nain. Enseignable par le Notaire.",
   "en": "The first step in setting out on a career in the Notariat, with the Grande Banko or the Dwarven Credit. Taught by the Notary.",
   "nl": "De eerste stap in de organisatie van een loopbaan in het Notariaat, bij de Grande Banko of bij het Dwergenkrediet. Door de Notaris te onderwijzen."
  }
 },
 {
  "id": "marchand-d-esclaves",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Marchand d'esclaves",
   "en": "Slave trader",
   "nl": "Slavenhandelaar"
  },
  "mention": {
   "fr": "Trafiquant de cadavres",
   "en": "Corpse Trafficker",
   "nl": "Lijkenhandelaar"
  },
  "effet": {
   "fr": "Vend esclaves (bâtonnets mauves croisés). Illégal sauf Nations tolérantes, Franc-fiefs Îles éparses, comptoirs, repaires pirates. Risques : justice, Mercenaires Peaux Olives, Corsaires elfiques.",
   "en": "Sells slaves (crossed purple sticks). Illegal except in tolerant Nations, the Free Fiefs of the Scattered Isles, trading posts and pirate dens. Risks: justice, Olive Skin Mercenaries, Elven privateers.",
   "nl": "Verkoopt slaven (gekruiste paarse stokjes). Onwettig behalve in verdraagzame Naties, de Vrijleengebieden van de Verspreide Eilanden, de handelskantoren en de piratenholen. Risico's: het gerecht, de Huurlingen van de Olijfhuiden, de Elfse kapers."
  }
 },
 {
  "id": "notaire",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Notaire",
   "en": "Notary",
   "nl": "Notaris"
  },
  "mention": {
   "fr": "Greffier",
   "en": "Registrar",
   "nl": "Griffier"
  },
  "effet": {
   "fr": "Fonction publique spéciale et notariale. Le Notaire choisit et éduque ses greffiers et greffières à l’assister.",
   "en": "A special public and notarial office. The Notary chooses and trains their registrars to assist them.",
   "nl": "Een bijzonder openbaar en notarieel ambt. De Notaris kiest zijn griffiers en griffierinnen en leidt hen op om hem bij te staan."
  }
 },
 {
  "id": "saboteur",
  "cat": "pro",
  "prerequis": 1,
  "nom": {
   "fr": "Saboteur",
   "en": "Saboteur",
   "nl": "Saboteur"
  },
  "mention": {
   "fr": "Sapeur",
   "en": "Sapper",
   "nl": "Sappeur"
  },
  "effet": {
   "fr": "Bande adhésive noire sur fiche/machine (matériel personnel) → sabotage. Ingénieur répare (retire ruban). Interrompt machines vapeur ou sabote un mécanisme local avec l’accord des Orgas (permet alors la Magie). 1×/jour/machine.",
   "en": "Black adhesive tape on a sheet or a machine (personal equipment) → sabotage. An engineer repairs it (removing the tape). Halts steam engines or sabotages a local mechanism with the Orgas' agreement (which then makes Magic possible). 1x per day per machine.",
   "nl": "Zwarte plakband op een fiche of een machine (persoonlijk materiaal) → sabotage. Een ingenieur herstelt het (hij haalt het lint weg). Legt stoommachines stil of saboteert een plaatselijk mechaniek met het akkoord van de Orgas (waardoor Magie dan mogelijk wordt). 1x per dag per machine."
  }
 },
 {
  "id": "argousin-e-des-tenebres",
  "cat": "obs",
  "prerequis": 0,
  "nom": {
   "fr": "Argousin-e des Ténèbres",
   "en": "Argousine of Darkness",
   "nl": "Argousine van de Duisternis"
  },
  "mention": {
   "fr": "créature spéciale non enseignable au PJ",
   "en": "a special creature, cannot be taught to PCs",
   "nl": "bijzonder wezen, niet aan PJ te onderwijzen"
  },
  "effet": {
   "fr": "Tu sers les puissances obscures et incommensurables que nul ne peut défier, ton verbe est poison enrobé de miel. Vision tulles noirs/verts/rouges + infravision. Invulnérable aux attaques de corruption (“Abyss”).",
   "en": "You serve the dark and immeasurable powers that none may defy; your word is poison coated in honey. Sight of black, green and red tulle + infravision. Invulnerable to corruption attacks (\"Abyss\").",
   "nl": "Je dient de duistere en onmetelijke machten die niemand kan tarten; je woord is vergif overgoten met honing. Zicht op zwarte, groene en rode tule + infravisie. Onkwetsbaar voor corruptieaanvallen (\"Abyss\")."
  }
 },
 {
  "id": "corruption-legere",
  "cat": "obs",
  "prerequis": 1,
  "nom": {
   "fr": "Corruption légère",
   "en": "Light corruption",
   "nl": "Lichte corruptie"
  },
  "mention": {
   "fr": "Créatures spéciales/monstres",
   "en": "Special creatures and monsters",
   "nl": "Bijzondere wezens en monsters"
  },
  "effet": {
   "fr": "Crises : envies anthropophages, vocifère, menace. Aura mage = pue. Calmants herboriste/alchimie requis. Non enseignable.",
   "en": "Fits: cannibalistic urges, ranting, threats. A mage's aura = a stench. Calming draughts from the herbalist or from alchemy are required. Cannot be taught.",
   "nl": "Crisissen: kannibalistische lusten, tieren, dreigen. Aura van de magiër = stank. Kalmeermiddelen van de kruidenkundige of de alchemie zijn nodig. Niet te onderwijzen."
  }
 },
 {
  "id": "corruption-severe",
  "cat": "obs",
  "prerequis": 1,
  "nom": {
   "fr": "Corruption sévère",
   "en": "Severe corruption",
   "nl": "Zware corruptie"
  },
  "mention": {
   "fr": "Créatures spéciales/monstres",
   "en": "Special creatures and monsters",
   "nl": "Bijzondere wezens en monsters"
  },
  "effet": {
   "fr": "Démence : attaque \"abyss\" vivants, \"blind\" mages. Incontrôlable. Calme temporaire via coup \"grâce\" ou nouveau corps. Vénère des créatures antédiluviennes dans les Ténèbres. Non enseignable.",
   "en": "Madness: attacks the living at \"abyss\" and mages at \"blind\". Uncontrollable. Temporary calm through a \"grace\" blow or a new body. Venerates antediluvian creatures within the Darkness. Cannot be taught.",
   "nl": "Waanzin: valt de levenden aan met \"abyss\" en de magiërs met \"blind\". Onbeheersbaar. Tijdelijke rust via een slag \"grace\" of via een nieuw lichaam. Vereert antediluviaanse wezens in de Duisternis. Niet te onderwijzen."
  }
 },
 {
  "id": "lecture-langue-grands-anciens",
  "cat": "obs",
  "prerequis": 0,
  "nom": {
   "fr": "Lecture langue Grands Anciens",
   "en": "Reading the tongue of the Great Old Ones",
   "nl": "Lezen van de taal van de Grote Ouden"
  },
  "mention": {
   "fr": "Alphabétisation avancée",
   "en": "Advanced literacy",
   "nl": "Gevorderde geletterdheid"
  },
  "effet": {
   "fr": "Déchiffre Aklo (glyphes/symboles). Lexique au check-in. Lecture artéfacts/grimoires maudits/inscriptions. 1 pts abîme/chapitre si non précisé. Prudence la Folie n’est pas la réponse à tout mystère mais elle soulage.",
   "en": "Deciphers Aklo (glyphs and symbols). The lexicon is given at check-in. Reading artefacts, cursed grimoires and inscriptions. 1 abyss point per chapter unless stated otherwise. Take care: Madness is not the answer to every mystery, though it does bring relief.",
   "nl": "Ontcijfert het Aklo (glyfen en symbolen). Het lexicon krijg je bij de check-in. Het lezen van artefacten, vervloekte grimoires en inscripties. 1 krankzinnigheidspunt per hoofdstuk als er niets anders vermeld staat. Voorzichtig: de Waanzin is niet het antwoord op elk mysterie, maar ze verlicht wel."
  }
 },
 {
  "id": "pervertisseur-psychique",
  "cat": "obs",
  "prerequis": 1,
  "nom": {
   "fr": "Pervertisseur psychique",
   "en": "Psychic perverter",
   "nl": "Psychische verderver"
  },
  "mention": {
   "fr": "Créatures/Avatars/Entités",
   "en": "Creatures, Avatars and Entities",
   "nl": "Wezens, Avatars en Entiteiten"
  },
  "effet": {
   "fr": "Frappe toujours \"Abyss\" (folie/trauma/visions horribles). Soins : médecine spécialisée + repas/repos Auberge. Non enseignable.",
   "en": "Always strikes at \"Abyss\" (madness, trauma, horrific visions). Care: specialised medicine + a meal and rest at the Inn. Cannot be taught.",
   "nl": "Slaat altijd met \"Abyss\" (waanzin, trauma, afschuwelijke visioenen). Verzorging: gespecialiseerde geneeskunde + een maaltijd en rust in de Herberg. Niet te onderwijzen."
  }
 },
 {
  "id": "ponction-abime-en-vie",
  "cat": "obs",
  "prerequis": 1,
  "nom": {
   "fr": "Ponction abîme en vie",
   "en": "Draining abyss from the living",
   "nl": "Krankzinnigheid onttrekken bij leven"
  },
  "mention": {
   "fr": "Émissaire Ténèbres/Créatures/Avatars/Entités",
   "en": "Emissary of Darkness, Creatures, Avatars and Entities",
   "nl": "Afgezant van de Duisternis, Wezens, Avatars en Entiteiten"
  },
  "effet": {
   "fr": "Frappe \"abyss\" → regagne PV délocalisés. Rend fous adversaires. Non enseignable.",
   "en": "Strikes at \"abyss\" → wins back displaced HP. Drives opponents mad. Cannot be taught.",
   "nl": "Slaat met \"abyss\" → wint verplaatste HP terug. Maakt de tegenstanders gek. Niet te onderwijzen."
  }
 },
 {
  "id": "devoreur",
  "cat": "per",
  "prerequis": 1,
  "nom": {
   "fr": "Dévoreur",
   "en": "Devourer",
   "nl": "Verslinder"
  },
  "mention": {
   "fr": "Espèces/créatures/monstres",
   "en": "Species, creatures and monsters",
   "nl": "Soorten, wezens en monsters"
  },
  "effet": {
   "fr": "Dévore (mime) blessé/comateux → +3 PV/localisation. Non enseignable.",
   "en": "Devours (mimed) a wounded or comatose person → +3 HP per location. Cannot be taught.",
   "nl": "Verslindt (naspelen) een gewonde of iemand in coma → +3 HP per lokalisatie. Niet te onderwijzen."
  }
 },
 {
  "id": "doppelganger",
  "cat": "per",
  "prerequis": 1,
  "nom": {
   "fr": "Doppelganger",
   "en": "Doppelganger",
   "nl": "Doppelganger"
  },
  "mention": {
   "fr": "Créatures spéciales – Briefé",
   "en": "Special creatures - Briefed",
   "nl": "Bijzondere wezens - Gebriefd"
  },
  "effet": {
   "fr": "Prend apparence victime tuée étudiée. Copie voix/démarche/compétences/souvenirs. 1×/événement. Détecté par Métamorphes/Mystiques/Détection magie (annonce Détection naturelle de la Magie à l’oreille). Parfum fort (masque odeur cadavérique). Postiches TO requis. Non enseignable. Révéler : “Reveal yourself, Doppelganger”.",
   "en": "Takes on the appearance of a victim killed and studied. Copies voice, gait, skills and memories. 1x per event. Detected by Doppelgangers, Mystics and Magic detection (the Natural Magic Detection call whispered in the ear). Strong perfume (masks the smell of the corpse). Hairpieces TO required. Cannot be taught. To reveal: \"Reveal yourself, Doppelganger\".",
   "nl": "Neemt het uiterlijk aan van een gedood en bestudeerd slachtoffer. Kopieert stem, gang, vaardigheden en herinneringen. 1x per evenement. Op te sporen door Doppelgangeren, Mystici en Magiedetectie (de aankondiging Natuurlijke magiedetectie in het oor). Sterk parfum (maskeert de lijkengeur). Postiches TO vereist. Niet te onderwijzen. Onthullen: \"Reveal yourself, Doppelganger\"."
  }
 },
 {
  "id": "polymorphe",
  "cat": "per",
  "prerequis": 1,
  "nom": {
   "fr": "Polymorphe",
   "en": "Polymorph",
   "nl": "Polymorf"
  },
  "mention": {
   "fr": "créature spéciales – Briefé",
   "en": "special creatures - Briefed",
   "nl": "bijzondere wezens - Gebriefd"
  },
  "effet": {
   "fr": "Elles peuvent changer d'apparence, de genre et d’identité mais n’ont pas les connaissances d’une victime dont elles prendraient l’apparence (assez rare, d’habitude, elles créent une nouvelle personnalité de toute pièce), ni ne doivent les tuer. Attention, ce n’est pas un Doppelganger, ne pas confondre. C’est plus libres et plus diversifiés mais moins détectables car elles prennent pour longtemps l’apparence de quelqu’un et doivent avoir épuisé le personnage avant d’en changer. Seule une enquête et des éléments mettant la puce à l’oreille sur plusieurs événements pourront démasquer cette créature spéciale.",
   "en": "They can change their appearance, their gender and their identity, but they do not hold the knowledge of a victim whose appearance they might take (which is fairly rare: as a rule they invent a wholly new personality), nor do they need to kill anyone. Beware, this is not a Doppelganger; do not confuse the two. It is freer and more varied, but harder to detect, since they take on someone's appearance for a long time and must have exhausted that character before changing. Only an investigation and clues gathered across several events can unmask this special creature.",
   "nl": "Zij kunnen van uiterlijk, geslacht en identiteit veranderen, maar zij bezitten niet de kennis van een slachtoffer wiens uiterlijk zij zouden aannemen (dat is vrij zeldzaam: gewoonlijk verzinnen zij een volledig nieuwe persoonlijkheid), en zij hoeven niemand te doden. Opgelet, dit is geen Doppelganger; verwar de twee niet. Het is vrijer en gevarieerder, maar minder op te sporen, want zij nemen het uiterlijk van iemand voor lange tijd aan en moeten dat personage uitgeput hebben voordat zij van gedaante wisselen. Enkel een onderzoek en aanwijzingen die je over meerdere evenementen op het spoor brengen, kunnen dit bijzondere wezen ontmaskeren."
  }
 },
 {
  "id": "argousin-e",
  "cat": "spi",
  "prerequis": 2,
  "nom": {
   "fr": "Argousin.e",
   "en": "Argousine",
   "nl": "Argousine"
  },
  "mention": {
   "fr": "Illuminé + Clerc ; PJ→PNJ ou PNJ",
   "en": "Enlightened + Cleric ; PC→NPC or NPC",
   "nl": "Verlichte + Geestelijke ; PJ→NPC of NPC"
  },
  "effet": {
   "fr": "Faisceau divin au sein du Fanum de Cristal. Pactes désincarnés : 1/événement → résurrection + séquelle aléatoire. Échec service = 2e chance + 2e séquelle. Vision tulles noirs/verts/rouges + infravision. Vulnérable attaques/corruption.",
   "en": "A divine beam within Crystal's Fanum. Pacts with the disembodied: 1 per event → resurrection + a random after-effect. Service failed = a 2nd chance + a 2nd after-effect. Sight of black, green and red tulle + infravision. Vulnerable to attacks and corruption.",
   "nl": "Goddelijke straal binnen Cristal's Fanum. Pacten met ontlichaamden: 1 per evenement → verrijzenis + een willekeurige nawerking. Mislukte dienst = een 2de kans + een 2de nawerking. Zicht op zwarte, groene en rode tule + infravisie. Kwetsbaar voor aanvallen en corruptie."
  }
 },
 {
  "id": "coups-sacres",
  "cat": "spi",
  "prerequis": 1,
  "nom": {
   "fr": "Coups sacrés",
   "en": "Sacred blows",
   "nl": "Gewijde slagen"
  },
  "mention": {
   "fr": "Argousin ou prêtre",
   "en": "Argousine or priest",
   "nl": "Argousine of priester"
  },
  "effet": {
   "fr": "Armes enchantées/bénies → annonce \"holy\" chaque frappe. Affecte créatures Barok.",
   "en": "Enchanted or blessed weapons → call \"holy\" at every strike. Affects the creatures of Barok.",
   "nl": "Betoverde of gezegende wapens → aankondiging \"holy\" bij elke slag. Treft de wezens van Barok."
  }
 },
 {
  "id": "inquisiteur",
  "cat": "spi",
  "prerequis": 1,
  "nom": {
   "fr": "Inquisiteur",
   "en": "Inquisitor",
   "nl": "Inquisiteur"
  },
  "mention": {
   "fr": "Clerc + Tourmenteur",
   "en": "Cleric + Tormentor",
   "nl": "Geestelijke + Folteraar"
  },
  "effet": {
   "fr": "Enquêteur sacré Falène. Tourmenteur gratuit, détecte mensonges de la foi, il peut temporairement excommunier quelqu’un (culte Falène uniquement). Réquisition biens/infos croyants, procès religieux, levée milices. Archives secrètes, identifie objets maudits/bénis. Miracles (cartes foi) : soins légers (1), résistance sort (2), protection divine - ignore 3 touches/2 sorts + 3 \"holy\" (3). Soigne Corruptions par torture (pts abîme + séquelles RP + toc 30 min). Armure lourde interdite.",
   "en": "Sacred investigator of Falène. Tormentor free of charge, detects lies about the faith, and may excommunicate someone temporarily (the cult of Falène only). Requisitions the goods and information of believers, holds religious trials, raises militias. Secret archives, identifies cursed and blessed objects. Miracles (faith cards) : light healing (1), resistance to a spell (2), divine protection - ignores 3 hits or 2 spells + 3x \"holy\" (3). Heals Corruptions through torture (abyss points + after- effects in RP + compulsions for 30 min). Heavy armour forbidden.",
   "nl": "Gewijd onderzoeker van Falène. Folteraar gratis, spoort leugens over het geloof op, en mag iemand tijdelijk excommuniceren (enkel de cultus van Falène). Vordert goederen en informatie van gelovigen op, houdt godsdienstige processen en licht milities. Geheime archieven, herkent vervloekte en gezegende voorwerpen. Mirakels (kaarten geloof) : lichte verzorging (1), weerstand tegen een spreuk (2), goddelijke bescherming - negeert 3 treffers of 2 spreuken + 3x \"holy\" (3). Geneest Corrupties door foltering (krankzinnigheidspunten + nawerkingen in RP + dwanghandelingen gedurende 30 min). Zwaar pantser verboden."
  }
 },
 {
  "id": "templier",
  "cat": "spi",
  "prerequis": 1,
  "nom": {
   "fr": "Templier",
   "en": "Templar",
   "nl": "Tempelier"
  },
  "mention": {
   "fr": "Coups sacrés + Détection magie",
   "en": "Sacred blows + Magic detection",
   "nl": "Gewijde slagen + Magiedetectie"
  },
  "effet": {
   "fr": "Guerrier sacré. Résiste dégâts normaux/\"Toxic\"/\"burn\"/\"bonfire\" (\"Resist\"). Coups \"holy\" permanents. Résiste 2× \"blind\"/\"abyss\"/jour. Purification lieux corrompus (2 Templiers, 10 min méditation/psaumes, 20m rayon) - pas Piliers vie. Détecte créatures magiques maléfiques. Bénit armes alliés/combat (frappes \"holy\"). Étude 1 an. Inutile <10m machines vapeur/bâtiments.",
   "en": "A sacred warrior. Resists normal damage, \"Toxic\", \"burn\" and \"bonfire\" (\"Resist\"). Permanent \"holy\" blows. Resists \"blind\" or \"abyss\" 2x a day. Purification of corrupted places (2 Templars, 10 min of meditation and psalms, a 20 m radius), but not of Life Pillars. Detects malevolent magical creatures. Blesses allies' weapons and weapons in combat (\"holy\" strikes). 1 year of study. Useless within 10 m of steam engines or buildings.",
   "nl": "Gewijd krijger. Weerstaat gewone schade, \"Toxic\", \"burn\" en \"bonfire\" (\"Resist\"). Blijvende slagen \"holy\". Weerstaat 2x per dag aan \"blind\" of \"abyss\". Zuivering van gecorrumpeerde plaatsen (2 Tempeliers, 10 min meditatie en psalmen, straal van 20 m), maar niet van Levenspilaren. Spoort kwaadaardige magische wezens op. Zegent de wapens van bondgenoten en in het gevecht (slagen \"holy\"). 1 jaar studie. Nutteloos binnen 10 m van stoommachines of gebouwen."
  }
 },
 {
  "id": "purification-d-un-lieu-ou-d-un-objet-corrompu-par-la-magie-noire",
  "cat": "spi",
  "prerequis": 1,
  "nom": {
   "fr": "Purification d'un lieu ou d'un objet corrompu par la magie noire",
   "en": "Purifying a place or an object corrupted by black magic",
   "nl": "Zuivering van een plaats of een voorwerp dat door zwarte magie gecorrumpeerd is"
  },
  "mention": {
   "fr": "Templier, clercs de haut niveaux, Ritualiste ou praticiens anciens",
   "en": "Templar, high-level clerics, Ritualist or ancient practitioners",
   "nl": "Tempelier, geestelijken van hoog niveau, Ritualist of oude beoefenaars"
  },
  "effet": {
   "fr": "Ce rituel secret des Arcanes peut s’apprendre facilement et il demande 3 minutes de RP avec 2 feuille d'encens et 5 pierres de vie par niveau de corruption d’un pilier (3 maximum). Il doit être fait dans les 10 mètres du lieu corrompu ou de l’objet corrompu et le praticien doit être protégé par au moins 5 personnes autour de lui en pentacle pour éviter qu’on ne le touche et brise son sort.",
   "en": "This secret ritual of the Arcana is easy to learn and calls for 3 minutes of RP with 2 leaves of incense and 5 life stones per level of corruption of a pillar (3 at most). It must be done within 10 metres of the corrupted place or object, and the practitioner must be protected by at least 5 people standing around them in a pentacle, so that nobody touches them and breaks their spell.",
   "nl": "Dit geheime ritueel van de Arcanen leer je gemakkelijk en het vergt 3 minuten RP met 2 blaadjes wierook en 5 levensstenen per corruptiegraad van een pilaar (hoogstens 3). Het moet binnen 10 meter van de gecorrumpeerde plaats of het gecorrumpeerde voorwerp gebeuren, en de beoefenaar moet door minstens 5 personen in een pentakel rond hem beschermd worden, zodat niemand hem aanraakt en zijn spreuk breekt."
  }
 },
 {
  "id": "resurrection-des-morts",
  "cat": "spi",
  "prerequis": 1,
  "nom": {
   "fr": "Résurrection des morts",
   "en": "Resurrection of the dead",
   "nl": "Verrijzenis van de doden"
  },
  "mention": {
   "fr": "réservé aux prêtres ou clercs de haut-niveaux et praticiens spéciaux",
   "en": "reserved for high-level priests or clerics and special practitioners",
   "nl": "voorbehouden aan priesters of geestelijken van hoog niveau en aan bijzondere beoefenaars"
  },
  "effet": {
   "fr": "Ce rituel de magie arcanique court de 1 minute concerne les morts éradiquantes et doit être réaliser la demi-journée après la mort afin de ramener la personne. Il demande au praticien de réaliser prières et de consommer une pierre de vie dans sa main, elle devient poussière pour rendre la vie. La personne ressuscité revient en vie avec 2 points d’abîme. Elle récupèrera l’entièreté après 30 minutes de repos.",
   "en": "This short arcane magic ritual of 1 minute concerns eradicating deaths and must be carried out within half a day of the death in order to bring the person back. It requires the practitioner to say prayers and to consume a life stone in their hand: it turns to dust so as to give life back. The person resurrected comes back to life with 2 abyss points. They will recover them all after 30 minutes of rest.",
   "nl": "Dit korte arcanische magieritueel van 1 minuut betreft de uitwissende dood en moet binnen het halve etmaal na de dood uitgevoerd worden om de persoon terug te halen. Het vraagt van de beoefenaar dat hij gebeden uitspreekt en een levenssteen in zijn hand verbruikt: die wordt stof om het leven terug te geven. De verrezen persoon komt met 2 krankzinnigheidspunten weer tot leven. Na 30 minuten rust krijgt zij ze allemaal terug."
  }
 },
 {
  "id": "acrobatie",
  "cat": "man",
  "prerequis": 1,
  "nom": {
   "fr": "Acrobatie",
   "en": "Acrobatics",
   "nl": "Acrobatie"
  },
  "mention": {
   "fr": "Manipulation armes",
   "en": "Weapon handling",
   "nl": "Wapenhantering"
  },
  "effet": {
   "fr": "\"Resist\" + esquive physique (pas côté/roulade) → annule coup (sauf \"crush\"/\"through\"/sorts). 1×/combat. Régénération repos.",
   "en": "\"Resist\" + a physical dodge (a side step or a roll) → cancels the blow (except \"crush\", \"through\" and spells). 1x per fight. Regeneration on resting.",
   "nl": "\"Resist\" + een lichamelijke ontwijking (zijstap of rol) → annuleert de slag (behalve \"crush\", \"through\" en spreuken). 1x per gevecht. Regeneratie bij rust."
  }
 },
 {
  "id": "plongee-sous-marine",
  "cat": "man",
  "prerequis": 1,
  "nom": {
   "fr": "Plongée sous-marine",
   "en": "Underwater diving",
   "nl": "Duiken"
  },
  "mention": {
   "fr": "Natation",
   "en": "Swimming",
   "nl": "Zwemmen"
  },
  "effet": {
   "fr": "Rampe (plat ventre) → immunité armes mêlée/arc/tir. Vulnérable armes siège. Vous pouvez récupérer les coffres dans les profondeurs marines et visiter des cités englouties et voir les sirènes et tritons que le Dieu Foh’c a condamné et maudit sous cette forme.",
   "en": "Crawling (flat on your stomach) → immunity to melee weapons, bows and missile weapons. Vulnerable to siege weapons. You may recover chests from the depths of the sea and visit sunken cities, and see the mermaids and tritons that the God Foh'c condemned and cursed into that shape.",
   "nl": "Kruipen (plat op de buik) → immuun voor wapens voor het handgemeen, bogen en schietwapens. Kwetsbaar voor belegeringswapens. Je mag koffers uit de diepten van de zee halen, verzonken steden bezoeken en de sirenen en tritonen zien die de God Foh'c in deze gedaante veroordeeld en vervloekt heeft."
  }
 },
 {
  "id": "poser-desamorcer-pieges",
  "cat": "man",
  "prerequis": 0,
  "nom": {
   "fr": "Poser/désamorcer pièges",
   "en": "Setting and defusing traps",
   "nl": "Vallen plaatsen en onschadelijk maken"
  },
  "mention": {
   "fr": "",
   "en": "",
   "nl": ""
  },
  "effet": {
   "fr": "Ignore effet piège découvert/carte retournée. Peut rapporter/déplacer pièges à Orga (prévenir Argousin.e localisation).",
   "en": "Ignores the effect of a trap once found or of a card turned over. May bring traps back to the Orga or move them (tell the Argousine where they are).",
   "nl": "Negeert het effect van een ontdekte val of een omgedraaide kaart. Mag vallen naar de Orga brengen of verplaatsen (verwittig de Argousine over de plaats)."
  }
 },
 {
  "id": "corps-sans-chair",
  "cat": "art",
  "prerequis": 1,
  "nom": {
   "fr": "Corps sans chair",
   "en": "Fleshless body",
   "nl": "Lichaam zonder vlees"
  },
  "mention": {
   "fr": "nouvelle compétence réservée aux créatures artificielles et êtres mécaniques",
   "en": "new skill reserved for artificial creatures and mechanical beings",
   "nl": "nieuwe vaardigheid voorbehouden aan kunstmatige wezens en mechanische wezens"
  },
  "effet": {
   "fr": "Immunité poisons/toxines et Immunité maladies  ). L e s a n n o n c e s « toxic » e t « sickness », les poisons, les drogues, l’alcool et les maladies sont sans effet.",
   "en": "Immunity to poisons and toxins and Immunity to diseases. The calls \"toxic\" and \"sickness\", poisons, drugs, alcohol and diseases have no effect.",
   "nl": "Immuniteit voor vergiften en toxines en Immuniteit voor ziekten. De aankondigingen \"toxic\" en \"sickness\", vergiften, drugs, alcohol en ziekten hebben geen effect."
  },
  "traductionProposee": true
 },
 {
  "id": "rancune-envers-sa-propre-creation",
  "cat": "art",
  "prerequis": 1,
  "nom": {
   "fr": "Rancune envers sa propre création",
   "en": "Grudge against one's own creation",
   "nl": "Wrok tegen de eigen schepping"
  },
  "mention": {
   "fr": "nouvelle compétence réservée aux créatures artificielles",
   "en": "new skill reserved for artificial creatures",
   "nl": "nieuwe vaardigheid voorbehouden aan kunstmatige wezens"
  },
  "effet": {
   "fr": "Si une Koukla ou autre Poupée crée via un rituel païen dans une corps façonné une autre Koukla, elle la détestera sans cesse et sans remord car personne ne peut être meilleur qu’elle. Elle aura un mal fou à lui rendre son cœur et sa liberté.",
   "en": "If a Koukla or another Doll creates another Koukla in a fashioned body through a pagan ritual, she will hate it endlessly and without remorse, for nobody may be better than her. She will find it terribly hard to give it back its heart and its freedom.",
   "nl": "Als een Koukla of een andere Pop via een heidens ritueel in een gevormd lichaam een andere Koukla schept, zal ze die eindeloos en zonder wroeging haten, want niemand mag beter zijn dan zij. Ze zal het vreselijk moeilijk hebben om haar haar hart en haar vrijheid terug te geven."
  },
  "traductionProposee": true
 },
 {
  "id": "solidarite-des-lambeaux",
  "cat": "art",
  "prerequis": 1,
  "nom": {
   "fr": "Solidarité des lambeaux",
   "en": "Solidarity of the rags",
   "nl": "Solidariteit van de flarden"
  },
  "mention": {
   "fr": "nouvelle compétence réservée aux créatures artificielles",
   "en": "new skill reserved for artificial creatures",
   "nl": "nieuwe vaardigheid voorbehouden aan kunstmatige wezens"
  },
  "effet": {
   "fr": "Si une Koukla ou autre Poupée, même appréciée ou détestée est blessée, toute Koukla essayera, si elle a la compétence, de la soigner. Personne ne sait pourquoi mais elles le font machinalement.",
   "en": "If a Koukla or another Doll, whether liked or hated, is wounded, any Koukla will try to heal her if she has the skill. Nobody knows why, but they do it mechanically.",
   "nl": "Als een Koukla of een andere Pop, geliefd of gehaat, gewond is, zal elke Koukla proberen haar te genezen als ze de vaardigheid heeft. Niemand weet waarom, maar ze doen het werktuiglijk."
  },
  "traductionProposee": true
 },
 {
  "id": "insomnie-du-chiffon",
  "cat": "art",
  "prerequis": 1,
  "nom": {
   "fr": "Insomnie du chiffon",
   "en": "Rag insomnia",
   "nl": "Slapeloosheid van het vod"
  },
  "mention": {
   "fr": "nouvelle compétence réservée aux créatures artificielles",
   "en": "new skill reserved for artificial creatures",
   "nl": "nieuwe vaardigheid voorbehouden aan kunstmatige wezens"
  },
  "effet": {
   "fr": "Insomnie permanente (l’annonce « sleep » est sans effet) mais si on tente une attaque magique (annoncé par « incantare » ou « cosmik »), l’effet est ressenti comme une douleur au ventre, un élancement dans les jointures, à jouer 3 secondes en roleplay.",
   "en": "Permanent insomnia (the call \"sleep\" has no effect), but if a magical attack is attempted (called with \"incantare\" or \"cosmik\"), the effect is felt as a pain in the belly, a twinge in the joints, to be played for 3 seconds in roleplay.",
   "nl": "Blijvende slapeloosheid (de aankondiging \"sleep\" heeft geen effect), maar als een magische aanval wordt geprobeerd (aangekondigd met \"incantare\" of \"cosmik\"), wordt het effect gevoeld als buikpijn, een steek in de gewrichten, 3 seconden te spelen in roleplay."
  },
  "traductionProposee": true
 }
];
