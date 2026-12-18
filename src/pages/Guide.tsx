import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useOrgaAccess } from "@/hooks/useOrgaAccess";
import { useTri } from "@/i18n/tri";
import { LienReglesDrive } from "@/components/MagieSelector";

type Text = [string, string, string];
const steps: { title: Text; paragraphs: Text[]; href?: string; action?: Text }[] = [
  {
    title: ["1. Créer son compte", "1. Create your account", "1. Maak je account aan"],
    paragraphs: [["Créez un compte avec votre adresse email et confirmez-le en suivant le message reçu. Connectez-vous ensuite. Pour reprendre une faction existante, utilisez l'adresse de contact indiquée sur sa fiche. Vos fiches et leur gestion ne sont pas publiques.", "Create an account with your email address and confirm it using the email you receive. Then sign in. To manage an existing faction, use the contact email on its sheet. Your sheets and their management are not public.", "Maak een account aan met je e-mailadres en bevestig het via de ontvangen e-mail. Meld je daarna aan. Gebruik voor een bestaande factie het contact-e-mailadres op het factieblad. Je bladen en het beheer ervan zijn niet openbaar."]],
    href: "/auth", action: ["Créer un compte / Se connecter", "Create an account / Sign in", "Account aanmaken / Aanmelden"],
  },
  {
    title: ["2. Créer sa faction", "2. Create your faction", "2. Maak je factie aan"],
    paragraphs: [
      ["Renseignez le nom, la propriété terrienne, un bâtiment spécial ou un navire, une description et le background de votre groupe. L'adresse de contact associe la faction à votre compte.", "Enter the name, land property, a special building or ship, a description and your group's background. The contact address links the faction to your account.", "Vul de naam, het grondbezit, een speciaal gebouw of schip, een beschrijving en de achtergrond van je groep in. Het contactadres koppelt de factie aan je account."],
      ["Choisissez exactement deux origines différentes : elles donnent une identité et des possibilités de jeu à votre groupe, mais aussi des prérequis, restrictions d'espèces et incompatibilités. Lisez leurs descriptions avant de les combiner. Vous pouvez choisir une seule Marque collective, optionnelle et soumise à l'accord de l'Orga. Pour une Marque secrète, décrivez votre idée ou indiquez que vous contacterez l'Orga.", "Choose exactly two different origins: they give your group an identity and opportunities in play, but also prerequisites, species restrictions and incompatibilities. Read the descriptions before combining them. You may choose one optional Collective Mark, subject to Orga approval. For a Secret Mark, describe your idea or state that you will contact the Orga.", "Kies precies twee verschillende oorsprongen: ze geven je groep een identiteit en spelmogelijkheden, maar ook vereisten, beperkingen voor soorten en onverenigbaarheden. Lees de beschrijvingen voordat je ze combineert. Je mag één optioneel collectief Merk kiezen, onder voorbehoud van goedkeuring door de Orga. Beschrijf bij een “Geheim merkteken” je idee of vermeld dat je contact opneemt met de Orga."]
    ], href: "/factions", action: ["Créer une faction", "Create a faction", "Een factie maken"],
  },
  {
    title: ["3. Créer son personnage et choisir sa faction", "3. Create your character and choose a faction", "3. Maak je personage en kies een factie"],
    paragraphs: [["Ouvrez la création de personnage, renseignez votre nom hors jeu et le nom du personnage en jeu, puis choisissez votre faction. Ses origines et sa Marque collective déterminent certaines possibilités et obligations de votre fiche. Pour découvrir le système, utilisez l'option spéciale sans faction : faites vos essais sans y associer votre groupe. Un essai ne remplace pas une fiche rattachée à votre faction et validée pour jouer.", "Open character creation, enter your out-of-game name and your character's in-game name, then choose your faction. Its origins and Collective Mark determine some options and requirements on your sheet. To explore the system, use the special option without a faction: try choices without linking your group. A test does not replace a sheet linked to your faction and approved for play.", "Open de personagecreatie, vul je naam buiten het spel en de naam van je personage in het spel in en kies je factie. De oorsprongen en het collectieve Merk bepalen sommige mogelijkheden en verplichtingen op je blad. Gebruik de speciale optie zonder factie om het systeem te verkennen: probeer keuzes uit zonder je groep te koppelen. Een test vervangt geen blad dat aan je factie gekoppeld en voor het spel goedgekeurd is."]],
    href: "/personnages", action: ["Créer un personnage", "Create a character", "Een personage maken"],
  },
  {
    title: ["4. Événements et apprentissages", "4. Events and learning", "4. Evenementen en leren"],
    paragraphs: [["Cochez uniquement les épisodes auxquels ce personnage a réellement participé. Le nombre d'événements et les apprentissages disponibles sont calculés automatiquement. Un épisode à venir ne compte pas comme déjà joué. Lors d'une évolution, ouvrez votre fiche existante, ajoutez les nouveaux événements disponibles et soumettez les changements pour validation.", "Tick only the episodes this character actually attended. The event count and available learning are calculated automatically. An upcoming episode does not count as already played. When evolving your character, open the existing sheet, add newly available events and submit the changes for validation.", "Vink alleen de episodes aan waaraan dit personage daadwerkelijk deelnam. Het aantal evenementen en de beschikbare leermogelijkheden worden automatisch berekend. Een toekomstig evenement telt niet als gespeeld. Open bij een evolutie je bestaande blad, voeg de nieuwe beschikbare evenementen toe en dien de wijzigingen ter goedkeuring in."]],
  },
  {
    title: ["5. Espèce et particularités", "5. Species and special traits", "5. Soort en bijzonderheden"],
    paragraphs: [
      ["Votre espèce fixe des aptitudes gratuites, des avantages, des interdits et des malus. Les compétences gratuites et leurs prérequis sont ajoutés automatiquement. Changer d'espèce remet les choix de compétences à zéro et ajoute les gratuités de la nouvelle espèce. Certaines espèces nécessitent l'accord de l'Orga.", "Your species determines free abilities, benefits, prohibitions and penalties. Free skills and their prerequisites are added automatically. Changing species clears your skill choices and adds the new species' free abilities. Some species require Orga approval.", "Je soort bepaalt gratis vaardigheden, voordelen, verboden en nadelen. Gratis vaardigheden en hun vereisten worden automatisch toegevoegd. Een andere soort kiezen wist je vaardigheidskeuzes en voegt de gratis vaardigheden van de nieuwe soort toe. Sommige soorten vereisen toestemming van de Orga."],
      ["Pour un Draconide, choisissez aussi une glande draconique et lisez son crachat, son annonce, sa résistance, sa sensibilité et ses limites. Les Draconides ont 2 PA naturels et ne peuvent porter aucune armure effective : toute armure portée est décorative. Les Vorélan-nes et Draconides ont une Marque individuelle imposée ; leurs restrictions particulières restent applicables.", "For Dragonfolk, also choose a draconic gland and read its spit, call, resistance, sensitivity and limits. Dragonfolk have 2 natural armour points and cannot wear effective armour: any armour worn is decorative. Vorélan-nes and Dragonfolk have a compulsory Individual Mark; their special restrictions still apply.", "Kies voor het Drakenvolk ook een drakenklier en lees het speeksel, de spelroep, de weerstand, de gevoeligheid en de beperkingen. Het Drakenvolk heeft 2 natuurlijke pantserpunten en mogen geen werkend pantser dragen: gedragen pantser is uitsluitend decoratief. Vorélan-nes en Het Drakenvolk heeft een verplicht individueel Merk; hun bijzondere beperkingen blijven gelden."]
    ],
  },
  {
    title: ["6. Origines et Marque individuelle", "6. Origins and Individual Mark", "6. Oorsprongen en individueel Merk"],
    paragraphs: [["Lisez les origines héritées de la faction avant de choisir vos compétences. Certaines imposent une compétence ou interdisent une voie. La Marque individuelle, lorsqu'elle est facultative, ouvre des possibilités particulières mais peut ajouter des contraintes. Si vous choisissez « Autre marque personnelle de destinée », décrivez votre projet ou indiquez que vous contacterez l'Orga. Les Marques demandent une validation préalable ; contactez l'Orga deux mois avant l'événement.", "Read the origins inherited from your faction before choosing skills. Some require a skill or prohibit a path. Where optional, an Individual Mark opens special possibilities but can add constraints. If you choose the “Other Personal Mark of Destiny” option, describe your idea or state that you will contact the Orga. Marks require prior approval; contact the Orga two months before the event.", "Lees de oorsprongen van je factie voordat je vaardigheden kiest. Sommige verplichten een vaardigheid of verbieden een pad. Een optioneel individueel Merk opent bijzondere mogelijkheden, maar kan extra beperkingen opleggen. Beschrijf bij de optie “Ander persoonlijk Merkteken van het Lot” je idee of vermeld dat je contact opneemt met de Orga. Merken vereisen voorafgaande goedkeuring; neem twee maanden voor het evenement contact op met de Orga."]],
  },
  {
    title: ["7. Compétences, prérequis et points", "7. Skills, prerequisites and points", "7. Vaardigheden, vereisten en punten"],
    paragraphs: [["Parcourez les catégories et cochez les compétences qui correspondent à votre projet : combat, protection, savoirs, métiers, catégorie Louche ou autres voies disponibles. Chaque compétence indique son effet, son coût et ses prérequis. Prenez les niveaux et compétences nécessaires avant les choix avancés. Les choix interdits ou incompatibles ne deviennent pas accessibles simplement parce qu'il reste des points. Surveillez le total disponible et le récapitulatif à droite : ces choix donnent accès à des actions, des possibilités de jeu et parfois des pouvoirs spéciaux.", "Browse the categories and tick the skills that suit your concept: combat, protection, knowledge, professions, the Shady category or other available paths. Each skill shows its effect, cost and prerequisites. Take the required levels and skills before advanced choices. Forbidden or incompatible choices do not become available simply because you have points left. Check the available total and the summary on the right: these choices unlock actions, opportunities in play and sometimes special powers.", "Bekijk de categorieën en vink vaardigheden aan die bij je concept passen: gevecht, bescherming, kennis, beroepen, de categorie Duister of andere beschikbare paden. Elke vaardigheid vermeldt het effect, de kost en de vereisten. Kies de nodige niveaus en vaardigheden vóór gevorderde keuzes. Verboden of onverenigbare keuzes worden niet beschikbaar omdat je nog punten over hebt. Controleer je beschikbare totaal en het overzicht rechts: je keuzes geven toegang tot handelingen, spelmogelijkheden en soms bijzondere krachten."]],
  },
  {
    title: ["8. Magie, sorts et ressources", "8. Magic, spells and resources", "8. Magie, spreuken en middelen"],
    paragraphs: [
      ["Si votre voie et vos compétences donnent accès à la magie, choisissez les sorts ou rituels proposés. Pour les Tisseurs, Clercs, Initiés et autres manipulateurs de la Magie, le coût d'achat de chaque sort dépend de son niveau :", "If your path and skills grant access to magic, choose the available spells or rituals. For Weavers, Clerics, Initiates and other magic users, the XP cost of each spell depends on its level:", "Als je pad en vaardigheden toegang geven tot magie, kies je de beschikbare spreuken of rituelen. Voor Wevers, Geestelijken, Ingewijden en andere magiegebruikers hangt de XP-kost van elke spreuk af van het niveau:"],
      ["Sortilèges et rituels sont deux pratiques distinctes. Les Tisseurs et les Clercs choisissent deux écoles de sortilèges (Arcanes est imposée aux Clercs comme première école), sans accès aux rituels. Les Ritualistes choisissent séparément deux écoles de rituels, identiques ou différentes. Le Guérisseur accède aux sorts de Guérison, l'Initié aux sorts et rituels d'Alchimie, le Cérémonialiste aux rituels d'Arcanes. Chaque sort et chaque rituel proposé est accompagné d'une courte note qui en rappelle l'annonce, la portée, la durée et l'effet. Trois rituels par école sont connus à la création, sans point de création ; en jeu, ils se paient en cartes Foi. Le nom court des écoles choisies apparaît dans les titres « Sortilèges » et « Rituels Magiques » de la fiche.", "Spells and rituals are two separate practices. Weavers and Clerics choose two spell schools (Arcana is imposed on Clerics as their first school), with no access to rituals. Ritualists separately choose two ritual schools, the same or different ones. The Healer has access to Healing spells, the Initiate to Alchemy spells and rituals, the Ceremonialist to Arcana rituals. Each spell and ritual on offer comes with a short note recalling its call, range, duration and effect. Three rituals per school are known at creation, at no creation-point cost; in play they are paid in Faith cards. The short name of the chosen schools appears in the “Spells” and “Magic Rituals” headings of the sheet.", "Spreuken en rituelen zijn twee aparte praktijken. Spreukwevers en Clerici kiezen twee spreukenscholen (Arcanen is voor Clerici verplicht als eerste school), zonder toegang tot rituelen. Ritualisten kiezen apart twee rituelenscholen, dezelfde of andere. De Genezer heeft toegang tot de spreuken van Genezing, de Ingewijde tot de spreuken en rituelen van Alchemie, de Ceremoniemeester tot de rituelen van Arcanen. Bij elke spreuk en elk ritueel staat een korte nota met de aankondiging, het bereik, de duur en het effect. Drie rituelen per school zijn gekend bij de creatie, zonder creatiepunten; in het spel betaal je ze met Geloofskaarten. De korte naam van de gekozen scholen verschijnt in de titels “Spreuken” en “Magische rituelen” van het blad."],
      ["1 sort de niveau 1 = 1 XP ; 1 sort de niveau 2 = 2 XP ; 1 sort de niveau 3 = 3 XP ; 1 sort de niveau 4 = 4 XP.", "1 level 1 spell = 1 XP; 1 level 2 spell = 2 XP; 1 level 3 spell = 3 XP; 1 level 4 spell = 4 XP.", "1 spreuk van niveau 1 = 1 XP; 1 spreuk van niveau 2 = 2 XP; 1 spreuk van niveau 3 = 3 XP; 1 spreuk van niveau 4 = 4 XP."],
      ["La progression se fait palier par palier : pour acheter un sort de niveau 2, il faut maîtriser au moins un sort de niveau 1 ; pour le niveau 3, au moins un sort de niveau 2 ; pour le niveau 4, au moins un sort de niveau 3. La sélection est limitée à quatre sorts par niveau, du niveau 1 au niveau 4. À la création, les sorts sont décomptés de vos points disponibles ; lors de l'évolution, les achats en XP sont soumis à validation.", "Progress one tier at a time: buying a level 2 spell requires at least one mastered level 1 spell; level 3 requires at least one level 2 spell; level 4 requires at least one level 3 spell. Selection is limited to four spells per level, from level 1 to level 4. At creation, spells count against your available points; during character advancement, XP purchases require approval.", "Je gaat stap voor stap naar een hoger niveau: om een spreuk van niveau 2 te kopen, moet je minstens één spreuk van niveau 1 beheersen; voor niveau 3 minstens één spreuk van niveau 2; voor niveau 4 minstens één spreuk van niveau 3. Je mag maximaal vier spreuken per niveau kiezen, van niveau 1 tot en met 4. Bij de creatie worden spreuken van je beschikbare punten afgetrokken; bij de evolutie moeten XP-aankopen worden goedgekeurd."],
      ["Le stock initial de Pierres de Vie que vous recevez et devez apporter en jeu est calculé ainsi : 10 Pierres de Vie + 2 Pierres de Vie par niveau de sort maîtrisé. Chaque palier maîtrisé compte une seule fois, quel que soit le nombre de sorts de ce niveau : maîtriser les niveaux 1 et 2 donne donc 14 Pierres de Vie. En Téphromancie, ces Pierres de Vie deviennent des Obsidiennes de la Mort.", "The initial stock of Life Stones you receive and must bring to play is calculated as follows: 10 Life Stones + 2 Life Stones per mastered spell level. Each mastered tier counts once, regardless of how many spells you know at that level: mastering levels 1 and 2 therefore gives 14 Life Stones. For Tephromancy, these Life Stones become Death Obsidians.", "De beginvoorraad Levensstenen die je ontvangt en naar het spel moet meebrengen, wordt als volgt berekend: 10 Levensstenen + 2 Levensstenen per beheerst spreukniveau. Elk beheerst niveau telt één keer, ongeacht het aantal spreuken van dat niveau: wie niveaus 1 en 2 beheerst, krijgt dus 14 Levensstenen. Bij Tefromantie worden deze Levensstenen Obsidianen van de Dood."],
      ["Vérifiez les ressources et les conséquences de vos choix dans le récapitulatif : PV, armure et ressources magiques. Une possibilité acquise plus tard en jeu ne signifie pas qu'elle est autorisée dès la création. Le reste du fonctionnement de la Magie est expliqué dans le livre des Règles de la Magie, des Rituels et des Enchantements : merci de le consulter.", "Check your resources and the consequences of your choices in the summary: life points, armour and magical resources. An option gained later in play is not necessarily allowed at creation. The rest of the magic system is explained in the Rules of Magic, Rituals and Enchantments book: please consult it.", "Controleer je middelen en de gevolgen van je keuzes in het overzicht: levenspunten, pantser en magische middelen. Een mogelijkheid die later in het spel verworven wordt, is niet automatisch toegestaan bij de creatie. De verdere werking van magie wordt uitgelegd in het regelboek Magie, Rituelen en Betoveringen: raadpleeg dit boek."]
    ],
  },
  {
    title: ["9. Vérifier, sauvegarder et envoyer les PDF", "9. Review, save and send your PDFs", "9. Controleer, bewaar en verstuur je pdf's"],
    paragraphs: [
      ["Relisez le récapitulatif, les restrictions, les détails de vos Marques et de votre glande éventuelle. Corrigez les noms et votre email, puis enregistrez et soumettez la fiche. Une soumission n'est pas encore une validation. Retrouvez vos fiches dans « Mes personnages » et votre faction dans « Mes factions » ; les gestionnaires et l'Orga peuvent contrôler et corriger les fiches liées.", "Review the summary, restrictions, Mark details and any chosen gland. Check names and your email, then save and submit the sheet. Submission is not approval. Find your sheets in My characters and your faction in My factions; faction managers and the Orga can review and correct linked sheets.", "Lees het overzicht, de beperkingen, de details van je Merken en je eventuele klier na. Controleer de namen en je e-mailadres, bewaar het blad en dien het in. Indienen is nog geen goedkeuring. Je vindt je bladen bij Mijn personages en je factie bij Mijn facties; factiebeheerders en de Orga kunnen gekoppelde bladen controleren en corrigeren."],
      ["Essentiel : conservez une copie du PDF de faction et du PDF de personnage, et envoyez-les au responsable de l'Organisation à l'adresse ci-dessous. Gardez une version à jour et imprimable pour le jeu, même si un envoi automatique a été annoncé.", "Essential: keep a copy of your faction PDF and character PDF, and send them to the Organisation's coordinator at the address below. Keep an up-to-date printable version for play, even if an automatic email was reported.", "Essentieel: bewaar een kopie van je factie-pdf en je personage-pdf en stuur ze naar de verantwoordelijke van de Organisatie op het onderstaande adres. Bewaar een actuele, afdrukbare versie voor het spel, ook wanneer een automatische verzending gemeld werd."]
    ],
  },
  {
    title: ["10. Check-in et gestion du fief", "10. Check-in and fief management", "10. Check-in en beheer van je leengoed"],
    paragraphs: [["Les ressources produites par votre bâtiment spécial se récupèrent à chaque événement, au check-in en jeu. Consultez les productions indiquées sur votre fiche de faction. Bientôt, les gestionnaires de faction (ROG) disposeront aussi d'un fichier en ligne pour gérer leur fief : cette possibilité est à venir et n'est pas encore disponible.", "Collect the resources produced by your special building at each event's in-game check-in. Check the production listed on your faction sheet. An online fief-management file for faction managers (ROG) is coming soon: this option is forthcoming and is not available yet.", "Haal de middelen die je speciale gebouw produceert op bij de check-in in het spel van elk evenement. Bekijk de productie op je factieblad. Binnenkort komt er ook een online beheersbestand voor het leengoed van factiebeheerders (ROG): deze mogelijkheid is aangekondigd maar nog niet beschikbaar."]],
  },
];

const orgaTitle: Text = [
  "11. Organisation et Orgas suppléants : fiches spéciales",
  "11. Organisation and Deputy Orgas: special sheets",
  "11. Organisatie en Plaatsvervangende Orga's: speciale bladen",
];

const orgaSections: { title: Text; paragraphs: Text[] }[] = [
  {
    title: ["Accéder au simulateur", "Open the simulator", "De simulator openen"],
    paragraphs: [[
      "Connectez-vous, ouvrez l'espace Organisation puis « Fiches spéciales ». Cette rubrique du guide et le simulateur sont réservés au compte Organisation et aux Orgas suppléants ; les visiteurs, joueurs et gestionnaires de faction n'y ont pas accès. Les fiches spéciales ne sont liées à aucune faction, ne demandent aucune validation, n'envoient aucun email et n'apparaissent pas dans « Mes personnages ».",
      "Sign in, open the Organisation area and then “Special sheets”. This guide section and the simulator are reserved for the Organisation account and Deputy Orgas; visitors, players and faction managers cannot access them. Special sheets are not linked to a faction, require no approval, send no email and do not appear in “My characters”.",
      "Meld je aan, open de Organisatie-ruimte en daarna “Speciale bladen”. Dit gidsdeel en de simulator zijn voorbehouden aan het Organisatie-account en Plaatsvervangende Orga's; bezoekers, spelers en factiebeheerders hebben er geen toegang toe. Speciale bladen zijn niet aan een factie gekoppeld, vereisen geen validatie, versturen geen e-mail en verschijnen niet bij “Mijn personages”.",
    ]],
  },
  {
    title: ["Créer et configurer une fiche", "Create and configure a sheet", "Een blad aanmaken en instellen"],
    paragraphs: [
      [
        "Choisissez « Nouvelle fiche spéciale », puis le type PJ, PPJ, PNJ ou Monstre et la langue de la fiche imprimée. Cette langue est indépendante de celle du site. Les noms Time-In et Time-Out sont facultatifs et la guilde ou faction est un texte libre : laissez les champs vides pour les compléter à la main après impression.",
        "Choose “New special sheet”, then the PC, PPC, NPC or Monster type and the language of the printed sheet. This language is independent of the site language. Time-In and Time-Out names are optional and the guild or faction is free text: leave fields empty to complete them by hand after printing.",
        "Kies “Nieuw speciaal blad”, daarna het type PJ, PPC, NPC of Monster en de taal van het afgedrukte blad. Deze taal is onafhankelijk van de taal van de site. Time-In- en Time-Out-namen zijn optioneel en het gilde of de factie is vrije tekst: laat velden leeg om ze na het afdrukken met de hand in te vullen.",
      ],
      [
        "Sélectionnez une espèce habituelle ou une espèce de l'Organisation. Ses compétences gratuites sont cochées automatiquement et tout reste modifiable ensuite. Les Kouklas peuvent être utilisées dans ce simulateur, tout en restant une espèce en construction dans la création des joueurs.",
        "Select a standard species or an Organisation species. Its free skills are ticked automatically and everything remains editable afterwards. Kouklas can be used in this simulator while remaining a species under construction in player creation.",
        "Kies een gewone soort of een soort van de Organisatie. Haar gratis vaardigheden worden automatisch aangevinkt en alles blijft daarna aanpasbaar. Kouklas kunnen in deze simulator worden gebruikt, maar blijven een soort in opbouw bij de creatie van spelers.",
      ],
    ],
  },
  {
    title: ["Créer une espèce de l'Organisation", "Create an Organisation species", "Een soort van de Organisatie aanmaken"],
    paragraphs: [
      [
        "Dans l'onglet « Espèces de l'Organisation », créez une espèce réutilisable avec ses noms et descriptions dans les trois langues, ses compétences gratuites et interdites, ses attaques spéciales, résistances et sensibilités, ainsi que ses valeurs de PV et de PA si nécessaire. Les sensibilités désignent les attaques et sorts qui blessent la créature.",
        "In the “Organisation species” tab, create a reusable species with its names and descriptions in all three languages, free and forbidden skills, special attacks, resistances and sensitivities, plus HP and AP values when needed. Sensitivities are the attacks and spells that wound the creature.",
        "Maak in het tabblad “Soorten van de Organisatie” een herbruikbare soort met namen en beschrijvingen in de drie talen, gratis en verboden vaardigheden, speciale aanvallen, weerstanden en gevoeligheden, en zo nodig HP- en AP-waarden. Gevoeligheden zijn de aanvallen en spreuken die het wezen verwonden.",
      ],
      [
        "Attaques, résistances et sensibilités se remplissent manuellement. Normalement, sauf exception, trois au maximum de chaque servent de repère indicatif : ce repère ne bloque jamais la fiche. Lors du choix d'une espèce, sa configuration est copiée dans la fiche ; modifier ensuite la bibliothèque ne réécrit pas les fiches déjà créées.",
        "Attacks, resistances and sensitivities are filled in manually. Normally, barring exceptions, a maximum of three of each serves as an indicative guide: it never blocks the sheet. Choosing a species copies its configuration into the sheet; later library changes do not rewrite sheets already created.",
        "Aanvallen, weerstanden en gevoeligheden vul je handmatig in. Normaal, behoudens uitzondering, geldt hoogstens drie van elk als indicatieve richtlijn: die richtlijn blokkeert het blad nooit. Bij het kiezen van een soort wordt haar configuratie naar het blad gekopieerd; latere wijzigingen in de bibliotheek herschrijven geen reeds gemaakte bladen.",
      ],
    ],
  },
  {
    title: ["Compétences, magie et valeurs", "Skills, magic and values", "Vaardigheden, magie en waarden"],
    paragraphs: [
      [
        "Le simulateur réunit les compétences de création et celles du livret PNJ / Orga / Argousin. Les choix sont libres : le total de points est indicatif, les compétences PNJ/Orga hors barème sont signalées, et les avis sur les prérequis, interdits ou la place sur la fiche ne bloquent pas l'enregistrement.",
        "The simulator combines creation skills with those from the NPC / Orga / Argousin booklet. Choices are free: the point total is indicative, off-scale NPC/Orga skills are identified, and notices about prerequisites, prohibitions or space on the sheet do not block saving.",
        "De simulator combineert creatievaardigheden met vaardigheden uit het boekje NPC / Orga / Argousin. De keuzes zijn vrij: het puntentotaal is indicatief, NPC/Orga-vaardigheden buiten schaal worden vermeld en meldingen over vereisten, verboden of ruimte op het blad blokkeren het opslaan niet.",
      ],
      [
        "Choisissez sans restriction d'accès les écoles du Livre de Magie, les écoles oubliées, interdites et inconnues, leurs sortilèges, rituels et enchantements. Un sort compte un point par niveau dans le total indicatif ; rituels et enchantements ne comptent pas. Sous « Magies à configurer soi-même », nommez une nouvelle magie et inventez ses sorts, rituels et enchantements. Cette magie reste propre à la fiche, s'imprime telle qu'elle est écrite, sans traduction automatique, et est recopiée lors d'une duplication.",
        "Choose schools from the Book of Magic, forgotten, forbidden and unknown schools, and their spells, rituals and enchantments without access restrictions. A spell counts one point per level in the indicative total; rituals and enchantments do not count. Under “Magics to configure yourself”, name a new magic and invent its spells, rituals and enchantments. This magic belongs only to the sheet, prints exactly as written without automatic translation, and is copied when the sheet is duplicated.",
        "Kies zonder toegangsbeperking scholen uit het Boek van de Magie, vergeten, verboden en onbekende scholen en hun spreuken, rituelen en betoveringen. Een spreuk telt één punt per niveau in het indicatieve totaal; rituelen en betoveringen tellen niet. Onder “Zelf in te stellen magieën” geef je een nieuwe magie een naam en verzin je haar spreuken, rituelen en betoveringen. Deze magie hoort alleen bij het blad, wordt zonder automatische vertaling exact zo afgedrukt als geschreven en wordt bij duplicatie gekopieerd.",
      ],
      [
        "Les PV par localisation, PA, score de bagarre, Pierres de Vie, Perles obsidiennes, Galets d'or (GO) et points d'Abîme sont calculés automatiquement. Saisissez une valeur pour remplacer le calcul ; videz le champ pour revenir à la valeur calculée. Les notes de scénarisation sont imprimées dans le cadre « Remarques ».",
        "HP per location, AP, brawl score, Life Stones, Obsidian Pearls, Gold Galets (GO) and Abyss points are calculated automatically. Enter a value to replace the calculation; empty the field to return to the calculated value. Scenario notes are printed in the sheet's “Remarks” box.",
        "HP per lokalisatie, AP, vechtscore, Levensstenen, Obsidiaanparels, Gouden Galets (GO) en Krankzinnigheidspunten worden automatisch berekend. Voer een waarde in om de berekening te vervangen; maak het veld leeg om terug te keren naar de berekende waarde. Scenarionotities worden afgedrukt in het vak “Opmerkingen” van het blad.",
      ],
    ],
  },
  {
    title: ["Enregistrer, imprimer et ranger", "Save, print and file", "Opslaan, afdrukken en bewaren"],
    paragraphs: [
      [
        "Enregistrez la fiche pour la conserver dans l'espace à part. Choisissez son statut « brouillon », « prête » ou « archivée » : seul son auteur ou le compte Organisation peut le modifier. « Aperçu et PDF » ouvre la fiche avant téléchargement ; annuler l'aperçu ne change ni la fiche ni les données enregistrées. « Imprimer » utilise la même fiche A4, prête à être complétée à la main.",
        "Save the sheet to keep it in its separate storage area. Choose “draft”, “ready” or “archived” status: only its author or the Organisation account can change it. “Preview and PDF” opens the sheet before download; cancelling the preview changes neither the sheet nor the saved data. “Print” uses the same A4 sheet, ready to be completed by hand.",
        "Sla het blad op om het in de aparte bewaarruimte te houden. Kies de status “concept”, “klaar” of “gearchiveerd”: alleen de auteur of het Organisatie-account kan die wijzigen. “Voorbeeld en PDF” opent het blad vóór het downloaden; annuleren wijzigt noch het blad noch de opgeslagen gegevens. “Afdrukken” gebruikt hetzelfde A4-blad, klaar om met de hand aan te vullen.",
      ],
      [
        "Dans la liste, recherchez par nom, filtrez par type ou statut, changez le tri et parcourez les pages. Ouvrez une fiche pour la modifier, dupliquez-la pour repartir d'une copie en brouillon, ou placez-la dans la corbeille. La corbeille permet de restaurer une fiche ; rien n'est envoyé aux joueurs.",
        "In the list, search by name, filter by type or status, change the sort order and browse pages. Open a sheet to edit it, duplicate it to start from a draft copy, or move it to the bin. The bin lets you restore a sheet; nothing is sent to players.",
        "Zoek in de lijst op naam, filter op type of status, wijzig de sortering en blader door de pagina's. Open een blad om het te wijzigen, dupliceer het om met een conceptkopie te beginnen of verplaats het naar de prullenbak. Vanuit de prullenbak kun je een blad herstellen; er wordt niets naar spelers verstuurd.",
      ],
    ],
  },
  {
    title: ["Droits de l'Organisation et des Orgas suppléants", "Organisation and Deputy Orga rights", "Rechten van de Organisatie en Plaatsvervangende Orga's"],
    paragraphs: [
      [
        "Un Orga suppléant dispose des mêmes droits de gestion que l'Organisation, notamment sur les fiches des joueurs et leur validation, les factions, les événements, l'XP, les espèces et les fiches spéciales. Pour les fiches spéciales, il peut changer le statut de celles qu'il crée ; le compte Organisation peut changer le statut de toutes.",
        "A Deputy Orga has the same management rights as the Organisation, including player sheets and their approval, factions, events, XP, species and special sheets. For special sheets, they can change the status of those they create; the Organisation account can change the status of all of them.",
        "Een Plaatsvervangende Orga heeft dezelfde beheerrechten als de Organisatie, waaronder spelersbladen en hun validatie, facties, evenementen, XP, soorten en speciale bladen. Voor speciale bladen kan hij de status wijzigen van de bladen die hij zelf maakt; het Organisatie-account kan de status van alle bladen wijzigen.",
      ],
      [
        "Seul le compte Organisation peut donner ou retirer le statut « Orga suppléant ». Ouvrez « Comptes Organisation », saisissez l'adresse email d'un compte déjà créé et confirmé, puis donnez le statut. La liste permet de le retirer. Un Orga suppléant ne peut pas attribuer ce rôle à un autre compte.",
        "Only the Organisation account can grant or remove “Deputy Orga” status. Open “Organisation accounts”, enter the email address of an existing confirmed account, then grant the status. Use the list to remove it. A Deputy Orga cannot grant this role to another account.",
        "Alleen het Organisatie-account kan de status “Plaatsvervangende Orga” toekennen of intrekken. Open “Organisatie-accounts”, voer het e-mailadres van een bestaand bevestigd account in en ken de status toe. Gebruik de lijst om ze in te trekken. Een Plaatsvervangende Orga kan deze rol niet aan een ander account toekennen.",
      ],
    ],
  },
];

const Guide = () => {
  const { L, language } = useTri();
  const { data: acces } = useOrgaAccess();
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-card">
        <div className="container mx-auto flex flex-wrap items-center gap-3 px-4 py-4">
          <Button variant="ghost" size="icon" asChild><Link to="/" aria-label={L("Accueil", "Home", "Startpagina")}><ArrowLeft className="h-5 w-5" /></Link></Button>
          <BookOpen className="h-6 w-6 text-primary" aria-hidden="true" />
          <h1 className="font-serif text-2xl text-primary">guide</h1>
          <LanguageSwitcher className="ml-auto" />
        </div>
      </header>
      <main className="container mx-auto max-w-4xl px-4 py-8">
        <p className="font-serif text-2xl text-primary mb-6">Barok GN</p>
        <nav aria-label={L("Étapes du guide", "Guide steps", "Stappen van de gids")} className="border-y border-border py-4 mb-8 grid gap-2 sm:grid-cols-2">
          {steps.map((step, i) => <a key={i} href={`#step-${i + 1}`} className="text-sm text-primary hover:underline">{L(...step.title)}</a>)}
          {acces?.estOrga && <a href="#step-11" className="text-sm text-primary hover:underline">{L(...orgaTitle)}</a>}
        </nav>
        {steps.map((step, i) => (
          <section key={i} id={`step-${i + 1}`} className="scroll-mt-32 border-b border-border py-6 space-y-3">
            <h2 className="font-serif text-xl text-primary">{L(...step.title)}</h2>
            {step.paragraphs.map((text, j) => <p key={j} className="text-foreground leading-relaxed">{L(...text)}</p>)}
            {i === 7 && <LienReglesDrive language={language} />}
            {i === 8 && <a href="mailto:steampunk.barok@gmail.com" className="inline-block text-primary underline break-all">steampunk.barok@gmail.com</a>}
            {step.href && step.action && <Button variant="outline" asChild><Link to={step.href}>{L(...step.action)}</Link></Button>}
          </section>
        ))}
        {acces?.estOrga && (
          <section id="step-11" data-testid="guide-fiches-speciales" className="scroll-mt-32 border-b border-border py-6 space-y-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-6 w-6 mt-1 shrink-0 text-primary" aria-hidden="true" />
              <h2 className="font-serif text-xl text-primary">{L(...orgaTitle)}</h2>
            </div>
            {orgaSections.map((section, i) => (
              <div key={i} className="space-y-2">
                <h3 className="font-serif text-lg text-primary">{L(...section.title)}</h3>
                {section.paragraphs.map((text, j) => <p key={j} className="text-foreground leading-relaxed">{L(...text)}</p>)}
              </div>
            ))}
            <Button variant="outline" asChild><Link to="/orga/fiches-speciales">{L("Ouvrir les fiches spéciales", "Open special sheets", "Speciale bladen openen")}</Link></Button>
          </section>
        )}
        <section className="py-8 space-y-3">
          <h2 className="font-serif text-xl text-primary">{L("Merci à toustes", "Thank you, everyone", "Bedankt, iedereen")}</h2>
          <p className="leading-relaxed">{L("Merci à tous les PJ, PNJ, PPJ, Monstres et Orgas de Barok GN : sans elleux, rien de tout cela ne serait possible. Chaque personne contribue à faire vivre notre monde et nos aventures.", "Thank you to all Barok GN players (PJ), NPCs (PNJ), PPJ, Monsters and Orgas: none of this would be possible without them. Everyone helps bring our world and adventures to life.", "Dank aan alle spelers (PJ), NPC's (PNJ), PPJ, Monsters en Orga's van Barok GN: zonder hen zou dit allemaal niet mogelijk zijn. Iedereen helpt onze wereld en avonturen tot leven te brengen.")}</p>
        </section>
      </main>
    </div>
  );
};

export default Guide;