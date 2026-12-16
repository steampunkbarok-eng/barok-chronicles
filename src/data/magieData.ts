// Écoles, sortilèges et rituels extraits du Livre de Magie, Rituels et Religion (FR/EN/NL).
// Les listes détaillées du grimoire font foi (et non le tableau récapitulatif du livre).
export type Tri = { fr: string; en: string; nl: string };
export interface SortMagie { id: string; niveau: number; nom: Tri; detail: Tri }
export interface RituelMagie { id: string; alerte: boolean; nom: Tri; detail: Tri }
export interface EcoleMagie { id: string; nom: Tri; titre: Tri; opposition: string[]; sorts: SortMagie[]; rituels: RituelMagie[] }

export const ECOLES_MAGIE: EcoleMagie[] = [
 {
  "id": "arcanes",
  "nom": {
   "fr": "Arcanes",
   "en": "Arcana",
   "nl": "Arcanen"
  },
  "titre": {
   "fr": "Arcanes",
   "en": "Arcana",
   "nl": "Arcanen"
  },
  "opposition": [
   "mecanarcanum",
   "necromancie",
   "pactes",
   "tenebres"
  ],
  "sorts": [
   {
    "id": "arcanes-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Immunité aux poisons",
     "en": "Immunity to poisons",
     "nl": "Immuniteit voor vergiften"
    },
    "detail": {
     "fr": "Cible touchée · \"resist\" · Durée : jusqu'au prochain repas/combat · Immunise contre tous les poisons",
     "en": "Target touched · \"resist\" · Duration: until the next meal or fight · Grants immunity to all poisons",
     "nl": "Aangeraakt doelwit · \"resist\" · Duur: tot de volgende maaltijd of het volgende gevecht · Maakt immuun voor alle vergiften"
    }
   },
   {
    "id": "arcanes-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Purification",
     "en": "Purification",
     "nl": "Zuivering"
    },
    "detail": {
     "fr": "Cible touchée · \"blessed\" · Instantané · Soigne malédiction, poison, corruption ou maladie. Crée de l'eau bénite qui donne \"holy\" aux armes (3 min)",
     "en": "Target touched · \"blessed\" · Immediate · Heals a curse, poison, corruption or disease. Creates holy water that gives weapons \"holy\" (3 min)",
     "nl": "Aangeraakt doelwit · \"blessed\" · Onmiddellijk · Geneest een vloek, vergif, corruptie of ziekte. Maakt wijwater dat wapens \"holy\" geeft (3 min)"
    }
   },
   {
    "id": "arcanes-1-3",
    "niveau": 1,
    "nom": {
     "fr": "Ralentissement",
     "en": "Slowing",
     "nl": "Vertraging"
    },
    "detail": {
     "fr": "10m visible · \"slow\" · 1 min · Cible ralentie de moitié et ne peut courir",
     "en": "10 m visible · \"slow\" · 1 min · The target moves at half speed and cannot run",
     "nl": "10 m zichtbaar · \"slow\" · 1 min · Het doelwit gaat half zo snel en kan niet lopen"
    }
   },
   {
    "id": "arcanes-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Bouclier magique",
     "en": "Magic shield",
     "nl": "Magisch schild"
    },
    "detail": {
     "fr": "Soi-même · \"shield\" · Jusqu'au 1er sort reçu (max 1h) · Immunise au premier sort ET projectile",
     "en": "Yourself · \"shield\" · Until the 1st spell received (1 hour max) · Grants immunity to the first spell AND the first projectile",
     "nl": "Jezelf · \"shield\" · Tot de 1ste spreuk die je opvangt (max. 1 uur) · Maakt immuun voor de eerste spreuk EN het eerste projectiel"
    }
   },
   {
    "id": "arcanes-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Coups sacrés",
     "en": "Sacred blows",
     "nl": "Gewijde slagen"
    },
    "detail": {
     "fr": "Arme touchée · \"holy\" à la frappe · 1h · Enchante l'arme à holy",
     "en": "Weapon touched · \"holy\" on striking · 1 hour · Enchants the weapon to holy",
     "nl": "Aangeraakt wapen · \"holy\" bij de slag · 1 uur · Betovert het wapen naar holy"
    }
   },
   {
    "id": "arcanes-2-3",
    "niveau": 2,
    "nom": {
     "fr": "Drain de souffle",
     "en": "Breath drain",
     "nl": "Ademonttrekking"
    },
    "detail": {
     "fr": "Source de vie touchée : pilier ou monolithe de vie · \"drain power\" · Tant qu'à moins de 2m et conscient · Recharge 1 pierre de vie/10 sec. Partage possible avec 2 autres tisseurs qui touche le lanceur de sort",
     "en": "Source of life touched: life pillar or life monolith · \"drain power\" · While within 2 m and conscious · Recharges 1 life stone per 10 sec. Can be shared with 2 other weavers touching the caster",
     "nl": "Aangeraakte levensbron: levenspilaar of levensmonoliet · \"drain power\" · Zolang je op minder dan 2 m staat en bij bewustzijn bent · Laadt 1 levenssteen per 10 sec op. Te delen met 2 andere wevers die de spreukwerper aanraken"
    }
   },
   {
    "id": "arcanes-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Aura de répulsion",
     "en": "Aura of repulsion",
     "nl": "Aura van afstoting"
    },
    "detail": {
     "fr": "Soi-même · \"resist\" aux projectiles · 2h · Immunise aux projectiles non-magiques",
     "en": "Yourself · \"resist\" against projectiles · 2 hours · Grants immunity to non-magical projectiles",
     "nl": "Jezelf · \"resist\" tegen projectielen · 2 uur · Maakt immuun voor niet-magische projectielen"
    }
   },
   {
    "id": "arcanes-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Fermeture magique",
     "en": "Magical lock",
     "nl": "Magische sluiting"
    },
    "detail": {
     "fr": "Serrure touchée · Instantané · Permanent · Seul le tisseur peut ouvrir. Max taille = boîte à chaussures",
     "en": "Lock touched · Immediate · Permanent · Only the weaver can open it. Maximum size = a shoebox",
     "nl": "Aangeraakt slot · Onmiddellijk · Blijvend · Enkel de wever kan openen. Maximale grootte = een schoenendoos"
    }
   },
   {
    "id": "arcanes-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Arme enchantée",
     "en": "Enchanted weapon",
     "nl": "Betoverd wapen"
    },
    "detail": {
     "fr": "Arme touchée · \"enchanted\" à la frappe · 2h · Efficace contre créatures planaires",
     "en": "Weapon touched · \"enchanted\" on striking · 2 hours · Effective against planar creatures",
     "nl": "Aangeraakt wapen · \"enchanted\" bij de slag · 2 uur · Doeltreffend tegen planaire wezens"
    }
   },
   {
    "id": "arcanes-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Dissipation magique",
     "en": "Magical dispelling",
     "nl": "Magie doen vervliegen"
    },
    "detail": {
     "fr": "10m visible · \"dispel magic\" · Instantané · Dissipe tous sorts, potions, parchemins (pas les enchantements)",
     "en": "10 m visible · \"dispel magic\" · Immediate · Dispels every spell, potion and scroll (not enchantments)",
     "nl": "10 m zichtbaar · \"dispel magic\" · Onmiddellijk · Doet alle spreuken, drankjes en perkamenten vervliegen (niet de betoveringen)"
    }
   }
  ],
  "rituels": [
   {
    "id": "arcanes-r1",
    "alerte": true,
    "nom": {
     "fr": "Détection de la magie sur la zone",
     "en": "Detecting magic in the zone",
     "nl": "Magie in de zone opsporen"
    },
    "detail": {
     "fr": "Utilité : Détecte présence d'enchantements (pas leur nature) — Coût : 1 Foi/territoire — Note : Enquête sur place avec Détection naturelle + Orga ou Argousin-e",
     "en": "Use : detects the presence of enchantments (not their nature) — Cost : 1 Faith per territory — Note : investigation on the spot with Natural Detection + Orga or Argousine",
     "nl": "Nut : spoort de aanwezigheid van betoveringen op (niet hun aard) — Kostprijs : 1 Geloof per gebied — Nota : onderzoek ter plaatse met Natuurlijke detectie + Orga of Argousine"
    }
   },
   {
    "id": "arcanes-r2",
    "alerte": false,
    "nom": {
     "fr": "Rituel d'ancrage",
     "en": "Anchoring ritual",
     "nl": "Ankerritueel"
    },
    "detail": {
     "fr": "Utilité : S'ancrer à un pilier de vie (évite piliers corrompus) et permet aussi aux Planaires de se stabiliser dans la zone le temps de l’événement — Portée : 10m autour du ritualiste — Coût : 1 Foi/personne ancrée",
     "en": "Use : anchoring yourself to a life pillar (avoiding corrupted pillars). It also lets Planar beings stabilise within the zone for the duration of the event — Range : 10 m around the ritualist — Cost : 1 Faith per person anchored",
     "nl": "Nut : je verankeren aan een levenspilaar (gecorrumpeerde pilaren vermijden). Laat de Planairen ook toe zich voor de duur van het evenement in de zone te stabiliseren — Bereik : 10 m rond de ritualist — Kostprijs : 1 Geloof per verankerde persoon"
    }
   },
   {
    "id": "arcanes-r3",
    "alerte": false,
    "nom": {
     "fr": "Dissipation de la magie",
     "en": "Dispelling magic",
     "nl": "Magie doen vervliegen"
    },
    "detail": {
     "fr": "Utilité : Dissipe enchantement/rituel sur une zone de 50m — Prérequis : Détection de la magie effectuée avant — Coût : Prix de l'enchantement ciblé (ex: 2 Foi pour enchantement à 2)",
     "en": "Use : dispels an enchantment or ritual over a 50 m area — Prerequisites : magic detection must have been carried out beforehand — Cost : the price of the enchantment targeted (for example 2 Faith for an enchantment worth 2)",
     "nl": "Nut : doet een betovering of ritueel vervliegen op een zone van 50 m — Vereisten : de magiedetectie moet vooraf uitgevoerd zijn — Kostprijs : de prijs van de geviseerde betovering (bijvoorbeeld 2 Geloof voor een betovering van 2)"
    }
   },
   {
    "id": "arcanes-r4",
    "alerte": false,
    "nom": {
     "fr": "Octroi de pouvoir",
     "en": "Granting of power",
     "nl": "Machtsverlening"
    },
    "detail": {
     "fr": "Utilité : Fixe un ou des sorts d'Arcanes sur une cible jusqu'à fin d'événement — Limite : Max 4 sorts/cible — Coût : 1 Foi/niveau de sort — Note : le sort « dispel magic » et le rituel Dissipation magique annule définitivement ce rituel",
     "en": "Use : fixes one or more Arcana spells on a target until the end of the event — Limit : 4 spells per target at most — Cost : 1 Faith per spell level — Note : the spell \"dispel magic\" and the ritual Dispelling magic cancel this ritual for good",
     "nl": "Nut : legt een of meer spreuken van de Arcanen vast op een doelwit, tot het einde van het evenement — Grens : hoogstens 4 spreuken per doelwit — Kostprijs : 1 Geloof per spreukniveau — Nota : de spreuk \"dispel magic\" en het ritueel Magie doen vervliegen annuleren dit ritueel definitief"
    }
   },
   {
    "id": "arcanes-r5",
    "alerte": false,
    "nom": {
     "fr": "Rappel des énergies primordiales",
     "en": "Calling back the primordial energies",
     "nl": "Oproeping van de oerenergieën"
    },
    "detail": {
     "fr": "Utilité : 5 combattants avec pouvoirs élémentaires (Froid=ice, Chaleur=burn, Électricité=flash, Brise=strike down, Acide=toxic) — Durée : 2h — Coût : 2 Foi/individu (10 Foi total)",
     "en": "Use : 5 fighters with elemental powers (Cold = ice, Heat = burn, Electricity = flash, Breeze = strike down, Acid = toxic) — Duration : 2 hours — Cost : 2 Faith per person (10 Faith in total)",
     "nl": "Nut : 5 strijders met elementaire krachten (Koude = ice, Hitte = burn, Elektriciteit = flash, Bries = strike down, Zuur = toxic) — Duur : 2 uur — Kostprijs : 2 Geloof per persoon (10 Geloof in totaal)"
    }
   }
  ]
 },
 {
  "id": "guerison",
  "nom": {
   "fr": "Guérison",
   "en": "Healing",
   "nl": "Genezing"
  },
  "titre": {
   "fr": "Guérison",
   "en": "Healing",
   "nl": "Genezing"
  },
  "opposition": [],
  "sorts": [
   {
    "id": "guerison-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Antenne de secours",
     "en": "Emergency aerial",
     "nl": "Noodantenne"
    },
    "detail": {
     "fr": "Soi-même · \"hospital\" · 1 sablier · Soigne 2 patients simultanément",
     "en": "Yourself · \"hospital\" · 1 hourglass · Treats 2 patients at once",
     "nl": "Jezelf · \"hospital\" · 1 zandloper · Verzorgt 2 patiënten tegelijk"
    }
   },
   {
    "id": "guerison-1-2",
    "niveau": 1,
    "nom": {
     "fr": "École de protection",
     "en": "School of protection",
     "nl": "School van bescherming"
    },
    "detail": {
     "fr": "Soi + patients · \"resist\" · 1 sablier · Immunité aux coups non-magiques durant le soin",
     "en": "Yourself + the patients · \"resist\" · 1 hourglass · Immunity to non-magical blows during the treatment",
     "nl": "Jezelf + de patiënten · \"resist\" · 1 zandloper · Immuun voor niet-magische slagen tijdens de verzorging"
    }
   },
   {
    "id": "guerison-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Régénération",
     "en": "Regeneration",
     "nl": "Regeneratie"
    },
    "detail": {
     "fr": "Patient · \"heal\" · Instantané · Restaure tous les PV de toutes localisations et soigne le vampirisme. Ce sort blesse les morts-vivant-es.",
     "en": "Patient · \"heal\" · Immediate · Restores all the HP of every location and it cures the vampirism. This spell hurts living-deads.",
     "nl": "Patiënt · \"heal\" · Onmiddellijk · Herstelt alle HP van alle lokalisaties en behandelt vampirisme. Deze spreuk richt schade bij de ondoden."
    }
   },
   {
    "id": "guerison-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Régénération programmée",
     "en": "Timed regeneration",
     "nl": "Geprogrammeerde regeneratie"
    },
    "detail": {
     "fr": "Soi-même + 1 poupée vaudou sur soi · Jusqu'au lever/coucher du soleil · Régénération totale 1 min après être tombé à 0 PV",
     "en": "Yourself + 1 voodoo doll on your person · Until sunrise or sunset · Full regeneration 1 min after falling to 0 HP",
     "nl": "Jezelf + 1 voodoopop op je lichaam · Tot zonsopgang of zonsondergang · Volledige regeneratie 1 min nadat je op 0 HP gevallen bent"
    }
   },
   {
    "id": "guerison-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Immunité au charme",
     "en": "Immunity to charm",
     "nl": "Immuniteit voor betovering"
    },
    "detail": {
     "fr": "Cible touchée · \"resist\" au charme · Jusqu'au prochain repas/combat · Immunisé au sort charme",
     "en": "Target touched · \"resist\" against charm · Until the next meal or fight · Immune to the charm spell",
     "nl": "Aangeraakt doelwit · \"resist\" tegen betovering · Tot de volgende maaltijd of het volgende gevecht · Immuun voor de spreuk betovering"
    }
   },
   {
    "id": "guerison-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Soin de groupe",
     "en": "Group healing",
     "nl": "Groepsverzorging"
    },
    "detail": {
     "fr": "5 cibles touchées dans un cercle de 15m · \"mass heal\" · Instantané · Restaure tous les PV de 5 patients",
     "en": "5 targets touched within a 15 m circle · \"mass heal\" · Immediate · Restores all the HP of 5 patients",
     "nl": "5 aangeraakte doelwitten in een cirkel van 15 m · \"mass heal\" · Onmiddellijk · Herstelt alle HP van 5 patiënten"
    }
   }
  ],
  "rituels": []
 },
 {
  "id": "necromancie",
  "nom": {
   "fr": "Nécromancie",
   "en": "Necromancy",
   "nl": "Necromantie"
  },
  "titre": {
   "fr": "Nécromancie",
   "en": "Necromancy",
   "nl": "Necromantie"
  },
  "opposition": [
   "arcanes",
   "chamanisme",
   "lyrisme",
   "maldou",
   "mecanarcanum"
  ],
  "sorts": [
   {
    "id": "necromancie-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Frayeur",
     "en": "Fright",
     "nl": "Schrik"
    },
    "detail": {
     "fr": "10m visible · \"fear\" · 1 min · Cible fuit et ne peut revenir à moins de 10m",
     "en": "10 m visible · \"fear\" · 1 min · The target flees and may not come back within 10 m",
     "nl": "10 m zichtbaar · \"fear\" · 1 min · Het doelwit vlucht en mag niet binnen 10 m terugkomen"
    }
   },
   {
    "id": "necromancie-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Parler avec les morts",
     "en": "Speaking with the dead",
     "nl": "Spreken met de doden"
    },
    "detail": {
     "fr": "Agonisant/mort touché · \"talking to dead…\" · 1 min · Répond par OUI/NON uniquement à 5 questions",
     "en": "Dying or dead person touched · \"talking to dead…\" · 1 min · Answers YES or NO only, to 5 questions",
     "nl": "Aangeraakte stervende of dode · \"talking to dead…\" · 1 min · Antwoordt enkel met JA of NEEN op 5 vragen"
    }
   },
   {
    "id": "necromancie-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Animation d'un corps",
     "en": "Animating a body",
     "nl": "Bezieling van een lichaam"
    },
    "detail": {
     "fr": "10m inconscient · \"animate dead\" · 1h · Mort devient serviteur mort-vivant (combat sans magie ni course). Impossible 2x sur même cadavre",
     "en": "10 m, unconscious · \"animate dead\" · 1 hour · The dead becomes an undead servant (fights without magic and without running). Impossible twice on the same corpse",
     "nl": "10 m, bewusteloos · \"animate dead\" · 1 uur · De dode wordt een ondode dienaar (vecht zonder magie en zonder te lopen). Onmogelijk 2x op hetzelfde lijk"
    }
   },
   {
    "id": "necromancie-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Influence",
     "en": "Influence",
     "nl": "Beïnvloeding"
    },
    "detail": {
     "fr": "10m · \"influence\" + 1 poupée chamane sur la cible · 3 min · Obéit aux ordres de combat et défend le tisseur pendant un court temps",
     "en": "10 m · \"influence\" + 1 shaman doll on the target · 3 min · Obeys orders in combat and defends the weaver for a short while",
     "nl": "10 m · \"influence\" + 1 sjamanenpop op het doelwit · 3 min · Gehoorzaamt aan gevechtsbevelen en verdedigt de wever een korte tijd"
    }
   },
   {
    "id": "necromancie-2-3",
    "niveau": 2,
    "nom": {
     "fr": "Don de vie",
     "en": "Gift of life",
     "nl": "Levensgave"
    },
    "detail": {
     "fr": "Éradiqué <1h · \"dead end\" · Permanent · Quelqu'un se sacrifie (éradication) pour ressusciter la cible",
     "en": "Eradicated < 1 hour · \"dead end\" · Permanent · Someone sacrifices themselves (eradication) to resurrect the target",
     "nl": "Uitgewist < 1 uur · \"dead end\" · Blijvend · Iemand offert zich op (uitwissing) om het doelwit te doen verrijzen"
    }
   },
   {
    "id": "necromancie-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Mort lente",
     "en": "Slow death",
     "nl": "Trage dood"
    },
    "detail": {
     "fr": "Projectile · \"sickness\" · 1h · -1 PV/loc immédiat puis -1/loc chaque min. Devient zombie à 0 PV",
     "en": "Projectile · \"sickness\" · 1 hour · -1 HP per loc. at once, then -1 per loc. every minute. Becomes a zombie at 0 HP",
     "nl": "Projectiel · \"sickness\" · 1 uur · Meteen -1 HP per lok., daarna -1 per lok. elke minuut. Wordt zombie op 0 HP"
    }
   },
   {
    "id": "necromancie-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Drain de vie",
     "en": "Life drain",
     "nl": "Levensonttrekking"
    },
    "detail": {
     "fr": "15m · \"drain life remove 1 HP\" · Instantané · Vole 1 PV/loc (max 5 PV/loc pour le lanceur)",
     "en": "15 m · \"drain life remove 1 HP\" · Immediate · Steals 1 HP per loc. (5 HP per loc. maximum for the caster)",
     "nl": "15 m · \"drain life remove 1 HP\" · Onmiddellijk · Steelt 1 HP per lok. (max. 5 HP per lok. voor de werper)"
    }
   },
   {
    "id": "necromancie-3-3",
    "niveau": 3,
    "nom": {
     "fr": "Vie dans la mort",
     "en": "Life within death",
     "nl": "Leven in de dood"
    },
    "detail": {
     "fr": "Soi-même · vous liés votre âme dans la mort jusqu'au déplacement à votre urne · Urne = cimetière personnel (5 min max pour revenir)",
     "en": "Yourself · you bind your soul in death until you are moved to your urn · Urn = personal graveyard (5 min at most to return)",
     "nl": "Jezelf · je bindt je ziel in de dood tot je naar je urne verplaatst wordt · Urne = persoonlijk kerkhof (max. 5 min om terug te keren)"
    }
   },
   {
    "id": "necromancie-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Mass fear",
     "en": "Mass fear",
     "nl": "Mass fear"
    },
    "detail": {
     "fr": "10m devant soi · \"mass fear\" · 1 min · Tous fuient à plus de 10m effrayés",
     "en": "10 m in front of you · \"mass fear\" · 1 min · All flee beyond 10 m in terror",
     "nl": "10 m voor je · \"mass fear\" · 1 min · Iedereen vlucht verschrikt tot voorbij 10 m"
    }
   },
   {
    "id": "necromancie-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Vampyr kiss",
     "en": "Vampyr kiss",
     "nl": "Vampyr kiss"
    },
    "detail": {
     "fr": "Bisou consenti · \"Vampyr kiss\" · Permanent · Enlève 1 PV lors du baiser. Crée un Vampyrien (+1 PV/loc, mort-vivant obéissant). Devient Vampyr après 2 événements. Vous pouvez être soigné avec Régénération.",
     "en": "A consented kiss · \"Vampyr kiss\" · Permanent · Removes 1 HP at the kiss. Creates a Vampyrien (+1 HP per loc., an obedient undead). Becomes a Vampyr after 2 events. You can be healed with Regeneration.",
     "nl": "Instemmende kus · \"Vampyr kiss\" · Blijvend · Neemt 1 HP weg bij de kus. Schept een Vampyrien (+1 HP per lok., gehoorzame ondode). Wordt na 2 evenementen een Vampyr. Je kunt met Regeneratie genezen worden."
    }
   },
   {
    "id": "necromancie-4-3",
    "niveau": 4,
    "nom": {
     "fr": "Capture d'esprits",
     "en": "Capturing spirits",
     "nl": "Geesten vangen"
    },
    "detail": {
     "fr": "Esprit touché · \"raise dead\" · 1h · Transforme esprits en zombies obéissants",
     "en": "Spirit touched · \"raise dead\" · 1 hour · Turns spirits into obedient zombies",
     "nl": "Aangeraakte geest · \"raise dead\" · 1 uur · Verandert geesten in gehoorzame zombies"
    }
   }
  ],
  "rituels": [
   {
    "id": "necromancie-r1",
    "alerte": false,
    "nom": {
     "fr": "Mortification de masse",
     "en": "Mass mortification",
     "nl": "Massale verdoemenis"
    },
    "detail": {
     "fr": "Utilité : Relève morts en zombies pour combat → blessable uniquement à holy et crush (détruit immédiatement le mort-vivant), silver (2 points dégâts/touche) et bonfire (dégât normal). — Invocation : 3 minutes maximum (uniquement en champ de bataille) — Limite : Max 5 cadavres transformés en 5 zombies — Durée : 2h maximum ou jusqu’à la fin du combat — Coût : 3 Foi/zombie",
     "en": "Use : raises the dead as zombies to fight → wounded only by holy and crush (which destroys the undead at once), silver (2 points of damage per hit) and bonfire (normal damage). — Summoning: 3 minutes at most (on the battlefield only) — Limit : 5 corpses at most turned into 5 zombies — Duration : 2 hours at most, or until the end of the fight — Cost : 3 Faith per zombie",
     "nl": "Nut : wekt doden als zombies om te vechten → enkel te verwonden met holy en crush (vernietigt de ondode meteen), silver (2 punten schade per treffer) en bonfire (gewone schade). — Oproeping: hoogstens 3 minuten (enkel op het slagveld) — Grens : hoogstens 5 lijken omgevormd tot 5 zombies — Duur : hoogstens 2 uur of tot het einde van het gevecht — Kostprijs : 3 Geloof per zombie"
    }
   },
   {
    "id": "necromancie-r2",
    "alerte": false,
    "nom": {
     "fr": "Évocation d'un héros squelette",
     "en": "Evocation of a skeleton hero",
     "nl": "Oproeping van een skeletheld"
    },
    "detail": {
     "fr": "Utilité : Transforme un volontaire en héros squelette (2 PV/loc, régénère après 1 min) → blessable uniquement à holy et crush (détruit le mort-vivant), silver (2 points dégâts/touche) et bonfire (dégât normal). — Invocation : 3 minutes maximum (uniquement en champ de bataille) — Immunités : Projectiles, poison, paf, fear — Faiblesses : Crush/sacred = 0 PV partout. Armes enchantées détruisent définitivement — Coût : 10 Foi",
     "en": "Use : turns a volunteer into a skeleton hero (2 HP per loc., regenerates after 1 min) → wounded only by holy and crush (which destroys the undead), silver (2 points of damage per hit) and bonfire (normal damage). — Summoning: 3 minutes at most (on the battlefield only) — Immunities : projectiles, poison, paf, fear — Weaknesses : Crush or sacred = 0 HP everywhere. Enchanted weapons destroy for good — Cost : 10 Faith",
     "nl": "Nut : verandert een vrijwilliger in een skeletheld (2 HP per lok., regenereert na 1 min) → enkel te verwonden met holy en crush (vernietigt de ondode), silver (2 punten schade per treffer) en bonfire (gewone schade). — Oproeping: hoogstens 3 minuten (enkel op het slagveld) — Immuniteiten : projectielen, vergif, paf, fear — Zwakke punten : Crush of sacred = 0 HP overal. Betoverde wapens vernietigen definitief — Kostprijs : 10 Geloof"
    }
   },
   {
    "id": "necromancie-r3",
    "alerte": false,
    "nom": {
     "fr": "Parcours des limbes",
     "en": "Journey through limbo",
     "nl": "Tocht door het voorgeborchte"
    },
    "detail": {
     "fr": "Utilité : Crée cimetière mobile (hors campements) — Portée : Seules personnes marquées par un symbole du ritualiste se régénèrent entièrement (3 min) ou reviennent à la vie après avoir été esprit. — Durée : Fin événement/bataille — Coût : 5 Foi",
     "en": "Use : creates a mobile graveyard (outside the camps) — Range : only those marked with a symbol by the ritualist regenerate fully (3 min) or come back to life after having been a spirit. — Duration : end of the event or of the battle — Cost : 5 Faith",
     "nl": "Nut : maakt een verplaatsbaar kerkhof (buiten de kampementen) — Bereik : enkel wie door de ritualist met een symbool getekend is, regenereert volledig (3 min) of keert na een geestbestaan terug tot leven. — Duur : einde van het evenement of van de veldslag — Kostprijs : 5 Geloof"
    }
   },
   {
    "id": "necromancie-r4",
    "alerte": false,
    "nom": {
     "fr": "Drain de Foi",
     "en": "Faith Drain",
     "nl": "Geloofsonttrekking"
    },
    "detail": {
     "fr": "Utilité : Vole Foi de prisonniers dans 20m (les tue et transforme en esprit) — Portée : Stockage de la Foi dans 1 objet nécromantique (usage simultané obligatoire) — Durée : Événement en cours — Coût : 6 Foi",
     "en": "Use : steals the Faith of prisoners within 20 m (killing them and transform them in spirit) — Range : storing Faith in 1 necromantic object (simultaneous use compulsory) — Duration : the current event — Cost : 6 Faith",
     "nl": "Nut : steelt het Geloof van gevangenen binnen 20 m (doodt hen en verandert ze in geest) — Bereik : opslag van het Geloof in 1 necromantisch voorwerp (gelijktijdig gebruik verplicht) — Duur : het lopende evenement — Kostprijs : 6 Geloof"
    }
   },
   {
    "id": "necromancie-r5",
    "alerte": false,
    "nom": {
     "fr": "Rite de la vie éternelle",
     "en": "Rite of eternal life",
     "nl": "Rite van het eeuwige leven"
    },
    "detail": {
     "fr": "Utilité : Résiste à 1 éradication/événement. Retour sans séquelle au lieu occulte — Durée : 1 événement — Coût : 10 Foi — Note : le rituel ne peut se faire lors d’un combat",
     "en": "Use : resists 1 eradication per event. Return to the occult place with no after-effect — Duration : 1 event — Cost : 10 Faith — Note: the ritual cannot be worked during a fight",
     "nl": "Nut : weerstaat 1 uitwissing per evenement. Terugkeer zonder nawerking naar de occulte plaats — Duur : 1 evenement — Kostprijs : 10 Geloof — Nota: het ritueel kan niet tijdens een gevecht plaatsvinden"
    }
   }
  ]
 },
 {
  "id": "mecanarcanum",
  "nom": {
   "fr": "Mécanarcanum",
   "en": "Mecanarcanum",
   "nl": "Mecanarcanum"
  },
  "titre": {
   "fr": "Mécanarcanum",
   "en": "Mecanarcanum",
   "nl": "Mecanarcanum"
  },
  "opposition": [
   "arcanes",
   "elementalisme",
   "necromancie",
   "pactes",
   "tenebres"
  ],
  "sorts": [
   {
    "id": "mecanarcanum-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Maladresse",
     "en": "Clumsiness",
     "nl": "Onhandigheid"
    },
    "detail": {
     "fr": "Sort ou arme touchée · 10m · \"disarm\" · Instantané · Cible lâche son arme ou ses armes",
     "en": "Spell or weapon touched · 10 m · \"disarm\" · Immediate · The target drops their weapon or weapons",
     "nl": "Aangeraakte spreuk of wapen · 10 m · \"disarm\" · Onmiddellijk · Het doelwit laat zijn wapen of wapens vallen"
    }
   },
   {
    "id": "mecanarcanum-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Choc",
     "en": "Shock",
     "nl": "Schok"
    },
    "detail": {
     "fr": "Sort · 10m visible · \"step back\" · Instantané · Cible recule de 5m",
     "en": "Spell · 10 m visible · \"step back\" · Immediate · The target steps back 5 m",
     "nl": "Spreuk · 10 m zichtbaar · \"step back\" · Onmiddellijk · Het doelwit wijkt 5 m achteruit"
    }
   },
   {
    "id": "mecanarcanum-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Bris d'objet",
     "en": "Breaking an object",
     "nl": "Breken van een voorwerp"
    },
    "detail": {
     "fr": "10m visible · \"break your…\" · Permanent · Détruit l'objet ciblé (pas les armes et pas les armures)",
     "en": "10 m visible · \"break your…\" · Permanent · Destroys the object targeted (not weapons and not armour)",
     "nl": "10 m zichtbaar · \"break your…\" · Blijvend · Vernietigt het geviseerde voorwerp (niet de wapens en niet de pantsers)"
    }
   },
   {
    "id": "mecanarcanum-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Réparation",
     "en": "Repair",
     "nl": "Herstelling"
    },
    "detail": {
     "fr": "Objet touché · \"repair\" · Instantané · Répare objet/armes/armure (objets transportables uniquement)",
     "en": "Object touched · \"repair\" · Immediate · Repairs an object, weapon or armour (portable objects only)",
     "nl": "Aangeraakt voorwerp · \"repair\" · Onmiddellijk · Herstelt een voorwerp, wapen of pantser (enkel draagbare voorwerpen)"
    }
   },
   {
    "id": "mecanarcanum-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Argenture",
     "en": "Silvering",
     "nl": "Verzilvering"
    },
    "detail": {
     "fr": "Arme touchée · \"silver\" à la frappe · 1h · Arme efficace contre la plupart des créatures",
     "en": "Weapon touched · \"silver\" on striking · 1 hour · Weapon effective against most creatures",
     "nl": "Aangeraakt wapen · \"silver\" bij de slag · 1 uur · Wapen doeltreffend tegen de meeste wezens"
    }
   },
   {
    "id": "mecanarcanum-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Armure vivante",
     "en": "Living armour",
     "nl": "Levend pantser"
    },
    "detail": {
     "fr": "Armure/être mécanique touché-e · \"Living armour\" · 1h · Armure reçoit 1 PV et lorsqu’elle est soignée, le porteur est soigné (aussi ses points PA). Stabilisation auto à 0 PV",
     "en": "Armour or mechanical being touched · \"Living armour\" · 1 hour · The armour receives 1 HP, and when it is healed the bearer is healed too (their AP included). Automatic stabilisation at 0 HP",
     "nl": "Aangeraakt pantser of mechanisch wezen · \"Living armour\" · 1 uur · Het pantser krijgt 1 HP, en wanneer het verzorgd wordt, wordt ook de drager verzorgd (ook zijn AP). Automatische stabilisatie op 0 HP"
    }
   },
   {
    "id": "mecanarcanum-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Carquois enchanté",
     "en": "Enchanted quiver",
     "nl": "Betoverde pijlkoker"
    },
    "detail": {
     "fr": "10 flèches touchées · Jusqu'à épuisement · Flèches enchantées \"enchanted\". Détruites à l'impact, annonce : « enchanted »",
     "en": "10 arrows touched · Until used up · Arrows enchanted to \"enchanted\". Destroyed on impact, call: \"enchanted\"",
     "nl": "10 aangeraakte pijlen · Tot ze op zijn · Betoverde pijlen \"enchanted\". Vernietigd bij de inslag, aankondiging: \"enchanted\""
    }
   },
   {
    "id": "mecanarcanum-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Destruction structure",
     "en": "Destroying a structure",
     "nl": "Vernieling van een structuur"
    },
    "detail": {
     "fr": "Porte/structure/armure/arme · \"destroy\" · Instantané · Détruit la structure, l’armure ou l’arme et toutes ses PA. Si touche personne à 1m : Coma",
     "en": "Door, structure, armour or weapon · \"destroy\" · Immediate · Destroys the structure, armour or weapon and all its AP. If it touches a person within 1 m: Coma",
     "nl": "Deur, structuur, pantser of wapen · \"destroy\" · Onmiddellijk · Vernietigt de structuur, het pantser of het wapen en al zijn AP. Raakt het iemand op 1 m: Coma"
    }
   }
  ],
  "rituels": [
   {
    "id": "mecanarcanum-r1",
    "alerte": true,
    "nom": {
     "fr": "Invocation d'un engin de siège",
     "en": "Summoning a siege engine",
     "nl": "Oproeping van een belegeringstuig"
    },
    "detail": {
     "fr": "Utilité : Place engins (max 3 servants) avant bataille — Coût : 3 Foi/engin — Note : Machine doit être disponible TO (accord Orga pour invocation)",
     "en": "Use : places engines (3 crew at most) before the battle — Cost : 3 Faith per engine — Note : the machine must be available TO (the Orga's agreement is needed for the summoning)",
     "nl": "Nut : plaatst tuigen (hoogstens 3 bedieners) vóór de veldslag — Kostprijs : 3 Geloof per tuig — Nota : de machine moet TO beschikbaar zijn (akkoord van de Orga voor de oproeping)"
    }
   },
   {
    "id": "mecanarcanum-r2",
    "alerte": false,
    "nom": {
     "fr": "Machine allumée ou éteinte",
     "en": "Machine on or off",
     "nl": "Machine aan of uit"
    },
    "detail": {
     "fr": "Utilité : Allume/éteint machine ou portail — Coût : 6 Foi — Note : certains gadgets sont peut-être nécessaires au bon fonctionnement de la machine ou du portail.",
     "en": "Use : switches a machine or a portal on or off — Cost : 6 Faith — Note: some gadgets may be needed for the machine or the portal to work properly.",
     "nl": "Nut : zet een machine of een portaal aan of uit — Kostprijs : 6 Geloof — Nota: sommige gadgets zijn misschien nodig om de machine of het portaal goed te laten werken."
    }
   },
   {
    "id": "mecanarcanum-r3",
    "alerte": false,
    "nom": {
     "fr": "Sabotage d'un mécanisme",
     "en": "Sabotaging a mechanism",
     "nl": "Sabotage van een mechaniek"
    },
    "detail": {
     "fr": "Utilité : Sabote 1 machine/mécanisme. Force les ingénieurs à réparer. Cela peut aussi déverrouille appareils à secret (référent doit être présent pour le mécanisme à dévérouiller) — Coût : 5 Foi",
     "en": "Use : sabotages 1 machine or mechanism. Forces the engineers to repair it. It can also unlock devices with a secret (a referent must be present for the mechanism to be unlocked) — Cost : 5 Faith",
     "nl": "Nut : saboteert 1 machine of mechaniek. Dwingt de ingenieurs tot herstelling. Het kan ook toestellen met een geheim ontgrendelen (een verantwoordelijke moet aanwezig zijn voor het te ontgrendelen mechaniek) — Kostprijs : 5 Geloof"
    }
   },
   {
    "id": "mecanarcanum-r4",
    "alerte": false,
    "nom": {
     "fr": "Maîtrise des êtres mécaniques",
     "en": "Mastery of mechanical beings",
     "nl": "Beheersing van de mechanische wezens"
    },
    "detail": {
     "fr": "Utilité : Contrôle êtres mécaniques dans les 10m (consentants ou non) — Invocation : 3 minutes maximum (uniquement en champ de bataille) et seulement un maximum de 3 êtres mécaniques/affrontement — Effet : Obéissance totale puis amnésie + bugs — Coût : 5 Foi/être",
     "en": "Use : controls mechanical beings within 10 m (consenting or not) — Summoning: 3 minutes at most (on the battlefield only) and 3 mechanical beings at most per confrontation — Effect : complete obedience, then amnesia and glitches — Cost : 5 Faith per being",
     "nl": "Nut : beheerst mechanische wezens binnen 10 m (met of zonder hun instemming) — Oproeping: hoogstens 3 minuten (enkel op het slagveld) en hoogstens 3 mechanische wezens per confrontatie — Effect : volledige gehoorzaamheid, daarna geheugenverlies en storingen — Kostprijs : 5 Geloof per wezen"
    }
   },
   {
    "id": "mecanarcanum-r5",
    "alerte": false,
    "nom": {
     "fr": "Invocation de blindage",
     "en": "Summoning plating",
     "nl": "Oproeping van bepantsering"
    },
    "detail": {
     "fr": "Utilité : Blinde engins/machines/armures dans 10m (les appareils protégés résistent rust et crush) — Durée : 1h dès que l’affrontement commence puis ne font plus effet — Coût : 5 Foi/engin, machines ou armures et maximum 5 engins, machines ou armure",
     "en": "Use : plates engines, machines or armour within 10 m (the devices protected resist rust and crush) — Duration : 1 hour from the moment the confrontation begins, after which they no longer work — Cost : 5 Faith per engine, machine or piece of armour, and 5 engines, machines or pieces of armour at most",
     "nl": "Nut : bepantsert tuigen, machines of pantsers binnen 10 m (de beschermde toestellen weerstaan rust en crush) — Duur : 1 uur zodra de confrontatie begint, daarna werken ze niet meer — Kostprijs : 5 Geloof per tuig, machine of pantser, en hoogstens 5 tuigen, machines of pantsers"
    }
   }
  ]
 },
 {
  "id": "elementalisme",
  "nom": {
   "fr": "Élémentalisme",
   "en": "Elementalism",
   "nl": "Elementalisme"
  },
  "titre": {
   "fr": "Élémentalisme",
   "en": "Elementalism",
   "nl": "Elementalisme"
  },
  "opposition": [
   "chamanisme",
   "mecanarcanum",
   "pactes"
  ],
  "sorts": [
   {
    "id": "elementalisme-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Chute",
     "en": "Fall",
     "nl": "Val"
    },
    "detail": {
     "fr": "Sort ou arme touchée · 10m visible · \"strike down\" · Instantané · Cible tombe assise",
     "en": "Spell or weapon touched · 10 m visible · \"strike down\" · Immediate · The target falls to a sitting position",
     "nl": "Aangeraakte spreuk of wapen · 10 m zichtbaar · \"strike down\" · Onmiddellijk · Het doelwit valt neer op zijn achterste"
    }
   },
   {
    "id": "elementalisme-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Enchevêtrement",
     "en": "Entanglement",
     "nl": "Verstrikking"
    },
    "detail": {
     "fr": "Sort · 10m visible · \"glue\" · 1 min · Pieds immobilisés",
     "en": "Spell · 10 m visible · \"glue\" · 1 min · The feet are held fast",
     "nl": "Spreuk · 10 m zichtbaar · \"glue\" · 1 min · De voeten zitten vast"
    }
   },
   {
    "id": "elementalisme-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Aveuglement",
     "en": "Blinding",
     "nl": "Verblinding"
    },
    "detail": {
     "fr": "Sort · 10m visible · \"flash\" · 3 min · Cible ferme ou plisse les yeux, elle en peut plus combattre",
     "en": "Spell · 10 m visible · \"flash\" · 3 min · The target shuts or screws up their eyes and can no longer fight",
     "nl": "Spreuk · 10 m zichtbaar · \"flash\" · 3 min · Het doelwit sluit of knijpt de ogen en kan niet meer vechten"
    }
   },
   {
    "id": "elementalisme-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Incandescence",
     "en": "Incandescence",
     "nl": "Gloeihitte"
    },
    "detail": {
     "fr": "Armure métallique 10m · \"burn\" · 1 min · Le porteur doit s'arroser d’eau ou rouler sur soi pour éteindre le feu. Sinon -1 PV/loc/minute pour les sensibles à cela",
     "en": "Metal armour within 10 m · \"burn\" · 1 min · The bearer must douse themselves with water or roll on the ground to put out the fire. Otherwise, -1 HP per loc. per minute for those susceptible to it",
     "nl": "Metalen pantser op 10 m · \"burn\" · 1 min · De drager moet zich met water overgieten of over de grond rollen om het vuur te doven. Zo niet: -1 HP per lok. per minuut voor wie daar gevoelig voor is"
    }
   },
   {
    "id": "elementalisme-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Givre",
     "en": "Frost",
     "nl": "Rijm"
    },
    "detail": {
     "fr": "Sort ou projectile · \"ice\" · 1 min · Paralysie + 1 dégât à toute les loc. (si 0 PV partout : coma)",
     "en": "Spell or projectile · \"ice\" · 1 min · Paralysis + 1 damage on every loc. (at 0 HP everywhere: coma)",
     "nl": "Spreuk of projectiel · \"ice\" · 1 min · Verlamming + 1 schade op alle lok. (op 0 HP overal: coma)"
    }
   },
   {
    "id": "elementalisme-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Argenture",
     "en": "Silvering",
     "nl": "Verzilvering"
    },
    "detail": {
     "fr": "Arme touchée · \"silver\" à la frappe · 1h · (Identique Mécanarcanum)",
     "en": "Weapon touched · \"silver\" on striking · 1 hour · (Same as Mecanarcanum)",
     "nl": "Aangeraakt wapen · \"silver\" bij de slag · 1 uur · (Gelijk aan Mecanarcanum)"
    }
   },
   {
    "id": "elementalisme-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Mass glue",
     "en": "Mass glue",
     "nl": "Mass glue"
    },
    "detail": {
     "fr": "Sort · 10m devant soi · \"mass glue\" · 1 min · Tous ont les pieds immobilisés",
     "en": "Spell · 10 m in front of you · \"mass glue\" · 1 min · Everyone's feet are held fast",
     "nl": "Spreuk · 10 m voor je · \"mass glue\" · 1 min · Bij iedereen zitten de voeten vast"
    }
   },
   {
    "id": "elementalisme-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Rouille",
     "en": "Rust",
     "nl": "Roest"
    },
    "detail": {
     "fr": "Sort ou arme touchée · 10m visible · \"rust\" · Instantané · Tous objets métalliques non-enchantés détruits, les armes et armures ne peuvent être réparer que par un Armurier.",
     "en": "Spell or weapon touched · 10 m visible · \"rust\" · Immediate · Every non-enchanted metal object is destroyed; weapons and armour can only be repaired by an Armourer.",
     "nl": "Aangeraakte spreuk of wapen · 10 m zichtbaar · \"rust\" · Onmiddellijk · Alle niet-betoverde metalen voorwerpen worden vernietigd; wapens en pantsers kunnen enkel door een Wapenmaker hersteld worden."
    }
   }
  ],
  "rituels": [
   {
    "id": "elementalisme-r1",
    "alerte": true,
    "nom": {
     "fr": "Soleil de plomb",
     "en": "Leaden sun",
     "nl": "Loden zon"
    },
    "detail": {
     "fr": "Utilité : Chaleur intense sur zone = marche 2 pas pour faire 1 pas, pas de course possible — Durée : 1h maximum — Coût : 10 Foi et prévenir Orgas ou Argousins pour qu’ils informent les participant-es",
     "en": "Use : intense heat over an area = two steps to advance one, running impossible — Duration : 1 hour at most — Cost : 10 Faith, and tell the Orgas or Argousines so that they can inform the participants",
     "nl": "Nut : hevige hitte over een zone = 2 stappen zetten om 1 stap te vorderen, lopen is onmogelijk — Duur : hoogstens 1 uur — Kostprijs : 10 Geloof, en verwittig de Orgas of Argousines zodat zij de deelnemers inlichten"
    }
   },
   {
    "id": "elementalisme-r2",
    "alerte": false,
    "nom": {
     "fr": "Invocation de tempête",
     "en": "Summoning a storm",
     "nl": "Oproeping van een storm"
    },
    "detail": {
     "fr": "Utilité : Tempête endommage engins non-blindés (bateaux, aéronefs). Cloue au sol trafic maritime/aérien — Durée : 2h (réparations nécessaires après) — Coût : 10 Foi",
     "en": "Use : the storm damages unplated engines (ships, aircraft). Grounds sea and air traffic — Duration : 2 hours (repairs needed afterwards) — Cost : 10 Faith",
     "nl": "Nut : de storm beschadigt niet-bepantserde tuigen (schepen, luchtvaartuigen). Legt het zee- en luchtverkeer stil — Duur : 2 uur (daarna zijn herstellingen nodig) — Kostprijs : 10 Geloof"
    }
   },
   {
    "id": "elementalisme-r3",
    "alerte": false,
    "nom": {
     "fr": "Murmure du vent",
     "en": "Whisper of the wind",
     "nl": "Gefluister van de wind"
    },
    "detail": {
     "fr": "Utilité : Téléporte groupe de maximum 4 personnes n'importe où sur champ de bataille (pendant un affrontement, on lance un Time freeze avec accord Orga) — Effet secondaire : le ritualiste perd -1 abîme/personne dans le groupe. — Coût : 2 Foi/personne",
     "en": "Use : teleports a group of 4 people at most anywhere on the battlefield (during a confrontation a Time freeze is called, with the Orga's agreement) — Side effect : the ritualist loses 1 abyss point per person in the group. — Cost : 2 Faith per person",
     "nl": "Nut : teleporteert een groep van hoogstens 4 personen om het even waar op het slagveld (tijdens een confrontatie roept men met akkoord van de Orga een Time freeze uit) — Nevenwerking : de ritualist verliest 1 krankzinnigheidspunt per persoon in de groep. — Kostprijs : 2 Geloof per persoon"
    }
   },
   {
    "id": "elementalisme-r4",
    "alerte": false,
    "nom": {
     "fr": "Engrais telluriques",
     "en": "Telluric fertilisers",
     "nl": "Tellurische meststoffen"
    },
    "detail": {
     "fr": "Utilité : Double production ressources pendant semis dans la zone scénarisée (prévenir Argousin-e et Orga) — Durée : 4h — Limite : 1×/événement — Coût : 12 Foi",
     "en": "Use : doubles the yield of resources during sowing in the zone the scenario provides (tell the Argousine and the Orga) — Duration : 4 hours — Limit : 1x per event — Cost : 12 Faith",
     "nl": "Nut : verdubbelt de grondstofproductie tijdens het zaaien in de zone die het scenario voorziet (verwittig de Argousine en de Orga) — Duur : 4 uur — Grens : 1x per evenement — Kostprijs : 12 Geloof"
    }
   },
   {
    "id": "elementalisme-r5",
    "alerte": false,
    "nom": {
     "fr": "Force élémentaire",
     "en": "Elemental force",
     "nl": "Elementaire kracht"
    },
    "detail": {
     "fr": "Utilité : Armes frappent 6 fois à \"crush\" dans 10m autour ritualiste — Durée : 1h ou jusqu’à la fin d’un combat — Coût : 2 Foi/personne avec une arme à enchanter",
     "en": "Use : weapons strike 6 times at \"crush\" within 10 m around the ritualist — Duration : 1 hour or until the end of a fight — Cost : 2 Faith per person with a weapon to enchant",
     "nl": "Nut : wapens slaan 6 keer met \"crush\" binnen 10 m rond de ritualist — Duur : 1 uur of tot het einde van een gevecht — Kostprijs : 2 Geloof per persoon met een te betoveren wapen"
    }
   }
  ]
 },
 {
  "id": "chamanisme",
  "nom": {
   "fr": "Chamanisme",
   "en": "Shamanism",
   "nl": "Sjamanisme"
  },
  "titre": {
   "fr": "Chamanisme",
   "en": "Shamanism",
   "nl": "Sjamanisme"
  },
  "opposition": [
   "alchimie",
   "elementalisme",
   "necromancie",
   "tenebres"
  ],
  "sorts": [
   {
    "id": "chamanisme-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Gri-gri",
     "en": "Gris-gris",
     "nl": "Gri-gri"
    },
    "detail": {
     "fr": "Porteur de l’objet enchanté · Jusqu'à utilisation/perte · Immunise à 1 malédiction (sac + 1 pierre de vie au cou)",
     "en": "Bearer of the enchanted item · Until used or lost · Grants immunity to 1 curse (pouch + 1 life stone worn at the neck)",
     "nl": "Drager van het betoverde voorwerp · Tot gebruik of verlies · Maakt immuun voor 1 vloek (zakje + 1 levenssteen om de hals)"
    }
   },
   {
    "id": "chamanisme-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Parler avec les morts",
     "en": "Speaking with the dead",
     "nl": "Spreken met de doden"
    },
    "detail": {
     "fr": "Agonisant/mort touché · \"talking to dead…\" · 1 min · OUI/NON uniquement avec 4 questions",
     "en": "Dying or dead person touched · \"talking to dead…\" · 1 min · YES or NO only, to 4 questions",
     "nl": "Aangeraakte stervende of dode · \"talking to dead…\" · 1 min · Enkel JA of NEEN, op 4 vragen"
    }
   },
   {
    "id": "chamanisme-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Sommeil",
     "en": "Sleep",
     "nl": "Slaap"
    },
    "detail": {
     "fr": "Sort ou arme touchée · 10m visible · \"sleep\" · 1 min · Endormissement (réveil après 1 min ou si blessé)",
     "en": "Spell or weapon touched · 10 m visible · \"sleep\" · 1 min · Falls asleep (wakes after 1 min or if wounded)",
     "nl": "Aangeraakte spreuk of wapen · 10 m zichtbaar · \"sleep\" · 1 min · Slaap (ontwaken na 1 min of bij verwonding)"
    }
   },
   {
    "id": "chamanisme-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Lien animal",
     "en": "Animal bond",
     "nl": "Dierenband"
    },
    "detail": {
     "fr": "Animal géant 10m · \"animal bond\" · 10 min · Animal ou monstre domptable obéit et communique",
     "en": "Giant animal within 10 m · \"animal bond\" · 10 min · A tameable animal or monster obeys and communicates",
     "nl": "Reusachtig dier op 10 m · \"animal bond\" · 10 min · Een tembaar dier of monster gehoorzaamt en spreekt met je"
    }
   },
   {
    "id": "chamanisme-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Berserk",
     "en": "Berserk",
     "nl": "Berserk"
    },
    "detail": {
     "fr": "Cible désignée 10m · \"berserk\" · 1h · 3 frappes \"crush\" (manipulation d’arme nécessaire = compétence). Ne peut fuir. Épuisé 1h après ou après le combat : 30 min de fatigue",
     "en": "Target designated within 10 m · \"berserk\" · 1 hour · 3 \"crush\" blows (weapon handling required = skill). Cannot flee. Exhausted 1 hour later or after the fight: 30 min of fatigue",
     "nl": "Aangewezen doelwit op 10 m · \"berserk\" · 1 uur · 3 slagen \"crush\" (wapenhantering vereist = vaardigheid). Mag niet vluchten. Uitgeput 1 uur later of na het gevecht: 30 min vermoeidheid"
    }
   },
   {
    "id": "chamanisme-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Peinture de l'ours",
     "en": "Bear paint",
     "nl": "Berenbeschildering"
    },
    "detail": {
     "fr": "Cible tatouée · Jusqu'à fin du jour · Zones peintes +1 PV/loc (max 3 PV/loc)",
     "en": "Tattooed target · Until the end of the day · Painted areas +1 HP per loc. (3 HP per loc. max)",
     "nl": "Getatoeëerd doelwit · Tot het einde van de dag · Beschilderde zones +1 HP per lok. (max. 3 HP per lok.)"
    }
   },
   {
    "id": "chamanisme-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Mass berserk",
     "en": "Mass berserk",
     "nl": "Mass berserk"
    },
    "detail": {
     "fr": "5 cibles désignées 10m · \"berserk\" · 1h · (Identique berserk × 5 personnes). Épuisement 1h après ou après le combat : 30 min de fatigue",
     "en": "5 targets designated within 10 m · \"berserk\" · 1 hour · (Same as berserk × 5 people). Exhaustion 1 hour later or after the fight: 30 min of fatigue",
     "nl": "5 aangewezen doelwitten op 10 m · \"berserk\" · 1 uur · (Gelijk aan berserk × 5 personen). Uitputting 1 uur later of na het gevecht: 30 min vermoeidheid"
    }
   },
   {
    "id": "chamanisme-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Force de la nature",
     "en": "Strength of nature",
     "nl": "Kracht van de natuur"
    },
    "detail": {
     "fr": "Soi-même · \"strength\" · 1h · +2 PV/loc + 3 frappe \"crush\" et 3 \"strike down\" (manipulation des armes = compétence + 1 poupée chamane sur soi). Épuiser 1h après : cela dure 1 heure de fatigue.",
     "en": "Yourself · \"strength\" · 1 hour · +2 HP per loc. + 3 \"crush\" blows and 3 \"strike down\" (weapon handling = skill + 1 shaman doll on your person). Exhausted 1 hour later: that lasts an hour of fatigue.",
     "nl": "Jezelf · \"strength\" · 1 uur · +2 HP per lok. + 3 slagen \"crush\" en 3 \"strike down\" (wapenhantering = vaardigheid + 1 sjamanenpop op je lichaam). Uitgeput 1 uur later: dat duurt een uur vermoeidheid."
    }
   }
  ],
  "rituels": [
   {
    "id": "chamanisme-r1",
    "alerte": true,
    "nom": {
     "fr": "L'œil qui voit tout",
     "en": "The all-seeing eye",
     "nl": "Het oog dat alles ziet"
    },
    "detail": {
     "fr": "Utilité : 1 cible est transformée sous forme esprit (demandé un tulle noir à l’Orga), visualise zone entière (effectifs, constructions, zones cachées - exceptés salles PNJ, Monstres et boutique Orga) — Limite : Pas d'enchantements visibles. Argousin-es, Mystiques et Illuminé-es peuvent chasser l'esprit — Durée : 30 minutes (évent de 1 jour) ou 1h (évent de 1 weekend). A la fin, vous êtes tangible là où vous êtes (retirer le tulle noir). — Coût : 5 Foi/évent/personne — Danger : l’Esprit peut être capturé (zombie 1h)",
     "en": "Use : 1 target is turned into spirit form (ask the Orga for black tulle) and sees the whole zone (numbers, structures, hidden areas, save the NPC and Monster rooms and the Orga Shop) — Limit : no enchantments visible. Argousines, Mystics and Enlightened may hunt the spirit — Duration : 30 minutes (a 1-day event) or 1 hour (a weekend event). At the end you become tangible wherever you are (remove the black tulle). — Cost : 5 Faith per event per person — Danger : the Spirit may be captured (a zombie for 1 hour)",
     "nl": "Nut : 1 doelwit wordt in geestvorm omgezet (vraag de Orga om zwarte tule) en overziet de hele zone (manschappen, bouwsels, verborgen zones, behalve de zalen voor NPC's en Monsters en de Orga-winkel) — Grens : geen zichtbare betoveringen. Argousines, Mystici en Verlichten mogen op de geest jagen — Duur : 30 minuten (evenement van 1 dag) of 1 uur (evenement van een weekend). Op het einde word je tastbaar waar je op dat ogenblik bent (neem de zwarte tule af). — Kostprijs : 5 Geloof per evenement per persoon — Gevaar : de Geest kan gevangen worden (zombie voor 1 uur)"
    }
   },
   {
    "id": "chamanisme-r2",
    "alerte": false,
    "nom": {
     "fr": "Barrière fantôme",
     "en": "Phantom barrier",
     "nl": "Spookbarrière"
    },
    "detail": {
     "fr": "Utilité : Barrière infranchissable par créatures spéciales, excepté morts-vivants (piquets + ruban rouge) — Durée : Fin événement (immobile) — Coût : 1 Foi/3m",
     "en": "Use : a barrier that special creatures cannot cross, except living deads (stakes + red ribbon) — Duration : end of the event (immobile) — Cost : 1 Faith per 3 m",
     "nl": "Nut : een barrière die bijzondere wezens niet kunnen doorbreken, behalve de ondoden (paaltjes + rood lint) — Duur : einde van het evenement (onbeweeglijk) — Kostprijs : 1 Geloof per 3 m"
    }
   },
   {
    "id": "chamanisme-r3",
    "alerte": true,
    "nom": {
     "fr": "Conseils des ancêtres",
     "en": "Counsel of the ancestors",
     "nl": "Raad van de voorouders"
    },
    "detail": {
     "fr": "Utilité : Plan précis champ de bataille + éléments stratégiques. Esprits d'ancêtres conseillent — Prérequis : Illuminé présent. Les Orgas et Argousins doivent être contacté 1h avant (aval obligatoire) — Coût : 10 Foi",
     "en": "Use : a precise plan of the battlefield + the strategic features. Ancestral spirits give counsel — Prerequisites : an Enlightened must be present. The Orgas and Argousines must be contacted 1 hour beforehand (their agreement is compulsory) — Cost : 10 Faith",
     "nl": "Nut : een nauwkeurig plan van het slagveld + de strategische elementen. Voorouderlijke geesten geven raad — Vereisten : een Verlichte moet aanwezig zijn. De Orgas en Argousines moeten 1 uur vooraf gecontacteerd worden (hun akkoord is verplicht) — Kostprijs : 10 Geloof"
    }
   },
   {
    "id": "chamanisme-r4",
    "alerte": false,
    "nom": {
     "fr": "Amour à Barok",
     "en": "Love in Barok",
     "nl": "Liefde op Barok"
    },
    "detail": {
     "fr": "Utilité : Transforme élément naturel en objet de soin fixe (1 PV/loc par sablier, contact requis) — Lieu : Hors campements — Durée : Événement/bataille — Coût : 10 Foi",
     "en": "Use : turns a natural element into a fixed healing object (1 HP per loc. per hourglass, contact required) — Place : outside the camps — Duration : the event or the battle — Cost : 10 Faith",
     "nl": "Nut : verandert een natuurlijk element in een vast voorwerp dat verzorgt (1 HP per lok. per zandloper, aanraking vereist) — Plaats : buiten de kampementen — Duur : het evenement of de veldslag — Kostprijs : 10 Geloof"
    }
   },
   {
    "id": "chamanisme-r5",
    "alerte": false,
    "nom": {
     "fr": "Régénération animale",
     "en": "Animal regeneration",
     "nl": "Dierlijke regeneratie"
    },
    "detail": {
     "fr": "Utilité : Participants gagnent max 3 PV/loc avant combat — Durée : 1h ou jusqu’à fin de la bataille — Coût : 3 Foi/2 personnes",
     "en": "Use : participants gain up to 3 HP per loc. before the fight — Duration : 1 hour or until the end of the battle — Cost : 3 Faith per 2 people",
     "nl": "Nut : de deelnemers winnen hoogstens 3 HP per lok. vóór het gevecht — Duur : 1 uur of tot het einde van de veldslag — Kostprijs : 3 Geloof per 2 personen"
    }
   }
  ]
 },
 {
  "id": "pactes",
  "nom": {
   "fr": "Pactes",
   "en": "Pacts",
   "nl": "Pacten"
  },
  "titre": {
   "fr": "Magie des Pactes",
   "en": "Pact Magic",
   "nl": "Pactenmagie"
  },
  "opposition": [
   "alchimie",
   "arcanes",
   "elementalisme",
   "mecanarcanum",
   "tenebres"
  ],
  "sorts": [
   {
    "id": "pactes-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Frayeur",
     "en": "Fright",
     "nl": "Schrik"
    },
    "detail": {
     "fr": "10m visible · \"fear\" · 1 min · (Identique Nécromancie)",
     "en": "10 m visible · \"fear\" · 1 min · (Same as Necromancy)",
     "nl": "10 m zichtbaar · \"fear\" · 1 min · (Gelijk aan Necromantie)"
    }
   },
   {
    "id": "pactes-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Malédiction",
     "en": "Curse",
     "nl": "Vervloeking"
    },
    "detail": {
     "fr": "10m visible · \"Curse\" · Jusqu'au lever du soleil · Ne peut être soigné pour une maladie, perte de PV ou poison. Tous sorts futurs font aussi \"fear\" sur la cible (1 poupée chamane requise/malédiction - consommable)",
     "en": "10 m visible · \"curse\" · Until sunrise · Cannot be healed of a disease, a loss of HP or poison. Every later spell also brings \"fear\" on the target (1 shaman doll required per curse, consumable)",
     "nl": "10 m zichtbaar · \"curse\" · Tot zonsopgang · Kan niet genezen worden van een ziekte, een HP-verlies of vergif. Alle latere spreuken doen op het doelwit ook \"fear\" (1 sjamanenpop vereist per vloek, verbruikbaar)"
    }
   },
   {
    "id": "pactes-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Domination",
     "en": "Domination",
     "nl": "Overheersing"
    },
    "detail": {
     "fr": "10m visible · \"dominate\" · 1 min · Se retourne contre ennemis du tisseur",
     "en": "10 m visible · \"dominate\" · 1 min · Turns against the weaver's enemies",
     "nl": "10 m zichtbaar · \"dominate\" · 1 min · Keert zich tegen de vijanden van de wever"
    }
   },
   {
    "id": "pactes-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Empoisonnement",
     "en": "Poisoning",
     "nl": "Vergiftiging"
    },
    "detail": {
     "fr": "Arme touchée · \"poisoning\" · 1h · Arme blesse à \"toxic\" pour 3 coups",
     "en": "Weapon touched · \"poisoning\" · 1 hour · The weapon wounds with \"toxic\" for 3 blows",
     "nl": "Aangeraakt wapen · \"poisoning\" · 1 uur · Het wapen verwondt met \"toxic\" gedurende 3 slagen"
    }
   },
   {
    "id": "pactes-2-3",
    "niveau": 2,
    "nom": {
     "fr": "Pentacle de protection",
     "en": "Pentacle of protection",
     "nl": "Pentakel van bescherming"
    },
    "detail": {
     "fr": "Soi-même · \"resist\" · Tant que dans pentacle, vous résistez aux sorts · Immunité sorts adverses (pentacle 2m diam. max), le pentacle n’est pas une barrière aux attaques normales.",
     "en": "Yourself · \"resist\" · While you stand in the pentacle, you resist spells · Immunity to hostile spells (pentacle 2 m across at most); the pentacle is no barrier to ordinary attacks.",
     "nl": "Jezelf · \"resist\" · Zolang je in het pentakel staat, weerstaat je aan spreuken · Immuun voor vijandige spreuken (pentakel van hoogstens 2 m doorsnede); het pentakel houdt gewone aanvallen niet tegen."
    }
   },
   {
    "id": "pactes-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Lacérations",
     "en": "Lacerations",
     "nl": "Verscheuringen"
    },
    "detail": {
     "fr": "Projectile · \"scars\" · Jusqu'au 1er soin · -1 PV/loc. Au prochain soin : attaque soigneur 5 min",
     "en": "Projectile · \"scars\" · Until the 1st treatment · -1 HP per loc. At the next treatment: attacks the healer for 5 min",
     "nl": "Projectiel · \"scars\" · Tot de 1ste verzorging · -1 HP per lok. Bij de volgende verzorging: valt de genezer 5 min lang aan"
    }
   },
   {
    "id": "pactes-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Pentacle du pouvoir",
     "en": "Pentacle of power",
     "nl": "Pentakel van de macht"
    },
    "detail": {
     "fr": "Soi-même · Tant que dans pentacle · Convertit PV des prisonniers : 2 PV = 1 pierre de vie (usage simultané obligatoire), le pentacle n’est pas une barrière aux attaques normales.",
     "en": "Yourself · While you stand in the pentacle · Converts prisoners' HP: 2 HP = 1 life stone (simultaneous use compulsory); the pentacle is no barrier to ordinary attacks.",
     "nl": "Jezelf · Zolang je in het pentakel staat · Zet de HP van gevangenen om: 2 HP = 1 levenssteen (gelijktijdig gebruik verplicht); het pentakel houdt gewone aanvallen niet tegen."
    }
   },
   {
    "id": "pactes-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Mass fear",
     "en": "Mass fear",
     "nl": "Mass fear"
    },
    "detail": {
     "fr": "Sort · 10m devant soi · \"mass fear\" · 1 min · (Identique Nécromancie)",
     "en": "Spell · 10 m in front of you · \"mass fear\" · 1 min · (Same as Necromancy)",
     "nl": "Spreuk · 10 m voor je · \"mass fear\" · 1 min · (Gelijk aan Necromantie)"
    }
   },
   {
    "id": "pactes-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Commandement néfaste",
     "en": "Baleful command",
     "nl": "Noodlottig bevel"
    },
    "detail": {
     "fr": "Inconscient/entravé touché · \"command\" · 1h · Victime exécute 1 ordre même au péril de sa vie et elle a une heure pour le faire puis elle redevient normal.",
     "en": "Unconscious or bound person touched · \"command\" · 1 hour · The victim carries out 1 order, even at the peril of their life, and has an hour to do it; then they return to normal.",
     "nl": "Aangeraakte bewusteloze of geboeide persoon · \"command\" · 1 uur · Het slachtoffer voert 1 bevel uit, zelfs met levensgevaar, en heeft daar een uur voor; daarna wordt het weer normaal."
    }
   },
   {
    "id": "pactes-4-3",
    "niveau": 4,
    "nom": {
     "fr": "Ouverture portail magique",
     "en": "Opening a magical portal",
     "nl": "Opening van een magisch portaal"
    },
    "detail": {
     "fr": "Portail/cassure spatio-temporelle · \"open/close portal\" · Jusqu'à fermeture · Ouvre passage interdimensionnel (cristal et manette de portail requis)",
     "en": "Portal or rift in space and time · \"open/close portal\" · Until it closes · Opens an interdimensional passage (crystal and portal lever required)",
     "nl": "Portaal of ruimte-tijdbreuk · \"open/close portal\" · Tot de sluiting · Opent een interdimensionale doorgang (kristal en portaalhendel vereist)"
    }
   }
  ],
  "rituels": [
   {
    "id": "pactes-r1",
    "alerte": false,
    "nom": {
     "fr": "Influence démoniaque",
     "en": "Demonic influence",
     "nl": "Demonische invloed"
    },
    "detail": {
     "fr": "Utilité : Envoûte 5 soldats ennemis ciblés (deviennent bataillon obéissant) — Invocation : 3 minutes maximum (uniquement en champ de bataille) et prévenir Argousin-e des cibles — Fin : Destruction bataillon ou fin combat (survivants = coma) — Coût : 1 Foi/soldat",
     "en": "Use : bewitches 5 targeted enemy soldiers (they become an obedient battalion) — Summoning: 3 minutes at most (on the battlefield only) and tell the Argousine who the targets are — End : destruction of the battalion or end of the fight (survivors = coma) — Cost : 1 Faith per soldier",
     "nl": "Nut : betovert 5 geviseerde vijandelijke soldaten (zij worden een gehoorzaam bataljon) — Oproeping: hoogstens 3 minuten (enkel op het slagveld) en verwittig de Argousine over de doelwitten — Einde : vernietiging van het bataljon of einde van het gevecht (de overlevenden = coma) — Kostprijs : 1 Geloof per soldaat"
    }
   },
   {
    "id": "pactes-r2",
    "alerte": true,
    "nom": {
     "fr": "Manipulation azurale",
     "en": "Azural manipulation",
     "nl": "Azurale manipulatie"
    },
    "detail": {
     "fr": "Utilité : Enferme 1 pseudo Azura (voir Bestiaire ou Orga) dans 1 prisonnier (obéit aux participant-es) — Invocation : uniquement hors champ de bataille → 15 minutes de rituel. — Marque : 5 à 10cm diam. visible (tête/avant-bras) — Sensibilité : Enchanted ou crush → Coma → réanimation libre du prisonnier qui retrouve ses esprits — Durée : 1h maximum — Coût : 10 Foi et proximité d’un pilier de vie corrompu de stade 1 ou plus. — Note : incarnation Azura (demandé tulle rouge à l’Orga) possède 2 PV/loc, il tape à rust + silver & prévenir Orga pour l’aval (obligatoire).",
     "en": "Use : shuts 1 pseudo-Azura (see the Bestiary or the Orga) inside 1 prisoner (who obeys the participants) — Summoning: outside the battlefield only → 15 minutes of ritual. — Mark : 5 to 10 cm across, visible (head or forearm) — Susceptibility : Enchanted or crush → Coma → the prisoner may be freely revived and comes back to their senses — Duration : 1 hour at most — Cost : 10 Faith and the nearness of a corrupted life pillar at stage 1 or above. — Note : the Azura is played out (ask the Orga for red tulle) with 2 HP per loc., striking at rust + silver, and tell the Orga to obtain their agreement (compulsory).",
     "nl": "Nut : sluit 1 pseudo-Azura (zie het Bestiarium of de Orga) op in 1 gevangene (die de deelnemers gehoorzaamt) — Oproeping: enkel buiten het slagveld → 15 minuten ritueel. — Teken : 5 tot 10 cm doorsnede, zichtbaar (hoofd of onderarm) — Gevoeligheid : Enchanted of crush → Coma → de gevangene mag vrij gereanimeerd worden en komt weer bij zinnen — Duur : hoogstens 1 uur — Kostprijs : 10 Geloof en de nabijheid van een gecorrumpeerde levenspilaar van stadium 1 of hoger. — Nota : de vertolking van de Azura (vraag de Orga om rode tule) heeft 2 HP per lok., slaat met rust + silver, en verwittig de Orga voor het akkoord (verplicht)."
    }
   },
   {
    "id": "pactes-r3",
    "alerte": false,
    "nom": {
     "fr": "Évocation de gargouilles ailées",
     "en": "Evocation of winged gargoyles",
     "nl": "Oproeping van gevleugelde gargouilles"
    },
    "detail": {
     "fr": "Utilité : Téléporte max 10 soldats instantanément (contournement obstacles/ennemis) de maximum 50 mètres (« Time Freeze » doit être lancé par les Argousin-es – les prévenir) — Invocation : 3 minutes maximum (uniquement en champ de bataille) — Prérequis : Départ sous contrôle — Coût : 1 Foi/soldat",
     "en": "Use : teleports 10 soldiers at most instantly (bypassing obstacles or enemies) over 50 metres at most (the Argousines must call a \"Time Freeze\"; tell them) — Summoning: 3 minutes at most (on the battlefield only) — Prerequisites : departure under supervision — Cost : 1 Faith per soldier",
     "nl": "Nut : teleporteert hoogstens 10 soldaten op slag (om hindernissen of vijanden te omzeilen) over hoogstens 50 meter (de Argousines moeten een \"Time Freeze\" uitroepen; verwittig hen) — Oproeping: hoogstens 3 minuten (enkel op het slagveld) — Vereisten : het vertrek verloopt onder toezicht — Kostprijs : 1 Geloof per soldaat"
    }
   },
   {
    "id": "pactes-r4",
    "alerte": true,
    "nom": {
     "fr": "Appel de l'Azura",
     "en": "Call of the Azura",
     "nl": "Roep van de Azura"
    },
    "detail": {
     "fr": "Utilité : Transforme 1 volontaire qui se sacrifie pour devenir un vrai Azura (6 PV/loc, écharpe rouge) - Information voir Bestiaire ou Orga — Invocation : 3 minutes maximum (uniquement en champ de bataille) — Pouvoir : Garde ses compétences/sorts et tape à Silver et Rust. Protection armure lourde et 6 PV loc. Attention, le personnage devient définitivement un Azura, il ne peut plus apprendre de compétences ou sorts. — Immunités : Through, paf, fear — Faiblesse : Seulement blessé par enchanted et crush (1 PV de dégât) — Type de maquillage : 1 des 5 énergies à représenter (Froid, Chaleur, Électricité, Brise, Acide) - Maquillage doit être convainquant — Coût : 15 Foi, le personnage est éradiqué, une nouvelle fiche devra être faîte & prévenir Orga (aval obligatoire au début de l’event)",
     "en": "Use : turns 1 volunteer who sacrifices themselves into a true Azura (6 HP per loc., red sash) - for information see the Bestiary or the Orga — Summoning: 3 minutes at most (on the battlefield only) — Power : keeps their skills and spells and strikes at Silver and Rust. Heavy armour protection and 6 HP per loc. Beware: the character becomes an Azura for good and can no longer learn skills or spells. — Immunities : Through, paf, fear — Weakness : wounded only by enchanted and crush (1 HP of damage) — Kind of make-up : 1 of the 5 energies to be portrayed (Cold, Heat, Electricity, Breeze, Acid) - the make-up must be convincing — Cost : 15 Faith, the character is eradicated, a new sheet must be made, and tell the Orga (their agreement is compulsory at the start of the event)",
     "nl": "Nut : verandert 1 vrijwilliger die zich opoffert in een echte Azura (6 HP per lok., rode sjerp) - zie het Bestiarium of de Orga voor informatie — Oproeping: hoogstens 3 minuten (enkel op het slagveld) — Macht : behoudt zijn vaardigheden en spreuken en slaat met Silver en Rust. Bescherming van een zwaar pantser en 6 HP per lok. Opgelet: het personage wordt definitief een Azura en kan geen vaardigheden of spreuken meer leren. — Immuniteiten : Through, paf, fear — Zwak punt : enkel te verwonden met enchanted en crush (1 HP schade) — Soort schmink : 1 van de 5 energieën uit te beelden (Koude, Hitte, Elektriciteit, Bries, Zuur) - de schmink moet overtuigen — Kostprijs : 15 Geloof, het personage wordt uitgewist, er moet een nieuw karakterblad gemaakt worden, en verwittig de Orga (akkoord verplicht bij het begin van het evenement)"
    }
   },
   {
    "id": "pactes-r5",
    "alerte": true,
    "nom": {
     "fr": "Verrou dimensionnel",
     "en": "Dimensional lock",
     "nl": "Dimensionale grendel"
    },
    "detail": {
     "fr": "Utilité : Capture 1 créature planaire, démoniaque ou ténébreuse piégée dans un rayon invisible de 10m (prisonnière, la créature ne peut attaquer) — Invocation : 3 minutes maximum (uniquement en combat) — Torture : Tourmenteur peut torturer 4× (vérité forcée) — Durée : 1h maximum — Coût : 5 Foi/créature verrouillée & prévenir avant Orga ou Argousin présent",
     "en": "Use : captures 1 planar, demonic or shadowed creature trapped within an invisible radius of 10 m (as a prisoner, the creature cannot attack) — Summoning: 3 minutes at most (in combat only) — Torture : the tormentor may torture 4x (truth forced out) — Duration : 1 hour at most — Cost : 5 Faith per creature locked away, and tell the Orga or the Argousine present beforehand",
     "nl": "Nut : vangt 1 planair, demonisch of duister wezen dat in een onzichtbare straal van 10 m gevangen zit (als gevangene kan het wezen niet aanvallen) — Oproeping: hoogstens 3 minuten (enkel tijdens een gevecht) — Foltering : de folteraar mag 4x folteren (afgedwongen waarheid) — Duur : hoogstens 1 uur — Kostprijs : 5 Geloof per vergrendeld wezen, en verwittig vooraf de Orga of de aanwezige Argousine"
    }
   }
  ]
 },
 {
  "id": "lyrisme",
  "nom": {
   "fr": "Lyrisme",
   "en": "Lyricism",
   "nl": "Lyriek"
  },
  "titre": {
   "fr": "Lyrisme",
   "en": "Lyricism",
   "nl": "Lyriek"
  },
  "opposition": [
   "alchimie",
   "maldou",
   "necromancie",
   "tenebres"
  ],
  "sorts": [
   {
    "id": "lyrisme-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Bienveillance",
     "en": "Benevolence",
     "nl": "Welwillendheid"
    },
    "detail": {
     "fr": "Sort · 10m visible · \"friend\" · 1h ou acte hostile contre cible · Cible considère tisseur comme ami (garde libre arbitre)",
     "en": "Spell · 10 m visible · \"friend\" · 1 hour, or until a hostile act against the target · The target regards the weaver as a friend (keeps their free will)",
     "nl": "Spreuk · 10 m zichtbaar · \"friend\" · 1 uur, of tot een vijandige daad tegen het doelwit · Het doelwit beschouwt de wever als een vriend (behoudt zijn vrije wil)"
    }
   },
   {
    "id": "lyrisme-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Danse la bohème",
     "en": "Bohemian dance",
     "nl": "Dans de bohème"
    },
    "detail": {
     "fr": "Sort · 10m visible · \"dance\" · 1 min · Cible fait tout en dansant",
     "en": "Spell · 10 m visible · \"dance\" · 1 min · The target does everything while dancing",
     "nl": "Spreuk · 10 m zichtbaar · \"dance\" · 1 min · Het doelwit doet alles al dansend"
    }
   },
   {
    "id": "lyrisme-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Amnésie",
     "en": "Amnesia",
     "nl": "Geheugenverlies"
    },
    "detail": {
     "fr": "Sort · 10m visible · \"amnesia\" · 10 min · Oublie identité. Tisseurs perdent sorts et les combattants oublient leur récente mission mais gardent libre arbitre",
     "en": "Spell · 10 m visible · \"amnesia\" · 10 min · Forgets their identity. Weavers lose their spells and fighters forget their recent mission, but keep their free will",
     "nl": "Spreuk · 10 m zichtbaar · \"amnesia\" · 10 min · Vergeet zijn identiteit. Wevers verliezen hun spreuken en strijders vergeten hun recente opdracht, maar behouden hun vrije wil"
    }
   },
   {
    "id": "lyrisme-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Charme",
     "en": "Charm",
     "nl": "Betovering"
    },
    "detail": {
     "fr": "Personnage désigné 10m · \"charm\" · 10 min · Perd libre arbitre, obéit et admire tisseur lanceur",
     "en": "Character designated within 10 m · \"charm\" · 10 min · Loses their free will, obeys and admires the casting weaver",
     "nl": "Aangewezen personage op 10 m · \"charm\" · 10 min · Verliest zijn vrije wil, gehoorzaamt en bewondert de werpende wever"
    }
   },
   {
    "id": "lyrisme-2-3",
    "niveau": 2,
    "nom": {
     "fr": "Extinction vocale",
     "en": "Loss of voice",
     "nl": "Stemverlies"
    },
    "detail": {
     "fr": "Cible 10m visible · \"mute\" · 10 min · Incapable de parler",
     "en": "Target within 10 m visible · \"mute\" · 10 min · Unable to speak",
     "nl": "Doelwit op 10 m zichtbaar · \"mute\" · 10 min · Kan niet spreken"
    }
   },
   {
    "id": "lyrisme-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Voix de Malène",
     "en": "Voice of Malène",
     "nl": "Stem van Malène"
    },
    "detail": {
     "fr": "Cibles désignées sont 10 personnes max · 20m visible · \"voice of Malene\" · Tant que chant/musique · Groupe immunisé aux sorts de masse",
     "en": "The designated targets are 10 people at most · 20 m visible · \"voice of Malene\" · While the song or music lasts · The group is immune to mass spells",
     "nl": "De aangewezen doelwitten zijn hoogstens 10 personen · 20 m zichtbaar · \"voice of Malene\" · Zolang de zang of muziek duurt · De groep is immuun voor massaspreuken"
    }
   },
   {
    "id": "lyrisme-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Vibrations",
     "en": "Vibrations",
     "nl": "Trillingen"
    },
    "detail": {
     "fr": "Porte/structure · \"vibrations\" · Instantané · Chant 5 min + projectile = perte 50% PV structure. Si touche personne : Coma",
     "en": "Door or structure · \"vibrations\" · Immediate · 5 min of song + a projectile = 50% loss of the structure's points. If it touches a person: Coma",
     "nl": "Deur of structuur · \"vibrations\" · Onmiddellijk · 5 min zang + een projectiel = 50% verlies van de structuurpunten. Raakt het iemand: Coma"
    }
   },
   {
    "id": "lyrisme-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Mass dance",
     "en": "Mass dance",
     "nl": "Mass dance"
    },
    "detail": {
     "fr": "Sort · 10m devant soi · \"mass dance\" · 1 min · Tous font tout en dansant",
     "en": "Spell · 10 m in front of you · \"mass dance\" · 1 min · Everyone does everything while dancing",
     "nl": "Spreuk · 10 m voor je · \"mass dance\" · 1 min · Iedereen doet alles al dansend"
    }
   },
   {
    "id": "lyrisme-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Mass mute",
     "en": "Mass mute",
     "nl": "Mass mute"
    },
    "detail": {
     "fr": "Sort · 10m devant soi · \"mass mute\" · 10 min · Tous incapables de parler",
     "en": "Spell · 10 m in front of you · \"mass mute\" · 10 min · Nobody is able to speak",
     "nl": "Spreuk · 10 m voor je · \"mass mute\" · 10 min · Niemand kan nog spreken"
    }
   }
  ],
  "rituels": [
   {
    "id": "lyrisme-r1",
    "alerte": true,
    "nom": {
     "fr": "La chanson de Roland",
     "en": "The song of Roland",
     "nl": "Het lied van Roeland"
    },
    "detail": {
     "fr": "Utilité : Participants invoquent leurs armes/armures (même si scénario ne le prévoit pas ou que les PJ sont prisonniers) — Invocation : 3 minutes maximum (uniquement avant un champ de bataille ou avant un affrontement ou avant de se libérer) — TO : Équipement doit exister TO et être stocké facilement quelque part sur le terrain de jeu, il vous sera apporté par les Orgas ou Argousins. — Coût : 1 Foi/personne équipée de son matériel personnel",
     "en": "Use : participants summon their weapons and armour (even if the scenario does not provide for it or the PCs are imprisoned) — Summoning: 3 minutes at most (only before a battle, before a confrontation or before breaking free) — TO : the equipment must exist TO and be easy to store somewhere on the game site; the Orgas or Argousines will bring it to you. — Cost : 1 Faith per person equipped with their own gear",
     "nl": "Nut : de deelnemers roepen hun wapens en pantsers op (ook als het scenario dat niet voorziet of als de PJ gevangen zitten) — Oproeping: hoogstens 3 minuten (enkel vóór een veldslag, vóór een confrontatie of vóór een ontsnapping) — TO : de uitrusting moet TO bestaan en ergens op het speelterrein gemakkelijk opgeborgen zijn; de Orgas of Argousines brengen ze naar je toe. — Kostprijs : 1 Geloof per persoon die met eigen materiaal uitgerust wordt"
    }
   },
   {
    "id": "lyrisme-r2",
    "alerte": false,
    "nom": {
     "fr": "Cacophonie infernale",
     "en": "Infernal cacophony",
     "nl": "Helse kakofonie"
    },
    "detail": {
     "fr": "Utilité : Force les personnes dans le rituel (effet sur 15m maximum) à répondre la vérité à maximum 3 questions (vérité obligatoire) — Prérequis : Interrogé présent au rituel dans les 15m du cercle de rituel — Coût : 1 Foi/personne + 1 Foi/3 questions",
     "en": "Use : forces the people within the ritual (effective up to 15 m) to answer up to 3 questions truthfully (the truth is compulsory) — Prerequisites : the person questioned is present at the ritual, within 15 m of the ritual circle — Cost : 1 Faith per person + 1 Faith per 3 questions",
     "nl": "Nut : dwingt de personen in het ritueel (werking tot op 15 m) om op hoogstens 3 vragen de waarheid te antwoorden (de waarheid is verplicht) — Vereisten : de ondervraagde is bij het ritueel aanwezig, binnen 15 m van de rituele cirkel — Kostprijs : 1 Geloof per persoon + 1 Geloof per 3 vragen"
    }
   },
   {
    "id": "lyrisme-r3",
    "alerte": false,
    "nom": {
     "fr": "Trompettes de l'apocalypse",
     "en": "Trumpets of the apocalypse",
     "nl": "Trompetten van de apocalyps"
    },
    "detail": {
     "fr": "Utilité : La cible doit être le Porteur bannière d’une faction, il peut taper 3 fois \"crush\" et 3 fois « enchanted ». — Invocation : 3 minutes maximum (uniquement en champ de bataille) — Fin : Si le Porteur lâche bannière de la faction (cela peut être de n’importe quelle faction) ou à épuiser ses 3 crush et 3 enchanted. — Durée : le temps du combat — Coût : 9 Foi",
     "en": "Use : the target must be the Standard-Bearer of a faction; they may strike 3 times at \"crush\" and 3 times at \"enchanted\". — Summoning: 3 minutes at most (on the battlefield only) — End : if the Bearer lets go of the faction's standard (it may be any faction's) or once their 3 crush and 3 enchanted are used up. — Duration : for the length of the fight — Cost : 9 Faith",
     "nl": "Nut : het doelwit moet de Vaandeldrager van een factie zijn; hij mag 3 keer met \"crush\" en 3 keer met \"enchanted\" slaan. — Oproeping: hoogstens 3 minuten (enkel op het slagveld) — Einde : als de Drager het vaandel van de factie loslaat (het mag om het even welke factie zijn) of als zijn 3 crush en 3 enchanted op zijn. — Duur : zolang het gevecht duurt — Kostprijs : 9 Geloof"
    }
   },
   {
    "id": "lyrisme-r4",
    "alerte": false,
    "nom": {
     "fr": "La balade du troubadour",
     "en": "The troubadour's ballad",
     "nl": "De ballade van de troubadour"
    },
    "detail": {
     "fr": "Utilité : Triple enchantement artiste (max 3 objets, armes et/ou armures. Enchantements différents possibles) — Invocation : 3 minutes maximum sur champ de bataille ou 15 minutes en dehors. — Amélioration : 2 enchanteurs = 6 objets, armes et/ou armures à enchanter — Durée : Si le(s) ritualiste(s) est(sont) tué(s) = annulation de l’enchantement ou 1h maximum d’effet — Coût : 5 Foi/objet, arme et/ou armure",
     "en": "Use : threefold enchantment by the artist (3 objects at most, weapons and/or armour; different enchantments are possible) — Summoning: 3 minutes at most on the battlefield or 15 minutes elsewhere. — Improvement : 2 enchanters = 6 objects, weapons and/or pieces of armour to enchant — Duration : if the ritualist or ritualists are killed, the enchantment is cancelled, or lasts 1 hour at most — Cost : 5 Faith per object, weapon and/or piece of armour",
     "nl": "Nut : drievoudige betovering door de kunstenaar (hoogstens 3 voorwerpen, wapens en/of pantsers; verschillende betoveringen zijn mogelijk) — Oproeping: hoogstens 3 minuten op het slagveld of 15 minuten daarbuiten. — Verbetering : 2 betoveraars = 6 voorwerpen, wapens en/of pantsers om te betoveren — Duur : wordt of worden de ritualist(en) gedood, dan vervalt de betovering, of duurt ze hoogstens 1 uur — Kostprijs : 5 Geloof per voorwerp, wapen en/of pantser"
    }
   },
   {
    "id": "lyrisme-r5",
    "alerte": false,
    "nom": {
     "fr": "Résistance lyrique",
     "en": "Lyrical resistance",
     "nl": "Lyrische weerstand"
    },
    "detail": {
     "fr": "Utilité : la cible résiste à friend, charme, glue, mass glue, danse, mass danse — Invocation : 3 minutes maximum sur champ de bataille ou 15 minutes en dehors. — Durée : jusqu’à la fin d’un combat ou 1h — Coût : 2 Foi/participant",
     "en": "Use : the target resists friend, charm, glue, mass glue, dance and mass dance — Summoning: 3 minutes at most on the battlefield or 15 minutes elsewhere. — Duration : until the end of a fight, or 1 hour — Cost : 2 Faith per participant",
     "nl": "Nut : het doelwit weerstaat aan friend, charme, glue, mass glue, dance en mass dance — Oproeping: hoogstens 3 minuten op het slagveld of 15 minuten daarbuiten. — Duur : tot het einde van een gevecht of 1 uur — Kostprijs : 2 Geloof per deelnemer"
    }
   }
  ]
 },
 {
  "id": "alchimie",
  "nom": {
   "fr": "Alchimie",
   "en": "Alchemy",
   "nl": "Alchemie"
  },
  "titre": {
   "fr": "Alchimie",
   "en": "Alchemy",
   "nl": "Alchemie"
  },
  "opposition": [
   "chamanisme",
   "lyrisme",
   "mecanarcanum",
   "pactes"
  ],
  "sorts": [
   {
    "id": "alchimie-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Immunité aux poisons",
     "en": "Immunity to poisons",
     "nl": "Immuniteit voor vergiften"
    },
    "detail": {
     "fr": "Cible touchée · \"resist\" · Jusqu'au prochain repas/combat · (Identique Arcanes)",
     "en": "Target touched · \"resist\" · Until the next meal or fight · (Same as Arcana)",
     "nl": "Aangeraakt doelwit · \"resist\" · Tot de volgende maaltijd of het volgende gevecht · (Gelijk aan Arcanen)"
    }
   },
   {
    "id": "alchimie-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Aveuglement",
     "en": "Blinding",
     "nl": "Verblinding"
    },
    "detail": {
     "fr": "Sort ou arme touchée · 10m visible · \"flash\" · 3 min · (Identique Élémentalisme)",
     "en": "Spell or weapon touched · 10 m visible · \"flash\" · 3 min · (Same as Elementalism)",
     "nl": "Aangeraakte spreuk of wapen · 10 m zichtbaar · \"flash\" · 3 min · (Gelijk aan Elementalisme)"
    }
   },
   {
    "id": "alchimie-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Dissimulation de la matière",
     "en": "Concealment of matter",
     "nl": "Verhulling van de materie"
    },
    "detail": {
     "fr": "Objet/surface 10m · \"dissimulation\" · 10 min · Pancarte \"non-visible\" (prévenir Argousin)",
     "en": "Object or surface within 10 m · \"dissimulation\" · 10 min · A \"not visible\" sign (tell the Argousin)",
     "nl": "Voorwerp of oppervlak op 10 m · \"dissimulation\" · 10 min · Bordje \"niet zichtbaar\" (verwittig de Argousine)"
    }
   },
   {
    "id": "alchimie-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Transmutation",
     "en": "Transmutation",
     "nl": "Transmutatie"
    },
    "detail": {
     "fr": "Personne/objet/surface 10m · \"flesh or stone transmutation\" · 10 min · Chair↔pierre. Statue figée, protégée de tout, ne peut mourir",
     "en": "Person, object or surface within 10 m · \"flesh or stone transmutation\" · 10 min · Flesh ↔ stone. A frozen statue, protected from everything, cannot die",
     "nl": "Persoon, voorwerp of oppervlak op 10 m · \"flesh or stone transmutation\" · 10 min · Vlees ↔ steen. Verstijfd standbeeld, overal tegen beschermd, kan niet sterven"
    }
   }
  ],
  "rituels": [
   {
    "id": "alchimie-r1",
    "alerte": false,
    "nom": {
     "fr": "Transmutation des matières inertes",
     "en": "Transmutation of inert matter",
     "nl": "Transmutatie van de dode materie"
    },
    "detail": {
     "fr": "Utilité : Transforme 50 matières possédées et de base en 50 autres (pas en monnaie par contre) — Prérequis : la validation devra se faire chez le Notaire à condition qu’il travaille et ait un espace dédié ou à la Boutique Orga (si présente) — Exemple : 50 bois → 50 pierres (vous pouvez recevoir le résultat sous forme de papier récapitulatif) — Coût : 20 Foi/transformation – Une seule fois par événement",
     "en": "Use : turns 50 basic resources you own into 50 others (but not into currency) — Prerequisite: validation must take place at the Notary, provided they are working and have a room of their own, or at the Orga Shop (if there is one) — Example : 50 wood → 50 stone (you may receive the result as a summary sheet) — Cost : 20 Faith per conversion - once per event only",
     "nl": "Nut : zet 50 gewone grondstoffen die je bezit om in 50 andere (niet in geld) — Vereiste: de bekrachtiging gebeurt bij de Notaris, op voorwaarde dat hij werkt en over een eigen ruimte beschikt, of in de Orga-winkel (als die er is) — Voorbeeld : 50 hout → 50 steen (je mag het resultaat als een overzichtsblad ontvangen) — Kostprijs : 20 Geloof per omzetting - slechts één keer per evenement"
    }
   },
   {
    "id": "alchimie-r2",
    "alerte": true,
    "nom": {
     "fr": "Inspiration alchimique",
     "en": "Alchemical inspiration",
     "nl": "Alchemistische ingeving"
    },
    "detail": {
     "fr": "Utilité : Crée 1 nouvelle formule alchimique en utilisant de minimum 3 ressources — Prérequis : Cela doit se faire dans un labo d’Alchimiste et le nom produits doit être fourni aux Orgas ou Argousin-es avant le rituel pour validation (obligatoire) — Effet : sera déterminé par les orgas en jeu ou après le jeu (Time-out) — Coût : 5 Foi/ 1 ressource utilisée",
     "en": "Use : creates 1 new alchemical formula using at least 3 resources — Prerequisites : this must be done in an Alchemist's laboratory and the name of the products must be given to the Orgas or Argousines before the ritual for validation (compulsory) — Effect: will be settled by the orgas in play or afterwards (Time-out) — Cost : 5 Faith per resource used",
     "nl": "Nut : maakt 1 nieuwe alchemistische formule met minstens 3 grondstoffen — Vereisten : dit moet in het labo van een Alchemist gebeuren en de naam van de producten moet vóór het ritueel aan de Orgas of Argousines gegeven worden ter bekrachtiging (verplicht) — Effect: wordt door de orgas bepaald, in het spel of erna (Time-out) — Kostprijs : 5 Geloof per gebruikte grondstof"
    }
   },
   {
    "id": "alchimie-r3",
    "alerte": false,
    "nom": {
     "fr": "Brumes empoisonnées",
     "en": "Poisoned mists",
     "nl": "Vergiftigde nevels"
    },
    "detail": {
     "fr": "Utilité : Rituel sur une zone de 30m² = maladies bénignes et non contagieuses. Cela provoque vomissements, tremblements et spasmes. — Invocation : 3 minutes maximum (uniquement sur champs de bataille). — Immunité : médecins et spécialistes, initiés, masques/essuis mouillés sur visages — Effet : Combat impossible dans la zone pendant une durée de 15 minutes. Il faut rassembler chaque camp à l’opposé l’un de l’autre et de la zone de combat pour éviter les effets. — Coût : 15 Foi/zone infectée",
     "en": "Use : a ritual over a 30 m² area = mild, non-contagious diseases. It brings on vomiting, trembling and spasms. — Summoning: 3 minutes at most (on battlefields only). — Immunity : physicians and specialists, initiates, wet masks or cloths over the face — Effect : fighting is impossible in the zone for 15 minutes. Each side must gather opposite the other and outside the combat zone to escape the effects. — Cost : 15 Faith per infected zone",
     "nl": "Nut : ritueel op een zone van 30 m² = goedaardige, niet-besmettelijke ziekten. Dat veroorzaakt braken, beven en spasmen. — Oproeping: hoogstens 3 minuten (enkel op het slagveld). — Immuniteit : artsen en deskundigen, ingewijden, natte maskers of doeken voor het gezicht — Effect : gevechten zijn 15 minuten lang onmogelijk in de zone. Elk kamp moet zich tegenover het andere en buiten de gevechtszone verzamelen om de effecten te ontlopen. — Kostprijs : 15 Geloof per besmette zone"
    }
   },
   {
    "id": "alchimie-r4",
    "alerte": true,
    "nom": {
     "fr": "Fabrication d'amalgame",
     "en": "Making an amalgam",
     "nl": "Vervaardiging van amalgaam"
    },
    "detail": {
     "fr": "Utilité : Transforme volontaire en 1 amalgame temporaire (2 PV/loc, écharpe rouge, toutes armes) — Immunités : Through, crush, paf — Améliorations : — - Régénération (1 sablier) : +3 Foi — - Peau armurée : +2 Foi/point protection (max 4) — Effet : l’amalgame tape normalement ainsi qu’à toxic, à rust et paf pendant 30 min. Il doit être détruit (« grace » ou « dead ») pour que le volontaire se transforme en esprit et quitte cet état. — Coût base : 10 Foi + améliorations & accord Orga (aval obligatoire)",
     "en": "Use : turns a volunteer into 1 temporary amalgam (2 HP per loc., red sash, all weapons) — Immunities : Through, crush, paf — Improvements : — - Regeneration (1 hourglass): +3 Faith — - Armoured skin: +2 Faith per point of protection (4 max) — Effect: the amalgam strikes normally and also at toxic, rust and paf, for 30 min. It must be destroyed (\"grace\" or \"dead\") for the volunteer to turn into a spirit and leave that state. — Base cost : 10 Faith + the improvements, and the Orga's agreement (compulsory)",
     "nl": "Nut : verandert een vrijwilliger in 1 tijdelijk amalgaam (2 HP per lok., rode sjerp, alle wapens) — Immuniteiten : Through, crush, paf — Verbeteringen : — - Regeneratie (1 zandloper): +3 Geloof — - Gepantserde huid: +2 Geloof per beschermingspunt (max. 4) — Effect: het amalgaam slaat gewoon, en ook met toxic, rust en paf, gedurende 30 min. Het moet vernietigd worden (\"grace\" of \"dead\") opdat de vrijwilliger in een geest verandert en die toestand verlaat. — Basisprijs : 10 Geloof + de verbeteringen, en akkoord van de Orga (verplicht)"
    }
   },
   {
    "id": "alchimie-r5",
    "alerte": false,
    "nom": {
     "fr": "Protection contre la mort et les ténèbres",
     "en": "Protection against death and darkness",
     "nl": "Bescherming tegen de dood en de duisternis"
    },
    "detail": {
     "fr": "Utilité : Protège contre les sorts nécromancie + ténèbres — Durée : jusqu’à la fin du combat ou 1h — Coût : 4 Foi/participant",
     "en": "Use : protects against the spells of necromancy and darkness — Duration : until the end of the fight, or 1 hour — Cost : 4 Faith per participant",
     "nl": "Nut : beschermt tegen de spreuken van necromantie en duisternis — Duur : tot het einde van het gevecht of 1 uur — Kostprijs : 4 Geloof per deelnemer"
    }
   }
  ]
 },
 {
  "id": "tenebres",
  "nom": {
   "fr": "Ténèbres",
   "en": "Darkness",
   "nl": "Duisternis"
  },
  "titre": {
   "fr": "Ténèbres",
   "en": "Darkness",
   "nl": "Duisternis"
  },
  "opposition": [
   "arcanes",
   "chamanisme",
   "lyrisme",
   "maldou",
   "mecanarcanum",
   "pactes"
  ],
  "sorts": [
   {
    "id": "tenebres-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Sortilège des ténèbres mineur",
     "en": "Minor spell of darkness",
     "nl": "Kleine spreuk van de duisternis"
    },
    "detail": {
     "fr": "Cible ou arme touchée · \"darkness prevails : blind!\" · 1 min · Cécité et -1 PV en dégât imparable. Ou sur arme : 3 coups \"blind\"",
     "en": "Target or weapon touched · \"darkness prevails: blind!\" · 1 min · Blindness and -1 HP of unparriable damage. Or on a weapon: 3 \"blind\" blows",
     "nl": "Aangeraakt doelwit of wapen · \"darkness prevails: blind!\" · 1 min · Blindheid en -1 HP onafweerbare schade. Of op een wapen: 3 slagen \"blind\""
    }
   },
   {
    "id": "tenebres-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Malédiction des ombres",
     "en": "Curse of shadows",
     "nl": "Vloek van de schaduwen"
    },
    "detail": {
     "fr": "Cible désignée 10m · \"darkness is delivrance\" · 1h · Sensibilité à la lumière pour la cible (1 poupée chamane en consommable)",
     "en": "Target designated within 10 m · \"darkness is delivrance\" · 1 hour · The target becomes sensitive to light (1 shaman doll, consumable)",
     "nl": "Aangewezen doelwit op 10 m · \"darkness is delivrance\" · 1 uur · Het doelwit wordt lichtgevoelig (1 sjamanenpop, verbruikbaar)"
    }
   },
   {
    "id": "tenebres-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Sommeil noir",
     "en": "Black sleep",
     "nl": "Zwarte slaap"
    },
    "detail": {
     "fr": "Personne touchée · \"dreams are veiled : Sleep!\" · 10 min · Sommeil + cauchemars",
     "en": "Person touched · \"dreams are veiled: Sleep!\" · 10 min · Sleep + nightmares",
     "nl": "Aangeraakte persoon · \"dreams are veiled: Sleep!\" · 10 min · Slaap + nachtmerries"
    }
   },
   {
    "id": "tenebres-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Doigt des ténèbres",
     "en": "Finger of darkness",
     "nl": "Vinger van de duisternis"
    },
    "detail": {
     "fr": "3 personnes désignées 10m · \"You, you, you… darkness finger!\" · Instantané · 3 cibles subissent -1 PV/loc",
     "en": "3 people designated within 10 m · \"You, you, you… darkness finger!\" · Immediate · The 3 targets suffer -1 HP per loc.",
     "nl": "3 aangewezen personen op 10 m · \"You, you, you… darkness finger!\" · Onmiddellijk · De 3 doelwitten ondergaan -1 HP per lok."
    }
   },
   {
    "id": "tenebres-2-3",
    "niveau": 2,
    "nom": {
     "fr": "Toucher des abysses",
     "en": "Touch of the abysses",
     "nl": "Aanraking van de afgronden"
    },
    "detail": {
     "fr": "Arme touchée · \"abyss\" à la frappe · 1h · L’Arme attaque la santé mentale pour 3 touches. « Abyss » ne vous enlève qu’un seul point d’abîme par touche.",
     "en": "Weapon touched · \"abyss\" on striking · 1 hour · The weapon attacks mental health, for 3 hits. \" Abyss \" takes only one abyss point per hit.",
     "nl": "Aangeraakt wapen · \"abyss\" bij de slag · 1 uur · Het wapen valt de geestelijke gezondheid aan, gedurende 3 treffers. \" Abyss \" neemt je slechts één krankzinnigheidspunt per treffer af."
    }
   },
   {
    "id": "tenebres-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Mass blind",
     "en": "Mass blind",
     "nl": "Mass blind"
    },
    "detail": {
     "fr": "Cibles dans zone de 5m · \"mass blind\" · 1 min · Visibilité réduite (pas de combat) et -1 PV en dégât imparable",
     "en": "Targets within a 5 m area · \"mass blind\" · 1 min · Reduced sight (no fighting) and -1 HP of unparriable damage",
     "nl": "Doelwitten in een zone van 5 m · \"mass blind\" · 1 min · Verminderd zicht (geen gevecht) en -1 HP onafweerbare schade"
    }
   },
   {
    "id": "tenebres-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Malédiction des ténèbres",
     "en": "Curse of darkness",
     "nl": "Vloek van de duisternis"
    },
    "detail": {
     "fr": "Cible · \"darkness devour\" · 9 min · -1 PV/loc toutes les 3 min. Guérison magique nécessaire sinon mort (1 poupée vaudou en consommable)",
     "en": "Target · \"darkness devour\" · 9 min · -1 HP per loc. every 3 min. Magical healing needed, otherwise death (1 voodoo doll, consumable)",
     "nl": "Doelwit · \"darkness devour\" · 9 min · -1 HP per lok. om de 3 min. Magische genezing nodig, anders de dood (1 voodoopop, verbruikbaar)"
    }
   },
   {
    "id": "tenebres-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Fléau des ténèbres",
     "en": "Scourge of darkness",
     "nl": "Plaag van de duisternis"
    },
    "detail": {
     "fr": "Cible volontaire · \"become darkness\" · 1h · Transforme la cible pdt 1h en créature des ténèbres (tulle noir, visible si la cible perd 2 points d’abîme) et elle tape à « abyss ». Cette créature est sensible aux attaques d’Argent et Holy.",
     "en": "Willing target · \"become darkness\" · 1 hour · Turns the target into a creature of darkness for 1 hour (black tulle, visible once the target loses 2 abyss points) and it strikes at \"abyss\". This creature is susceptible to Silver and Holy attacks.",
     "nl": "Vrijwillig doelwit · \"become darkness\" · 1 uur · Verandert het doelwit 1 uur lang in een wezen van de duisternis (zwarte tule, zichtbaar zodra het doelwit 2 krankzinnigheidspunten verliest) en het slaat met \"abyss\". Dat wezen is gevoelig voor aanvallen met Zilver en Holy."
    }
   },
   {
    "id": "tenebres-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Appel d'une fée",
     "en": "Call of a fae",
     "nl": "Roep van een fee"
    },
    "detail": {
     "fr": "Cible volontaire · \"fae calls!\" · 1h · Invoque 1 fée maléfique attaquante (prévenir Argousin-e ou Orga). Le lanceur est épuisé le temps de la convocation de la Fée et ne peut plus rien faire. La Fée (tulle noir) est libre d’attaquer ou persécuté les ennemis du lanceur.",
     "en": "Willing target · \"fae calls!\" · 1 hour · Summons 1 attacking malevolent fae (tell the Argousine or the Orga). The caster is exhausted for as long as the Fae is summoned and can do nothing more. The Fae (black tulle) is free to attack or harry the caster's enemies.",
     "nl": "Vrijwillig doelwit · \"fae calls!\" · 1 uur · Roept 1 aanvallende kwaadaardige fee op (verwittig de Argousine of de Orga). De werper is uitgeput zolang de Fee opgeroepen blijft en kan niets meer doen. De Fee (zwarte tule) mag vrij de vijanden van de werper aanvallen of vervolgen."
    }
   }
  ],
  "rituels": [
   {
    "id": "tenebres-r1",
    "alerte": true,
    "nom": {
     "fr": "Invocation de créatures des Ombres",
     "en": "Summoning creatures of the Shadows",
     "nl": "Oproeping van wezens uit de Schaduwen"
    },
    "detail": {
     "fr": "Utilité : 3 créatures spéciales des ombres (tulles vertes) obéissantes. — Faiblesse : Seulement sensibles à holy + mercury — Effet : Attaque toxic et blind. — Duration : 30 min. — Coût : 15 Foi (2 PV/loc) ou 30 Foi (3 PV/loc) — Note : dépend de la disponibilité des monstres et des vides scénaristiques. Si vous utilisez des membres de votre faction, ils redeviennent normaux après leur destruction en tant que créatures spéciales.",
     "en": "Use : 3 obedient special creatures of the shadows (green tulle). — Weakness : susceptible only to holy + mercury — Effect: They attack at toxic and blind. — Duration: 30 min. — Cost : 15 Faith (2 HP per loc.) or 30 Faith (3 HP per loc.) — Note: depends on how many monsters are free and on the gaps in the scenario. If you use members of your own faction, they return to normal once destroyed as special creatures.",
     "nl": "Nut : 3 gehoorzame bijzondere wezens van de schaduwen (groene tule). — Zwak punt : enkel gevoelig voor holy + mercury — Effect: Vallen aan met toxic en blind. — Duur: 30 min. — Kostprijs : 15 Geloof (2 HP per lok.) of 30 Geloof (3 HP per lok.) — Nota: hangt af van de beschikbaarheid van de monsters en van de gaten in het scenario. Gebruik je leden van je eigen factie, dan worden zij weer normaal nadat zij als bijzonder wezen vernietigd zijn."
    }
   },
   {
    "id": "tenebres-r2",
    "alerte": true,
    "nom": {
     "fr": "Voile de Ténèbres",
     "en": "Veil of Darkness",
     "nl": "Sluier van Duisternis"
    },
    "detail": {
     "fr": "Utilité : Invisibilité groupe 5m (tulles noires TO + signe désincarnation). Voyage aller rapide dans l’inframonde pour un déplacement vers une autre zone de jeu — Détection des invisibles par : Mystiques, Illuminé-es, Argousin-e + personnes ayant perdu au moins 2 points d’abîme sur 4. — Duration : pas plus de 15 min — Coût : 4 Foi/personne (15 min)",
     "en": "Use : invisibility for a group within 5 m (black tulle TO + the disembodiment sign). A swift outward journey through the Netherworld to move to another play area — Detection of the invisible by : Mystics, Enlightened, Argousines and people who have lost at least 2 of their 4 abyss points. — Duration: no more than 15 min — Cost : 4 Faith per person (15 min)",
     "nl": "Nut : onzichtbaarheid voor een groep binnen 5 m (zwarte tule TO + het gebaar van de ontlichaming). Snelle heenreis door de Sprookjeswereld om naar een andere speelzone te trekken — Opsporing van de onzichtbaren door : Mystici, Verlichten, Argousines en personen die minstens 2 van hun 4 krankzinnigheidspunten verloren hebben. — Duur: niet langer dan 15 min — Kostprijs : 4 Geloof per persoon (15 min)"
    }
   },
   {
    "id": "tenebres-r3",
    "alerte": false,
    "nom": {
     "fr": "Malheur des Ténèbres",
     "en": "Woe of the Darkness",
     "nl": "Onheil van de Duisternis"
    },
    "detail": {
     "fr": "Utilité : Banni possession de son corps pendant 15 min pour esprit faible (décérébré et déplacement inframonde et max 30 minutes si esprit possédant plus puissant) — Détection : Mystiques + Illuminés (questions). Victime voit les créatures paranormales — Effet : après les 15 ou 30 minutes, la personne est dépossédée et revient dans son corps — Coût : 10 Foi (15 min) ou 18 Foi (30 min) & obligation d ‘avoir été briefé sur le type de possession et ses effets sur le ou la PJ",
     "en": "Use : banishes possession of their body for 15 min in the case of a weak spirit (dazed, with movement through the Netherworld) and 30 minutes at most if the possessing spirit is stronger — Detection : Mystics + Enlightened (questions). The victim sees the paranormal creatures — Effect: after the 15 or 30 minutes, the person is dispossessed and returns to their body — Cost : 10 Faith (15 min) or 18 Faith (30 min), and you must have been briefed on the kind of possession and its effects on the PC",
     "nl": "Nut : verbant het bezit van zijn lichaam gedurende 15 min voor een zwakke geest (versuft, met verplaatsing door de Sprookjeswereld) en hoogstens 30 minuten als de bezittende geest machtiger is — Opsporing : Mystici + Verlichten (vragen). Het slachtoffer ziet de paranormale wezens — Effect: na de 15 of 30 minuten wordt de persoon van de bezetting verlost en keert zij naar haar lichaam terug — Kostprijs : 10 Geloof (15 min) of 18 Geloof (30 min), en je moet vooraf ingelicht zijn over het soort bezetenheid en de gevolgen daarvan voor de PJ"
    }
   },
   {
    "id": "tenebres-r4",
    "alerte": true,
    "nom": {
     "fr": "Pacte avec les Ombres",
     "en": "Pact with the Shadows",
     "nl": "Pact met de Schaduwen"
    },
    "detail": {
     "fr": "Utilité : Pouvoirs spéciaux (coups, info, communication morts, sorts ténèbres 1-2 gratuits) et touche “abyss”. — Prix : 1 part d'âme vendue = 1 séquelle (Argousin-e lance 1D20) et le ritualiste perd -2 points d’abîme. — Limite : Max 2×/événement — Effet : 1h — Coût : 20 Foi/personne pactisée",
     "en": "Use : special powers (blows, information, speaking with the dead, free darkness spells 1 and 2) and strikes at \"abyss\". — Price : 1 share of the soul sold = 1 after-effect (the Argousine rolls 1D20) and the ritualist loses 2 abyss points. — Limit : 2x per event at most — Effect: 1 hour — Cost : 20 Faith per person the pact is made with",
     "nl": "Nut : bijzondere machten (slagen, informatie, spreken met de doden, gratis spreuken duisternis 1 en 2) en slaat met \"abyss\". — Prijs : 1 verkocht deel van de ziel = 1 nawerking (de Argousine werpt 1D20) en de ritualist verliest 2 krankzinnigheidspunten. — Grens : hoogstens 2x per evenement — Effect: 1 uur — Kostprijs : 20 Geloof per persoon met wie een pact gesloten is"
    }
   },
   {
    "id": "tenebres-r5",
    "alerte": false,
    "nom": {
     "fr": "Énergie destructrice",
     "en": "Destructive energy",
     "nl": "Vernietigende energie"
    },
    "detail": {
     "fr": "Utilité : Détruit artéfact, créature spéciale, être divin-démoniaque ou banni entité (cercle rituel requis avec les participant-es qui se tiennent la main - le cercle est immunisé contre la créature à détruire ou bannir pendant le rituel) — Durée : 15 min sans interruption sinon annulé — Conséquence : Tous participants ont -1 point d’abîme (0-1 abîme = coma ou délire) à la fin du rituel. — Coût : 15 Foi/créature",
     "en": "Use : destroys an artefact, a special creature or a divine or demonic being, or banishes an entity (a ritual circle is required, with the participants holding hands; during the ritual the circle is immune to the creature to be destroyed or banished) — Duration : 15 min without interruption, otherwise it is cancelled — Consequence : every participant loses 1 abyss point (0-1 abyss = coma or delirium) at the end of the ritual. — Cost : 15 Faith per creature",
     "nl": "Nut : vernietigt een artefact, een bijzonder wezen of een goddelijk of demonisch wezen, of verbant een entiteit (een rituele cirkel is vereist, met deelnemers die elkaar bij de hand houden; de cirkel is tijdens het ritueel immuun voor het te vernietigen of te verbannen wezen) — Duur : 15 min zonder onderbreking, anders vervalt het — Gevolg : alle deelnemers verliezen 1 krankzinnigheidspunt (0-1 krankzinnigheid = coma of ijlen) op het einde van het ritueel. — Kostprijs : 15 Geloof per wezen"
    }
   }
  ]
 },
 {
  "id": "maldou",
  "nom": {
   "fr": "Maldou",
   "en": "Maldou",
   "nl": "Maldou"
  },
  "titre": {
   "fr": "Maldou",
   "en": "Maldou",
   "nl": "Maldou"
  },
  "opposition": [
   "lyrisme",
   "necromancie",
   "tenebres"
  ],
  "sorts": [
   {
    "id": "maldou-1-1",
    "niveau": 1,
    "nom": {
     "fr": "Vision des esprits",
     "en": "Sight of spirits",
     "nl": "Zicht op de geesten"
    },
    "detail": {
     "fr": "Sur soi dans les 10m autour · \"true sight » · 1 sablier ou 3 min · Voit esprits et fées (tulles noirs) ou autre créature (tulles rouges et verts)",
     "en": "On yourself, within 10 m around · \"true sight\" · 1 hourglass or 3 min · Sees spirits and fae (black tulle) or other creatures (red and green tulle)",
     "nl": "Op jezelf, binnen 10 m rondom · \"true sight\" · 1 zandloper of 3 min · Ziet geesten en feeën (zwarte tule) of andere wezens (rode en groene tule)"
    }
   },
   {
    "id": "maldou-1-2",
    "niveau": 1,
    "nom": {
     "fr": "Soin mineur de l'esprit",
     "en": "Minor healing of the spirit",
     "nl": "Kleine verzorging van de geest"
    },
    "detail": {
     "fr": "Cible folle · \"madness cure\" · Instantané · Redonne 2 points d'abîme à la cible",
     "en": "Mad target · \"madness cure\" · Immediate · Gives the target back 2 abyss points",
     "nl": "Waanzinnig doelwit · \"madness cure\" · Onmiddellijk · Geeft het doelwit 2 krankzinnigheidspunten terug"
    }
   },
   {
    "id": "maldou-2-1",
    "niveau": 2,
    "nom": {
     "fr": "Parler avec les esprits",
     "en": "Speaking with the spirits",
     "nl": "Spreken met de geesten"
    },
    "detail": {
     "fr": "Esprit ciblé 5m · \"talking spirit\" · 10 min · Esprit répond OUI/NON à vos 5 questions",
     "en": "Spirit targeted within 5 m · \"talking spirit\" · 10 min · The spirit answers YES or NO to your 5 questions",
     "nl": "Geviseerde geest op 5 m · \"talking spirit\" · 10 min · De geest antwoordt met JA of NEEN op je 5 vragen"
    }
   },
   {
    "id": "maldou-2-2",
    "niveau": 2,
    "nom": {
     "fr": "Soin majeur de l'esprit",
     "en": "Major healing of the spirit",
     "nl": "Grote verzorging van de geest"
    },
    "detail": {
     "fr": "Cible folle · \"loosing madness\" · Instantané · Redonne 4 points d'abîme à la cible",
     "en": "Mad target · \"loosing madness\" · Immediate · Gives the target back 4 abyss points",
     "nl": "Waanzinnig doelwit · \"loosing madness\" · Onmiddellijk · Geeft het doelwit 4 krankzinnigheidspunten terug"
    }
   },
   {
    "id": "maldou-3-1",
    "niveau": 3,
    "nom": {
     "fr": "Détruire 3 mort-vivant à distance",
     "en": "Destroying 3 undead at a distance",
     "nl": "Op afstand 3 ondoden vernietigen"
    },
    "detail": {
     "fr": "Cible à 10m ou 3 armes touchées · \"crush\" · Instantané · Donne à l’arme la faculté de taper 3 fois à crush ou à distance détruit 3 morts-vivants à l’annonce",
     "en": "Target within 10 m or 3 weapons touched · \"crush\" · Immediate · Gives the weapon the power to strike 3 times at crush, or destroys 3 undead at a distance on the call",
     "nl": "Doelwit op 10 m of 3 aangeraakte wapens · \"crush\" · Onmiddellijk · Geeft het wapen de kracht om 3 keer met crush te slaan, of vernietigt op afstand 3 ondoden bij de aankondiging"
    }
   },
   {
    "id": "maldou-3-2",
    "niveau": 3,
    "nom": {
     "fr": "Enfermement ou libération du Maelström",
     "en": "Imprisonment in or release from the Maelstrom",
     "nl": "Opsluiting in of bevrijding uit de Maalstroom"
    },
    "detail": {
     "fr": "Cible := esprit/ancêtre consentant · \"Maelström release\" or \"Maelström imprison\" · Instantané · Esprit/ancêtre rejoint Maelström ou en est libéré. Tisseurs/clercs 10m sacrifient pour une journée 10 pierres de vie supplémentaire pour ce sort.",
     "en": "Target: a consenting spirit or ancestor · \"Maelström release\" or \"Maelström imprison\" · Immediate · The spirit or ancestor joins the Maelstrom or is released from it. Weavers and clerics within 10 m sacrifice 10 extra life stones for a day for this spell.",
     "nl": "Doelwit: instemmende geest of voorouder · \"Maelström release\" of \"Maelström imprison\" · Onmiddellijk · De geest of voorouder voegt zich bij de Maalstroom of wordt eruit bevrijd. Wevers en geestelijken op 10 m offeren voor deze spreuk 10 extra levensstenen voor één dag."
    }
   },
   {
    "id": "maldou-4-1",
    "niveau": 4,
    "nom": {
     "fr": "Détruire 6 morts-vivants",
     "en": "Destroying 6 undead",
     "nl": "6 ondoden vernietigen"
    },
    "detail": {
     "fr": "Cible : 6 morts-vivants à 10m ou 6 armes touchées · \"crush\" · Instantané · Détruit 6 morts-vivants à distance ou permet à 6 armes de taper 3 fois crush",
     "en": "Target: 6 undead within 10 m or 6 weapons touched · \"crush\" · Immediate · Destroys 6 undead at a distance, or lets 6 weapons strike 3 times at crush",
     "nl": "Doelwit: 6 ondoden op 10 m of 6 aangeraakte wapens · \"crush\" · Onmiddellijk · Vernietigt 6 ondoden op afstand of laat 6 wapens 3 keer met crush slaan"
    }
   },
   {
    "id": "maldou-4-2",
    "niveau": 4,
    "nom": {
     "fr": "Armure des ancêtres",
     "en": "Armour of the ancestors",
     "nl": "Pantser van de voorouders"
    },
    "detail": {
     "fr": "Armure touchée · \"resist\" · 1h · Immunité aux sorts nécromantiques et aucune capture d'esprit possible 1 heure après votre mort",
     "en": "Armour touched · \"resist\" · 1 hour · Immunity to necromantic spells, and no capture of the spirit possible for 1 hour after your death",
     "nl": "Aangeraakt pantser · \"resist\" · 1 uur · Immuniteit voor necromantische spreuken en geen enkele geestvangst mogelijk tot 1 uur na je dood"
    }
   }
  ],
  "rituels": [
   {
    "id": "maldou-r1",
    "alerte": false,
    "nom": {
     "fr": "Créez une zone de régénération",
     "en": "Create a regeneration zone",
     "nl": "Maak een regeneratiezone"
    },
    "detail": {
     "fr": "Utilité : Zone régénère 1 PV/1 Foi dépensée (1 sablier/PV) — Invocation : 3 minutes maximum (en champ de bataille) et 15 minutes hors champ de bataille — Durée : 1 minute pour récupérer 1 point de vie/Foi dépensée — Coût : 1 Foi/point de vie régénération par personne",
     "en": "Use : the zone regenerates 1 HP per Faith spent (1 hourglass per HP) — Summoning: 3 minutes at most (on the battlefield) and 15 minutes off the battlefield — Duration : 1 minute to recover 1 health point per Faith spent — Cost : 1 Faith per health point regenerated per person",
     "nl": "Nut : de zone regenereert 1 HP per uitgegeven Geloof (1 zandloper per HP) — Oproeping: hoogstens 3 minuten (op het slagveld) en 15 minuten daarbuiten — Duur : 1 minuut om 1 levenspunt per uitgegeven Geloof terug te krijgen — Kostprijs : 1 Geloof per geregenereerd levenspunt per persoon"
    }
   },
   {
    "id": "maldou-r2",
    "alerte": false,
    "nom": {
     "fr": "Créez un pilier de vie temporaire",
     "en": "Create a temporary life pillar",
     "nl": "Maak een tijdelijke levenspilaar"
    },
    "detail": {
     "fr": "Utilité : Attire les esprits dans les 100m pour réincarnation (conditions négociables annulées) — Durée : 30 min ou jusqu’à la fin du combat — Effet : réincarnation en touchant l’objet devenu pilier de vie temporaire — Coût : 4 Foi/durée & un objet visible et touchable qui est considéré comme pilier de vie — Attention : Prêtres et Argousins peuvent mal réagir car vous leur voler leur boulot (bizarre ça)",
     "en": "Use : draws the spirits within 100 m for reincarnation (negotiable conditions are cancelled) — Duration : 30 min or until the end of the fight — Effect: reincarnation by touching the object that has become a temporary life pillar — Cost : 4 Faith per duration, and a visible, touchable object that counts as a life pillar — Warning : Priests and Argousines may take this badly, since you are doing them out of a job (odd, that)",
     "nl": "Nut : trekt de geesten binnen 100 m aan voor een reïncarnatie (onderhandelbare voorwaarden vervallen) — Duur : 30 min of tot het einde van het gevecht — Effect: reïncarnatie door het voorwerp aan te raken dat een tijdelijke levenspilaar geworden is — Kostprijs : 4 Geloof per duur, en een zichtbaar en aanraakbaar voorwerp dat als levenspilaar geldt — Opgelet : Priesters en Argousines kunnen slecht reageren, want je pikt hun werk in (vreemd, niet)"
    }
   },
   {
    "id": "maldou-r3",
    "alerte": true,
    "nom": {
     "fr": "Empêcher morts-vivants d'approcher",
     "en": "Keep the undead from approaching",
     "nl": "Beletten dat ondoden naderen"
    },
    "detail": {
     "fr": "Utilité : Barrière d’un rayon de 20m infranchissable autour du ritualiste pour morts-vivants / La barrière peut aussi s’appliquer à empêcher les Morts-vivants d’entrer dans un village de tentes ou un bâtiment, les morts-vivants sont repoussés par une barrière invisible (elle peut être représenté par un piquet avec un ruban vert). — Invocation : le ritualiste peut lui-même être un mort-vivant et avoir des acolytes morts-vivants, qui doivent le suivre dans un rayon de 20m pour ne pas être éjecté au-delà de la barrière effective. — Durée : 1h — Coût : 5 Foi/heure & prévenir Orga et Argousin présents pour prévenir les Morts-vivants",
     "en": "Use : an impassable barrier with a radius of 20 m around the ritualist, against the undead. The barrier can also be used to keep the Undead out of a tent village or a building: the undead are pushed back by an invisible barrier (It can be represented by a stake with a green ribbon). — Summoning: the ritualist may themselves be undead and may have undead followers, who must stay within 20 m of them so as not to be thrown beyond the working barrier. — Duration : 1 hour — Cost : 5 Faith per hour, and tell the Orga and Argousine present so that they can inform the Undead",
     "nl": "Nut : een ondoordringbare barrière met een straal van 20 m rond de ritualist, voor ondoden. De barrière kan ook dienen om te beletten dat Ondoden een tentendorp of een gebouw betreden: de ondoden worden door een onzichtbare barrière teruggeduwd (dit kan worden weergegeven door een paaltje met een groen lint). — Oproeping: de ritualist mag zelf een ondode zijn en ondode handlangers hebben, die hem binnen een straal van 20 m moeten volgen om niet voorbij de werkende barrière geworpen te worden. — Duur : 1 uur — Kostprijs : 5 Geloof per uur, en verwittig de aanwezige Orga en Argousine zodat zij de Ondoden inlichten"
    }
   },
   {
    "id": "maldou-r4",
    "alerte": true,
    "nom": {
     "fr": "Enlever corruption d'un pilier de vie",
     "en": "Remove the corruption from a life pillar",
     "nl": "Corruptie van een levenspilaar wegnemen"
    },
    "detail": {
     "fr": "Utilité : Purifie pilier corrompu selon son niveau de corruption (en parler avec un Orga ou Argousin pour avoir cette information) — Durée : 30 min (pas d'interruption) sinon vous recommencez tout le rituel — Effet : Instantané après rituel — Coût : 4 Foi/ niveau de corruption (maximum 3)",
     "en": "Use : purifies a corrupted pillar according to its level of corruption (talk to an Orga or Argousine to learn what it is) — Duration : 30 min (with no interruption), otherwise you start the whole ritual again — Effect : immediate once the ritual is done — Cost : 4 Faith per level of corruption (3 at most)",
     "nl": "Nut : zuivert een gecorrumpeerde pilaar naargelang de graad van corruptie (bespreek dat met een Orga of Argousine om die informatie te krijgen) — Duur : 30 min (zonder onderbreking), anders begin je het hele ritueel opnieuw — Effect : onmiddellijk na het ritueel — Kostprijs : 4 Geloof per corruptiegraad (hoogstens 3)"
    }
   },
   {
    "id": "maldou-r5",
    "alerte": true,
    "nom": {
     "fr": "Bannissement d'une créature puissante",
     "en": "Banishing a powerful creature",
     "nl": "Verbanning van een machtig wezen"
    },
    "detail": {
     "fr": "Utilité : Envoie créature puissante dans Maelström ou sur un autre plan - souvent celui dont elle vient (poupée chamane + goutte sang/élément cible & nom de la cible). Le cercle de rituel est infranchissable par la créature à bannir — Prérequis : 3 ritualistes qui forment un cercle pour bannir la créature puissante au centre, nom créature identifiée ou via recherche à la Bibliothèque (via le Bestiaire) — Durée : 30 min de rituel (il ne doit pas être interrompu sinon il faut recommencer) — Coût : 1 poupée chamanique + 10 Foi/créature bannie — Conséquence : Tous les ritualistes -2 abîme (0-1 abîme = coma ou délire) à la fin du rituel. — Note : Certaines créatures horrifiques résistent en appelant des fées ou d’autres créatures pour interrompre le rituel. Il faut protéger les ritualistes dans ce cas.",
     "en": "Use : sends a powerful creature into the Maelstrom or onto another plane, often the one it came from (shaman doll + a drop of the target's blood or an element of it, and the target's name). The creature to be banished cannot cross the ritual circle — Prerequisites : 3 ritualists forming a circle to banish the powerful creature in the middle; the creature's name is known or found through research at the Library (via the Bestiary) — Duration : 30 min of ritual (it must not be interrupted, or you start again) — Cost : 1 shaman doll + 10 Faith per creature banished — Consequence : every ritualist loses 2 abyss points (0-1 abyss = coma or delirium) at the end of the ritual. — Note : some horrific creatures resist by calling on fae or other creatures to interrupt the ritual. The ritualists must then be protected.",
     "nl": "Nut : stuurt een machtig wezen naar de Maalstroom of naar een ander plan, vaak dat waar het vandaan komt (sjamanenpop + een druppel bloed of een element van het doelwit, en de naam van het doelwit). Het te verbannen wezen kan de rituele cirkel niet doorbreken — Vereisten : 3 ritualisten die een cirkel vormen om het machtige wezen in het midden te verbannen; de naam van het wezen is gekend of via opzoeking in de Bibliotheek gevonden (via het Bestiarium) — Duur : 30 min ritueel (het mag niet onderbroken worden, anders begin je opnieuw) — Kostprijs : 1 sjamanenpop + 10 Geloof per verbannen wezen — Gevolg : alle ritualisten verliezen 2 krankzinnigheidspunten (0-1 krankzinnigheid = coma of ijlen) op het einde van het ritueel. — Nota : sommige afgrijselijke wezens weerstaan door feeën of andere wezens op te roepen om het ritueel te onderbreken. Dan moet je de ritualisten beschermen."
    }
   }
  ]
 }
];
