import { useState, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Scroll, Plus, X, Save, AlertCircle, Info } from "lucide-react";
import { toast } from "sonner";
import { especes } from "@/data/especes";
import { glandesDraconiques, glandeTexte, getGlande } from "@/data/glandesDraconiques";
import { translateEspeceText } from "@/i18n/especes2027";
import { competencesDisponibles } from "@/data/competences";
import { titresCarrieres } from "@/data/titres";
import { getOrigine } from "@/data/origines";
import { getMarqueCollective, getMarqueIndividuelle, marquesIndividuelles } from "@/data/marques";
import { competenceAutorisee, marqueImposee, marquesIndividuellesFiltrees, obligationsCompetences, ContextePersonnage } from "@/lib/reglesCreation";
import { useTri } from "@/i18n/tri";
import { translateFactionText } from "@/i18n/factionTexts2027";
import { supabase } from "@/integrations/supabase/client";
import { useSheetPreview } from "@/components/SheetPreview";
import { CharacterSheet } from "@/components/CharacterSheet";
import { BlankCharacterSheet } from "@/components/BlankCharacterSheet";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { GuideButton } from "@/components/GuideButton";
import { translateGameData } from "@/i18n/gameData";
import { generateCharacterSheetPdfBase64 } from "@/utils/characterSheetPdf";
import { generateCharacterSheetHTML } from "@/utils/characterSheetHTML";
import { SpeciesSelector } from "@/components/SpeciesSelector";
import { MagieSelector, LienReglesDrive } from "@/components/MagieSelector";
import {
  ChoixMagie, magieAChoisir, compterSorts, coutSortsChoisis, ecoleDe, ecolesPratiquees, ecolesRituels, ecolesSorts, ecolesRituelsFiche, getEcole, getRituel, getSort,
  memeChoix, nettoyerChoix, rituelAjoutable, sortAjoutable, sortRetirable,
} from "@/lib/magie";

interface Personnage {
  id: string;
  nomTO: string;
  nomTI: string;
  faction: string;
  espece: string;
  origine: string;
  goOrigine: number;
  pa: number;
  pv: number;
  abime: number;
  abimeMax: number;
  scoreBagarre: number;
  foi: number;
  pointsCreation: number;
  pointsDepenses: number;
  competences: { nom: string; cout: number; gratuite?: boolean }[];
  sorts: { niv1: number; niv2: number; niv3: number; niv4: number };
  ecolesMagie?: string[];
  ecolesRituelsMagie?: string[];
  sortsChoisis?: string[];
  rituelsChoisis?: string[];
  pierresDeVie: number;
  materielTO: string[];
  email: string;
  nbEvenements: number;
  afficherSortilleges: boolean;
  competencesGratuitesUtilisees: number;
  niveauxSortsGratuitsUtilises: number;
  chamanismeTatoueur: string;
  glandeDraconique?: string;
  marqueIndividuelle?: string;
  marqueIndividuelleDetail?: string;
}

interface EvenementLite {
  id: string;
  nom: string;
  nom_en: string | null;
  nom_nl: string | null;
  date_debut: string;
  date_fin: string | null;
  lieu: string | null;
  statut: "a_venir" | "en_cours" | "termine" | "annule";
}

const MARQUE_AUTRE = "Autre Marque personnelle de Destinée";

const Personnages = () => {
  const { t, language } = useLanguage();
  const { L } = useTri();
  const { preview, previewDialog } = useSheetPreview();
  const TE = (txt?: string) => (txt ? translateEspeceText(txt, language) : "");
  const TF = (txt?: string | null) => (txt ? translateFactionText(txt, language) : "");
  const [personnages, setPersonnages] = useState<Personnage[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [recapitulatif, setRecapitulatif] = useState<string[]>([]);
  const [factions, setFactions] = useState<{ nom: string; titres: string[] | null; origines: string[] | null; marque_collective: string | null; marque_collective_detail: string | null }[]>([]);
  const [evenementsDispo, setEvenementsDispo] = useState<EvenementLite[]>([]);
  const [evenementsParticipes, setEvenementsParticipes] = useState<string[]>([]);
  const { id: editId } = useParams();
  const [searchParams] = useSearchParams();
  const [chargementFiche, setChargementFiche] = useState(false);
  const [ficheMeta, setFicheMeta] = useState<{ statut: string; xp: number } | null>(null);
  const [estOrga, setEstOrga] = useState(false);
  const [estConnecte, setEstConnecte] = useState<boolean | null>(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      const uid = data.session?.user.id;
      setEstConnecte(!!uid);
      if (!uid) return;
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", uid);
      setEstOrga((roles || []).some((r) => r.role === "orga" || r.role === "admin"));
    })();
  }, []);
  /** En modification, seule l'Organisation peut changer l'email ou la faction d'une fiche. */
  const champVerrouille = !!editId && !estOrga;

  const nomEvenement = (e: EvenementLite) =>
    (language === "en" ? e.nom_en : language === "nl" ? e.nom_nl : e.nom) || e.nom;

  const locale = language === "en" ? "en-GB" : language === "nl" ? "nl-NL" : "fr-FR";
  const datesEvenement = (e: EvenementLite) => {
    const d1 = new Date(e.date_debut).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
    if (!e.date_fin || e.date_fin === e.date_debut) return d1;
    return `${d1} → ${new Date(e.date_fin).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}`;
  };


  const [formData, setFormData] = useState<Omit<Personnage, "id">>({
    nomTO: "",
    nomTI: "",
    faction: "",
    espece: "",
    origine: "",
    goOrigine: 0,
    pa: 0,
    pv: 1,
    abime: 10,
    abimeMax: 10,
    scoreBagarre: 1,
    foi: 1,
    pointsCreation: 12,
    pointsDepenses: 0,
    competences: [],
    sorts: { niv1: 0, niv2: 0, niv3: 0, niv4: 0 },
      ecolesMagie: [],
      ecolesRituelsMagie: [],
      sortsChoisis: [],
      rituelsChoisis: [],
    pierresDeVie: 0,
    materielTO: [],
    email: "",
    nbEvenements: 0,
    afficherSortilleges: false,
    competencesGratuitesUtilisees: 0,
    niveauxSortsGratuitsUtilises: 0,
    chamanismeTatoueur: "",
    glandeDraconique: "",
    marqueIndividuelle: "",
    marqueIndividuelleDetail: ""
  });

  // Calculer le coût des sorts
  const coutSorts =
    formData.sorts.niv1 * 1 +
    formData.sorts.niv2 * 2 +
    formData.sorts.niv3 * 3 +
    formData.sorts.niv4 * 4;

  // Le coût des sorts peut être partiellement financé par les niveaux gratuits (événements)
  const coutSortsPayeEnPoints = Math.max(0, coutSorts - formData.niveauxSortsGratuitsUtilises);
  const pointsRestants = formData.pointsCreation - formData.pointsDepenses - coutSortsPayeEnPoints;
  const pointsTotauxDepenses = formData.pointsDepenses + coutSortsPayeEnPoints;
  const niveauxSortsGratuitsDisponibles = formData.nbEvenements * 2;
  const niveauxSortsGratuitsRestants = niveauxSortsGratuitsDisponibles - formData.niveauxSortsGratuitsUtilises;
  const competencesGratuitesDisponibles = formData.nbEvenements * 2;
  const competencesGratuitesRestantes = competencesGratuitesDisponibles - formData.competencesGratuitesUtilisees;

  // Sauvegarde automatique dans localStorage (uniquement en création)
  useEffect(() => {
    if (!editId && showForm && (formData.nomTO || formData.nomTI || formData.espece || formData.competences.length > 0)) {
      localStorage.setItem('personnage_en_cours', JSON.stringify(formData));
    }
  }, [formData, showForm, editId]);

  // Charger les données sauvegardées au démarrage
  useEffect(() => {
    if (editId) return;
    const savedData = localStorage.getItem('personnage_en_cours');
    if (savedData && !showForm) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.nomTO || parsed.nomTI || parsed.espece || parsed.competences?.length > 0) {
          toast.info("Brouillon trouvé ! Cliquez sur 'Créer un Personnage' pour le restaurer.");
        }
      } catch (error) {
        console.error("Erreur lors du chargement du brouillon:", error);
      }
    }
  }, [editId]);

  // Restaurer le brouillon lors de l'ouverture du formulaire
  useEffect(() => {
    if (editId) return;
    if (showForm) {
      const savedData = localStorage.getItem('personnage_en_cours');
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          if (parsed.nomTO || parsed.nomTI || parsed.espece || parsed.competences?.length > 0) {
            setFormData(parsed);
            toast.success("Brouillon restauré !");
          }
        } catch (error) {
          console.error("Erreur lors de la restauration du brouillon:", error);
        }
      }
    }
  }, [showForm, editId]);

  const [ficheRemiseANiveau, setFicheRemiseANiveau] = useState(false);

  /** Remise à niveau des fiches enregistrées avant le suivi du mode de paiement de chaque compétence. */
  const normaliserFiche = (d: Record<string, any>, espece: string, id: string) => {
    const brutes: { nom: string; cout: number; gratuite?: boolean }[] = Array.isArray(d.competences) ? d.competences : [];
    const gratuitesEspece = calculerCompetencesGratuitesEspece(espece);
    const nomsEspece = new Set(gratuitesEspece.map(c => c.nom));
    const nbEv = Number(d.nbEvenements) || 0;
    let change = false;

    // Compétences hors espèce, coût réel du catalogue
    const autres = brutes
      .filter(c => !nomsEspece.has(c.nom))
      .filter(c => {
        const ok = competencesDisponibles.some(x => x.nom === c.nom);
        if (!ok) change = true; // compétence erronée retirée
        return ok;
      })
      .map(c => ({ ...c, cout: competencesDisponibles.find(x => x.nom === c.nom)!.cout }));
    if (brutes.some(c => nomsEspece.has(c.nom) && c.cout !== 0)) change = true;
    if (gratuitesEspece.some(g => !brutes.some(c => c.nom === g.nom))) change = true;

    // Marquer les gratuites d'événement des anciennes fiches (les dernières ajoutées)
    const sansMarque = autres.some(c => c.gratuite === undefined);
    if (sansMarque) {
      const nbGrat = Math.min(Number(d.competencesGratuitesUtilisees) || 0, nbEv * 2, autres.length);
      autres.forEach((c, i) => {
        if (c.gratuite === undefined) c.gratuite = i >= autres.length - nbGrat;
      });
    }
    let nbGratuites = autres.filter(c => c.gratuite).length;
    // Ne pas dépasser les gratuités disponibles
    for (let i = autres.length - 1; i >= 0 && nbGratuites > nbEv * 2; i--) {
      if (autres[i].gratuite) { autres[i].gratuite = false; nbGratuites--; change = true; }
    }
    const pointsDepenses = autres.filter(c => !c.gratuite).reduce((s, c) => s + c.cout, 0);
    if (pointsDepenses !== (Number(d.pointsDepenses) || 0)) change = true;
    if (nbGratuites !== (Number(d.competencesGratuitesUtilisees) || 0)) change = true;

    const cle = `fiche_remise_niveau_vue_${id}`;
    if (change && !localStorage.getItem(cle)) setFicheRemiseANiveau(true);

    return {
      competences: [...gratuitesEspece, ...autres],
      pointsDepenses,
      competencesGratuitesUtilisees: nbGratuites,
    };
  };

  const allerALaMagie = () =>
    document.getElementById("section-magie")?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Lien direct « choisir mes sorts » : amène à la sélection dès que la fiche est chargée
  const [magieAtteinte, setMagieAtteinte] = useState(false);
  useEffect(() => {
    if (magieAtteinte || !editId || chargementFiche || !showForm || searchParams.get("magie") !== "1") return;
    const section = document.getElementById("section-magie");
    if (!section) return;
    section.scrollIntoView({ block: "start" });
    setMagieAtteinte(true);
  });

  const fermerAvisRemiseANiveau = () => {
    if (editId) localStorage.setItem(`fiche_remise_niveau_vue_${editId}`, "1");
    setFicheRemiseANiveau(false);
  };

  // Chargement d'une fiche existante (édition / évolution)
  useEffect(() => {
    if (!editId) return;
    (async () => {
      setChargementFiche(true);
      const { data, error } = await supabase
        .from("personnages")
        .select("id,nom,prenom,faction,espece,email,statut,xp,data")
        .eq("id", editId)
        .maybeSingle();
      setChargementFiche(false);
      if (error || !data) {
        toast.error(
          L(
            "Fiche introuvable ou accès refusé. Connectez-vous avec le compte concerné.",
            "Sheet not found or access denied. Sign in with the relevant account.",
            "Blad niet gevonden of toegang geweigerd. Meld je aan met het juiste account.",
          ),
        );
        return;
      }
      const d = (data.data || {}) as Record<string, any>;
      setFicheMeta({ statut: data.statut, xp: data.xp });
      setFormData((fd) => ({
        ...fd,
        ...d,
        nomTO: d.nomTO ?? data.prenom ?? "",
        nomTI: d.nomTI ?? data.nom ?? "",
        faction: d.faction ?? data.faction ?? "",
        espece: d.espece ?? data.espece ?? "",
        email: d.email ?? data.email ?? "",
        sorts: d.sorts ?? { niv1: 0, niv2: 0, niv3: 0, niv4: 0 },
        materielTO: Array.isArray(d.materielTO) ? d.materielTO : [],
        ...normaliserFiche(d, d.espece ?? data.espece ?? "", data.id),
      }));
      setEvenementsParticipes(Array.isArray(d.evenementsParticipes) ? d.evenementsParticipes : []);
      setShowForm(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editId]);

  useEffect(() => {
    const fetchFactions = async () => {
      const { data, error } = await supabase.rpc('liste_factions_publiques');

      if (error) {
        console.error("Erreur lors du chargement des factions:", error);
      } else if (data) {
        setFactions(
          (data as { nom: string; titres: string[] | null; origines: string[] | null; marque_collective: string | null; marque_collective_detail: string | null; statut: string | null }[])
            .filter((f) => (f.statut ?? 'active') === 'active'),
        );
      }
    };
    fetchFactions();
  }, []);

  useEffect(() => {
    const fetchEvenements = async () => {
      const { data, error } = await supabase
        .from('evenements')
        .select('id, nom, nom_en, nom_nl, date_debut, date_fin, lieu, statut')
        .order('date_debut', { ascending: true });
      if (error) console.error("Erreur lors du chargement des événements:", error);
      else if (data) setEvenementsDispo(data as EvenementLite[]);
    };
    fetchEvenements();
  }, []);


  useEffect(() => {
    if (formData.espece) {
      const especeData = especes.find(e => e.nom === formData.espece);
      if (especeData) {
        let basePV = 1;
        let basePA = 0;
        let baseAbime = 10;
        let baseAbimeMax = 10;

        // Appliquer les effets de l'espèce
        basePV = 1 + especeData.effetsPV;
        basePA = especeData.effetsPA;

        // Êtres mécaniques: pas d'abîme
        if (especeData.nom === "Êtres Mécaniques") {
          baseAbime = 0;
          baseAbimeMax = 0;
        }

        // Calculer les bonus d'armure et d'endurance
        let bonusPA = 0;
        let bonusPV = 0;
        // Les Draconides ne peuvent porter aucune armure : tout port est décoratif (0 PA)
        const armurePossible = especeData.nom !== "Draconide";
        formData.competences.forEach(comp => {
          if (armurePossible && (comp.nom === "Armure niv.1" || comp.nom === "Armure niv.2" || comp.nom === "Armure niv.3")) {
            bonusPA += 1;
          }
          if (comp.nom === "Endurance accrue") {
            bonusPV += 1;
          }
        });

        // Vérifier aussi si Endurance accrue est gratuite pour l'espèce
        const gratuits = especeData.gratuit.split('+').map(s => s.trim());
        const enduranceGratuite = gratuits.some(g => g === "Endurance accrue");
        if (enduranceGratuite && !formData.competences.some(c => c.nom === "Endurance accrue")) {
          bonusPV += 1;
        }

        basePV += bonusPV;

        // Calculer le score de bagarre
        let scoreBagarre = basePV;
        formData.competences.forEach(comp => {
          if (comp.nom === "Sauvage niv.1" || comp.nom === "Sauvage niv.2" || comp.nom === "Sauvage niv.3") {
            scoreBagarre += 1;
          }
        });

        setFormData(prev => ({
          ...prev,
          pv: basePV,
          pa: basePA + bonusPA,
          abime: baseAbime,
          abimeMax: baseAbimeMax,
          scoreBagarre: scoreBagarre
        }));

        genererRecapitulatif();
      }
    }
  }, [formData.espece, formData.competences, formData.nbEvenements, formData.glandeDraconique, formData.marqueIndividuelle, formData.sorts, formData.ecolesMagie, formData.ecolesRituelsMagie, formData.sortsChoisis, formData.rituelsChoisis, formData.pierresDeVie, language]);

  const getInterditsFromFaction = (): string[] => {
    const faction = factions.find(f => f.nom === formData.faction);
    if (!faction || !faction.titres) return [];

    let interdits: string[] = [];
    faction.titres.forEach(titreNom => {
      const titre = titresCarrieres.find(t => t.nom === titreNom);
      if (titre && titre.incompatible) {
        const incompatibles = titre.incompatible.split(',').map(s => s.trim());
        interdits = [...interdits, ...incompatibles];
      }
    });

    return interdits;
  };

  /** Faction sélectionnée (modèle 2026-2027) */
  const factionCourante = factions.find(f => f.nom === formData.faction) || null;
  const originesFaction = factionCourante?.origines || [];
  const marqueCollectiveFaction = factionCourante?.marque_collective || null;
  const marqueCollectiveDetailFaction = factionCourante?.marque_collective_detail || null;

  /** Marque individuelle imposée par l'espèce (Vorélan-ne, Draconide…) */
  const marqueForcee = formData.espece ? marqueImposee(formData.espece) : undefined;

  const contexteRegles: ContextePersonnage = {
    espece: formData.espece,
    originesFaction,
    marqueIndividuelle: marqueForcee || formData.marqueIndividuelle || undefined,
    marqueCollective: marqueCollectiveFaction || undefined,
  };

  /** Compétences obligatoires imposées par les origines de la faction (ex. Filouterie) */
  const obligationsFaction = obligationsCompetences(
    originesFaction,
    formData.competences.map(c => c.nom)
  );



  const genererRecapitulatif = () => {
    const recap: string[] = [];

    // Origines de faction et Marques (règles 2026-2027)
    if (originesFaction.length > 0 || marqueCollectiveFaction) {
      recap.push(`🏴 ${L("Faction", "Faction", "Factie")}: ${formData.faction}`);
      if (originesFaction.length > 0) {
        recap.push(`   ${L("Origines", "Origins", "Oorsprongen")}: ${originesFaction.map(TF).join(" + ")}`);
      }
      if (marqueCollectiveFaction) {
        recap.push(`   ${L("Marque collective", "Collective Mark", "Collectief Merk")}: ${TF(marqueCollectiveFaction)}`);
        if (marqueCollectiveDetailFaction) recap.push(`     "${marqueCollectiveDetailFaction}"`);
      }
      recap.push('');
    }
    const marqueRecap = marqueForcee || formData.marqueIndividuelle;
    const marqueIndividuelleDetail = marqueRecap === MARQUE_AUTRE ? (formData.marqueIndividuelleDetail || "").trim() : "";
    if (marqueRecap) {
      recap.push(`✶ ${L("Marque individuelle", "Individual Mark", "Individueel Merk")}: ${TF(marqueRecap)}${marqueForcee ? ` (${L("imposée par l'espèce", "imposed by species", "opgelegd door soort")})` : ''}`);
      if (marqueIndividuelleDetail) recap.push(`   "${marqueIndividuelleDetail}"`);
      recap.push(`   ⚠️ ${L("Validation Orga requise 2 mois avant l'événement", "Orga approval required 2 months before the event", "Orga-goedkeuring vereist 2 maanden voor het evenement")}`);
      recap.push('');
    }



    // Événements et compétences gratuites
    if (formData.nbEvenements > 0) {
      const competencesGratuites = formData.nbEvenements * 2;
      recap.push(`🎭 ${t('summary.events')}: ${formData.nbEvenements}`);
      recap.push(`   ${t('summary.freeSkillsAvailable')}: ${competencesGratuites}`);
      recap.push(`   ⚠️ ${t('summary.followRules')}`);
      recap.push('');
    }

    if (formData.espece) {
      const especeData = especes.find(e => e.nom === formData.espece);
      if (especeData) {
        recap.push(`🧬 ${t('summary.species')}: ${translateGameData(especeData.nom, 'espece', language)}`);
        recap.push(`   ${t('summary.free')}: ${especeData.gratuit.split(' + ').map(s => translateGameData(s.trim(), 'especeSpecial', language)).join(' + ')}`);
        recap.push(`   ${t('summary.forbidden')}: ${especeData.interdit.split(' + ').map(s => translateGameData(s.trim(), 'especeSpecial', language)).join(' + ')}`);
        recap.push(`   ${t('summary.special')}: ${translateGameData(especeData.special, 'especeSpecial', language)}`);
        if (especeData.nom === "Sautais") recap.push(`!!${L("⛔ Espèce réservée uniquement aux enfants jusqu'à 16 ans.", "⛔ Species reserved exclusively for children up to 16 years old.", "⛔ Soort uitsluitend voorbehouden aan kinderen tot 16 jaar.")}`);
        if (especeData.effetsPV !== 0) recap.push(`   PV: ${especeData.effetsPV > 0 ? '+' : ''}${especeData.effetsPV}${t('summary.perLocation')}`);
        if (especeData.effetsPA !== 0) recap.push(`   PA: ${especeData.effetsPA > 0 ? '+' : ''}${especeData.effetsPA}`);
      }
      // Glandes draconiques : détail complet du choix
      if (formData.espece === "Draconide" && formData.glandeDraconique) {
        const g = getGlande(formData.glandeDraconique);
        if (g) {
          const tx = glandeTexte(g, language);
          recap.push('');
          recap.push(`🐉 ${L("Glandes draconiques", "Draconic glands", "Drakenklieren")}: ${tx.couleur}`);
          recap.push(`   ${L("Crachat", "Spit", "Spuwsel")}: ${tx.crachat} (« ${g.annonce} », 1×/${L("jour", "day", "dag")})`);
          recap.push(`   ${L("Résistance et particularité", "Resistance and particularity", "Weerstand en eigenheid")}: ${tx.resistance}`);
          recap.push(`   ${L("Sensibilité (malus symétrique)", "Vulnerability (symmetrical penalty)", "Gevoeligheid (symmetrische malus)")}: ${tx.sensibilite}`);
          if (tx.note) recap.push(`   ⚠️ ${tx.note}`);
        }
      }
    }

    if (formData.competences.length > 0) {
      recap.push('');
      recap.push(`⚔️ ${t('summary.skills')}:`);
      formData.competences.forEach(comp => {
        const compData = competencesDisponibles.find(c => c.nom === comp.nom);
        if (compData) {
          let skillLine = `   • ${translateGameData(compData.nom, 'competence', language)} (${compData.cout} ${t('selection.pts')}) - ${translateGameData(compData.effet, 'effet', language)}`;
          // Ajouter le choix de chamanisme pour Tatoueur
          if (comp.nom === "Tatoueur" && formData.chamanismeTatoueur) {
            skillLine += ` [Chamanisme: ${formData.chamanismeTatoueur}]`;
          }
          recap.push(skillLine);
        }
      });
    }

    // Ajouter les sorts si Tisseur ou Clerc
    if (formData.competences.some(c => c.nom === "Tisseur" || c.nom === "Clerc") &&
        (formData.sorts.niv1 > 0 || formData.sorts.niv2 > 0 || formData.sorts.niv3 > 0 || formData.sorts.niv4 > 0)) {
      recap.push('');
      recap.push(`✨ ${t('summary.spells')}:`);
      if (formData.sorts.niv1 > 0) recap.push(`   • ${t('summary.level')} 1: ${formData.sorts.niv1} ${t('summary.spellCount')}`);
      if (formData.sorts.niv2 > 0) recap.push(`   • ${t('summary.level')} 2: ${formData.sorts.niv2} ${t('summary.spellCount')}`);
      if (formData.sorts.niv3 > 0) recap.push(`   • ${t('summary.level')} 3: ${formData.sorts.niv3} ${t('summary.spellCount')}`);
      if (formData.sorts.niv4 > 0) recap.push(`   • ${t('summary.level')} 4: ${formData.sorts.niv4} ${t('summary.spellCount')}`);
      const totalSorts = formData.sorts.niv1 + formData.sorts.niv2 + formData.sorts.niv3 + formData.sorts.niv4;
      recap.push(`   ${t('summary.total')}: ${totalSorts} ${t('summary.spellCount')} - ${t('summary.cost')}: ${coutSorts} ${t('selection.pts')}`);
    }

    // Écoles choisies, sortilèges et rituels nommés
    const ecolesRecap = ecolesPratiquees(choixMagie, nomsCompetences, formData.espece);
    if (ecolesRecap.length > 0) {
      recap.push('');
      const nomsEcoles = (ids: string[]) => ids.map((id) => getEcole(id)?.nom[language]).join(' · ');
      const recapSorts = ecolesSorts(choixMagie, nomsCompetences, formData.espece);
      const recapRituels = ecolesRituels(choixMagie, nomsCompetences, formData.espece);
      if (recapSorts.length > 0) recap.push(`🔮 ${L("Écoles de sortilèges", "Spell schools", "Spreukenscholen")}: ${nomsEcoles(recapSorts)}`);
      if (recapRituels.length > 0) recap.push(`📿 ${L("Écoles de rituels", "Ritual schools", "Rituelenscholen")}: ${nomsEcoles(recapRituels)}`);
      choixMagie.sorts.forEach((id) => {
        const sort = getSort(id);
        if (sort) recap.push(`   • ${sort.nom[language]} (${getEcole(ecoleDe(id))?.nom[language]}, ${t('summary.level')} ${sort.niveau} = ${sort.niveau} ${t('selection.pts')})`);
      });
      if (choixMagie.rituels.length > 0) {
        recap.push(`📿 ${L("Rituels connus", "Known rituals", "Gekende rituelen")}:`);
        choixMagie.rituels.forEach((id) => {
          const rituel = getRituel(id);
          if (rituel) recap.push(`   • ${rituel.nom[language]} (${getEcole(ecoleDe(id))?.nom[language]})`);
        });
      }
    }

    if (formData.origine) {
      recap.push('');
      recap.push(`🌍 ${t('summary.origin')}: ${translateGameData(formData.origine, 'origine', language)} (${formData.goOrigine} GO)`);
    }

    recap.push('');
    recap.push(`🎯 ${t('summary.pointsUsed')}: ${pointsTotauxDepenses}/${formData.pointsCreation} (${t('summary.skills')}: ${formData.pointsDepenses} | ${t('summary.spells')}: ${coutSortsPayeEnPoints})`);

    recap.push('');
    recap.push(`📊 ${t('summary.stats')}:`);
    recap.push(`   ${t('summary.pvPerLocation')}: ${formData.pv}`);
    recap.push(`   ${t('summary.paPerLocation')}: ${formData.pa}`);
    recap.push(`   ${t('summary.brawlScore')}: ${formData.scoreBagarre}`);
    if (formData.espece !== "Êtres Mécaniques") {
      recap.push(`   ${t('summary.abyss')}: ${formData.abime}/${formData.abimeMax}`);
    } else {
      recap.push(`   ${t('summary.abyss')}: ${t('summary.abyssNA')}`);
    }

    // Calcul et affichage des Pierres de Vie avec détail pour Tisseur/Clerc
    // Nouvelle règle: +2 pierres par niveau de sort utilisé
    // Téphromancie : les Pierres de Vie sont transformées en Obsidiennes de la Mort
    const estTephromancien = marqueRecap === "Téphromancie";
    const libellePierres = estTephromancien ? t('sheet.deathObsidian') : t('summary.lifeStones');
    const hasTisseurOrClerc = formData.competences.some(c => c.nom === "Tisseur" || c.nom === "Clerc");
    if (hasTisseurOrClerc) {
      let niveauxUtilises = 0;
      if (formData.sorts.niv1 > 0) niveauxUtilises++;
      if (formData.sorts.niv2 > 0) niveauxUtilises++;
      if (formData.sorts.niv3 > 0) niveauxUtilises++;
      if (formData.sorts.niv4 > 0) niveauxUtilises++;
      recap.push(`   ${libellePierres}: ${formData.pierresDeVie} (10 + ${niveauxUtilises} ${t('common.levels')} × 2)`);
    } else {
      recap.push(`   ${libellePierres}: ${formData.pierresDeVie}`);
    }
    if (estTephromancien) {
      recap.push(`   ⚠️ ${t('summary.lifeStones')} → ${t('sheet.deathObsidian')} (Téphromancie)`);
    }

    recap.push(`   ${t('summary.faithCards')}: ${formData.foi}`);

    setRecapitulatif(recap);
  };

  // Table de correspondance abréviations espèce -> noms complets de compétences
  const abreviationsCompetencesMap: Record<string, string> = {
    "Alphab. avancée": "Alphabétisation avancée",
    "Détection Magie": "Détection naturelle magie",
    "Résistance Flatterie": "Résistance à la flatterie",
    "Chasseur": "Chasseur niv.1",
    "Sauvage": "Sauvage niv.1",
    "Crochetage": "Crochetage niv.1",
    "Navigation": "Navigation niv.1",
    "Rumeurs": "Rumeurs niv.1",
    "Transcendance": "Transcendance niv.1",
    "Alchimie": "Alchimiste",
  };

  // Calcule les compétences gratuites d'une espèce (avec leurs prérequis résolus récursivement)
  const calculerCompetencesGratuitesEspece = (especeNom: string): { nom: string; cout: number }[] => {
    const especeData = especes.find(e => e.nom === especeNom);
    if (!especeData || !especeData.gratuit || especeData.gratuit === "Aucun") return [];

    const resolved = new Set<string>();

    const ajouterAvecPrerequis = (rawName: string) => {
      // Enlever toute partie entre parenthèses, normaliser
      const base = rawName.replace(/\s*\(.*?\)\s*/g, "").trim();
      if (!base || base === "Aucun") return;
      const mapped = abreviationsCompetencesMap[base] || base;
      const comp = competencesDisponibles.find(c => c.nom === mapped);
      if (!comp) return; // ignore tokens qui ne sont pas des compétences (titres, items, écoles, etc.)
      if (resolved.has(comp.nom)) return;
      resolved.add(comp.nom);
      if (comp.prerequis) {
        comp.prerequis.split('+').map(p => p.trim()).forEach(p => ajouterAvecPrerequis(p));
      }
    };

    especeData.gratuit.split(' + ').forEach(token => ajouterAvecPrerequis(token));

    return Array.from(resolved).map(nom => ({ nom, cout: 0 }));
  };

  // Calcule les pierres de vie générées par une liste de compétences (depuis 0)
  const calculerPierresDeVie = (comps: { nom: string }[]): number => {
    let pierres = 0;
    const hasTisseur = comps.some(c => c.nom === "Tisseur");
    const hasClerc = comps.some(c => c.nom === "Clerc");
    if (hasTisseur) pierres += 10;
    if (hasClerc) pierres += 10;
    if (comps.some(c => c.nom === "Cérémonialiste")) pierres += 10;
    if (comps.some(c => c.nom === "Ritualiste")) pierres += 10;
    if (comps.some(c => c.nom === "Initié")) pierres += 20;
    if (comps.some(c => c.nom === "Transcendance niv.1")) pierres += 2;
    if (comps.some(c => c.nom === "Transcendance niv.2")) pierres += 4;
    if (comps.some(c => c.nom === "Transcendance niv.3")) pierres += 8;
    return pierres;
  };

  const changerEspece = (nouvelleEspece: string) => {
    if (nouvelleEspece === formData.espece) return;
    const compsGratuites = calculerCompetencesGratuitesEspece(nouvelleEspece);
    const pierres = calculerPierresDeVie(compsGratuites);
    const nbGratuitesDispo = formData.nbEvenements * 2;
    // Les compétences gratuites d'espèce ne consomment ni points ni compétences gratuites d'événement
    setFormData({
      ...formData,
      espece: nouvelleEspece,
      competences: compsGratuites,
      pointsDepenses: 0,
      competencesGratuitesUtilisees: 0,
      niveauxSortsGratuitsUtilises: 0,
      sorts: { niv1: 0, niv2: 0, niv3: 0, niv4: 0 },
      ecolesMagie: [],
      ecolesRituelsMagie: [],
      sortsChoisis: [],
      rituelsChoisis: [],
      pierresDeVie: pierres,
      chamanismeTatoueur: "",
      glandeDraconique: nouvelleEspece === "Draconide" ? formData.glandeDraconique : "",
      marqueIndividuelle: marqueImposee(nouvelleEspece) || "",
      marqueIndividuelleDetail: "",
    });
    if (compsGratuites.length > 0) {
      toast.success(`${compsGratuites.length} compétence(s) gratuite(s) ajoutée(s) pour ${nouvelleEspece}`);
    }
  };

  const ajouterCompetence = (nomComp: string) => {
    const competence = competencesDisponibles.find(c => c.nom === nomComp);
    if (!competence) return;

    // Vérifier si déjà ajoutée
    if (formData.competences.some(c => c.nom === nomComp)) {
      toast.error("Cette compétence est déjà ajoutée");
      return;
    }

    // Vérifier les points (points de création OU compétences gratuites)
    // Le coût total utilisé inclut les points dépensés + le coût des sorts
    const coutTotalUtilise = formData.pointsDepenses + coutSortsPayeEnPoints;
    const peutUtiliserPointsCreation = coutTotalUtilise + competence.cout <= formData.pointsCreation;
    const peutUtiliserCompetenceGratuite = competencesGratuitesRestantes > 0;

    if (!peutUtiliserPointsCreation && !peutUtiliserCompetenceGratuite) {
      toast.error(`Plus de points ni de compétences gratuites disponibles ! Points: ${pointsRestants}, Gratuites: ${competencesGratuitesRestantes}`);
      return;
    }

    // Vérifier les prérequis (en tenant compte des compétences gratuites d'espèce)
    if (competence.prerequis) {
      const especeData = formData.espece ? especes.find(e => e.nom === formData.espece) : null;
      const competencesGratuitesEspece = especeData
        ? especeData.gratuit.split('+').map(s => s.trim()).filter(s => s !== "Aucun")
        : [];

      // Table de correspondance abréviations espèce → noms complets compétences
      const abreviationsMap: Record<string, string> = {
        "Alphab. avancée": "Alphabétisation avancée",
        "Détection Magie": "Détection naturelle magie",
        "Résistance Flatterie": "Résistance à la flatterie",
        "Chasseur": "Chasseur niv.1",
        "Sauvage": "Sauvage niv.1",
        "Crochetage": "Crochetage niv.1",
      };

      // Résoudre les noms complets des compétences gratuites d'espèce
      const competencesGratuitesResolues = competencesGratuitesEspece.map(g => abreviationsMap[g] || g);

      // Vérifier chaque prérequis (supporte les prérequis multiples séparés par " + ")
      const prerequisList = competence.prerequis.split('+').map(p => p.trim());
      const tousPrerequisOk = prerequisList.every(prereq =>
        formData.competences.some(c => c.nom === prereq) ||
        competencesGratuitesResolues.some(g => g === prereq)
      );

      if (!tousPrerequisOk) {
        toast.error(`Prérequis manquant: ${competence.prerequis}`);
        return;
      }
    }

    // Vérifier l'espèce (interdictions)
    if (formData.espece) {
      const especeData = especes.find(e => e.nom === formData.espece);
      if (especeData && especeData.interdit.includes(competence.nom)) {
        toast.error(`Cette compétence est interdite pour l'espèce ${especeData.nom}`);
        return;
      }
    }

    // Règles 2026-2027 : origines de faction, Marques, verrous de création
    const verdict = competenceAutorisee(competence, contexteRegles);
    if (!verdict.ok) {
      toast.error(verdict.raison!);
      return;
    }

    // Interdits hérités des anciens Titres/Carrières (factions historiques)
    const interdits = getInterditsFromFaction();
    const isInterdit = interdits.some(interdit =>
      competence.nom.toLowerCase().includes(interdit.toLowerCase()) ||
      interdit.toLowerCase().includes(competence.nom.toLowerCase())
    );
    if (isInterdit) {
      toast.error(`Cette compétence est interdite par votre faction`);
      return;
    }


    // Déterminer si on utilise une compétence gratuite ou des points
    const utiliseCompetenceGratuite = !peutUtiliserPointsCreation && peutUtiliserCompetenceGratuite;

    // Ajouter la compétence
    let nouveauxPierres = formData.pierresDeVie;

    // Calcul des pierres de vie pour les compétences magiques/spirituelles
    if (competence.nom === "Tisseur" || competence.nom === "Clerc") {
      // Pour Tisseur et Clerc: Calcul basé sur les niveaux de sorts utilisés
      // Pierres = 10 + (2 par niveau de sort utilisé)
      let niveauxUtilises = 0;
      if (formData.sorts.niv1 > 0) niveauxUtilises++;
      if (formData.sorts.niv2 > 0) niveauxUtilises++;
      if (formData.sorts.niv3 > 0) niveauxUtilises++;
      if (formData.sorts.niv4 > 0) niveauxUtilises++;

      // Enlever l'ancien calcul si Tisseur/Clerc était déjà présent
      const tisseurOuClercDejaPresent = formData.competences.some(c =>
        c.nom === "Tisseur" || c.nom === "Clerc"
      );

      if (tisseurOuClercDejaPresent) {
        nouveauxPierres = 10 + (niveauxUtilises * 2);
      } else {
        nouveauxPierres += 10 + (niveauxUtilises * 2);
      }
    } else if (competence.nom === "Cérémonialiste" || competence.nom === "Ritualiste") {
      nouveauxPierres += 10;
    } else if (competence.nom === "Initié") {
      nouveauxPierres += 20;
    }

    if (competence.nom.includes("Transcendance")) {
      if (competence.nom === "Transcendance niv.1") nouveauxPierres += 2;
      if (competence.nom === "Transcendance niv.2") nouveauxPierres += 4;
      if (competence.nom === "Transcendance niv.3") nouveauxPierres += 8;
    }

    setFormData({
      ...formData,
      competences: [...formData.competences, { nom: competence.nom, cout: competence.cout, gratuite: utiliseCompetenceGratuite }],
      pointsDepenses: utiliseCompetenceGratuite ? formData.pointsDepenses : formData.pointsDepenses + competence.cout,
      competencesGratuitesUtilisees: utiliseCompetenceGratuite ? formData.competencesGratuitesUtilisees + 1 : formData.competencesGratuitesUtilisees,
      pierresDeVie: nouveauxPierres
    });

    if (utiliseCompetenceGratuite) {
      toast.success(`${competence.nom} ajoutée (compétence gratuite) !`);
    } else {
      toast.success(`${competence.nom} ajoutée !`);
    }
  };

  const retirerCompetence = (index: number) => {
    const comp = formData.competences[index];
    const competence = competencesDisponibles.find(c => c.nom === comp.nom);

    // Déterminer si cette compétence a été payée avec des points ou une compétence gratuite
    // On retire d'abord les compétences gratuites (LIFO)
    // Chaque compétence mémorise son mode de paiement (gratuite d'événement ou points).
    // Les compétences gratuites d'espèce ont un coût stocké de 0 et ne rendent aucun point.
    const competencePayeeAvecGratuite = comp.gratuite ?? (index >= formData.competences.length - formData.competencesGratuitesUtilisees);

    let nouveauxPierres = formData.pierresDeVie;
    if (competence) {
      if (competence.nom === "Tisseur" || competence.nom === "Clerc") {
        // Recalculer les pierres pour Tisseur/Clerc en fonction des niveaux de sorts utilisés
        // +2 par niveau de sort utilisé
        let niveauxUtilises = 0;
        if (formData.sorts.niv1 > 0) niveauxUtilises++;
        if (formData.sorts.niv2 > 0) niveauxUtilises++;
        if (formData.sorts.niv3 > 0) niveauxUtilises++;
        if (formData.sorts.niv4 > 0) niveauxUtilises++;

        nouveauxPierres = 10 + (niveauxUtilises * 2);

      } else if (competence.nom === "Cérémonialiste" || competence.nom === "Ritualiste") {
        nouveauxPierres -= 10;
      } else if (competence.nom === "Initié") {
        nouveauxPierres -= 20;
      }

      if (competence.nom.includes("Transcendance")) {
        if (competence.nom === "Transcendance niv.1") nouveauxPierres -= 2;
        if (competence.nom === "Transcendance niv.2") nouveauxPierres -= 4;
        if (competence.nom === "Transcendance niv.3") nouveauxPierres -= 8;
      }
    }

    setFormData({
      ...formData,
      competences: formData.competences.filter((_, i) => i !== index),
      pointsDepenses: competencePayeeAvecGratuite ? formData.pointsDepenses : Math.max(0, formData.pointsDepenses - (comp.cout || 0)),
      competencesGratuitesUtilisees: competencePayeeAvecGratuite ? Math.max(0, formData.competencesGratuitesUtilisees - 1) : formData.competencesGratuitesUtilisees,
      pierresDeVie: nouveauxPierres
    });
  };

  /* ───────── Écoles, sortilèges et rituels ───────── */
  const nomsCompetences = formData.competences.map((c) => c.nom);
  const choixMagie: ChoixMagie = ecolesRituelsFiche({
    ecoles: formData.ecolesMagie || [],
    ecolesRit: formData.ecolesRituelsMagie || [],
    sorts: formData.sortsChoisis || [],
    rituels: formData.rituelsChoisis || [],
  });
  const sortsSansNom = choixMagie.sorts.length === 0
    ? formData.sorts.niv1 + formData.sorts.niv2 + formData.sorts.niv3 + formData.sorts.niv4
    : 0;
  const niveauxMaitrises = (x: { niv1: number; niv2: number; niv3: number; niv4: number }) =>
    [x.niv1, x.niv2, x.niv3, x.niv4].filter((n) => n > 0).length;

  /** Enregistre la sélection ; recalcule coût, niveaux gratuits et Pierres de Vie quand les sorts changent. */
  const appliquerChoixMagie = (choix: ChoixMagie): boolean => {
    const maj = { ecolesMagie: choix.ecoles, ecolesRituelsMagie: choix.ecolesRit || [], sortsChoisis: choix.sorts, rituelsChoisis: choix.rituels };
    if (choix.sorts.join() === choixMagie.sorts.join()) {
      setFormData({ ...formData, ...maj });
      return true;
    }
    const newSorts = compterSorts(choix.sorts);
    const newCoutSorts = coutSortsChoisis(choix.sorts);
    // Budget de points restant hors sorts (les compétences ont déjà consommé pointsDepenses)
    const budgetPoints = formData.pointsCreation - formData.pointsDepenses;
    let nouveauxNiveauxGratuitsUtilises = 0;
    if (newCoutSorts > budgetPoints) {
      nouveauxNiveauxGratuitsUtilises = newCoutSorts - budgetPoints;
      if (nouveauxNiveauxGratuitsUtilises > niveauxSortsGratuitsDisponibles) {
        toast.error(L("Points de création et niveaux gratuits insuffisants !", "Not enough creation points and free levels!", "Onvoldoende creatiepunten en gratis niveaus!"));
        return false;
      }
    }
    // Tisseur / Clerc : +2 Pierres de Vie par niveau de sorts maîtrisé
    let nouveauxPierres = formData.pierresDeVie;
    if (nomsCompetences.some((n) => n === "Tisseur" || n === "Clerc")) {
      nouveauxPierres += 2 * (niveauxMaitrises(newSorts) - niveauxMaitrises(formData.sorts));
    }
    setFormData({
      ...formData,
      ...maj,
      sorts: newSorts,
      pierresDeVie: Math.max(0, nouveauxPierres),
      niveauxSortsGratuitsUtilises: nouveauxNiveauxGratuitsUtilises,
    });
    return true;
  };

  const changerEcoleMagie = (index: number, ecoleId: string) => {
    const ecoles = [...choixMagie.ecoles];
    if (ecoleId) ecoles[index] = ecoleId;
    else ecoles.splice(index, 1);
    appliquerChoixMagie(nettoyerChoix({ ...choixMagie, ecoles: ecoles.filter(Boolean) }, nomsCompetences, formData.espece));
  };

  const changerEcoleRituel = (index: number, ecoleId: string) => {
    const ecolesRit = [...(choixMagie.ecolesRit || [])];
    if (ecoleId) ecolesRit[index] = ecoleId;
    else ecolesRit.splice(index, 1);
    // Les rituels d'une école de rituels retirée partent avec elle ; les sortilèges ne sont pas touchés.
    const gardees = ecolesRit.filter(Boolean);
    appliquerChoixMagie(nettoyerChoix({
      ...choixMagie,
      ecolesRit: gardees,
      rituels: choixMagie.rituels.filter((id) => gardees.includes(ecoleDe(id)) || ["arcanes", "alchimie"].includes(ecoleDe(id))),
    }, nomsCompetences, formData.espece));
  };

  const basculerSort = (sortId: string) => {
    const retire = choixMagie.sorts.includes(sortId);
    const verdict = retire ? sortRetirable(sortId, choixMagie) : sortAjoutable(sortId, choixMagie, nomsCompetences, formData.espece);
    if (!verdict.ok) {
      if (verdict.raison) toast.error(verdict.raison[language]);
      return;
    }
    appliquerChoixMagie({
      ...choixMagie,
      sorts: retire ? choixMagie.sorts.filter((id) => id !== sortId) : [...choixMagie.sorts, sortId],
    });
  };

  const basculerRituel = (rituelId: string) => {
    const retire = choixMagie.rituels.includes(rituelId);
    if (!retire) {
      const verdict = rituelAjoutable(rituelId, choixMagie, nomsCompetences, formData.espece);
      if (!verdict.ok) {
        if (verdict.raison) toast.error(verdict.raison[language]);
        return;
      }
    }
    appliquerChoixMagie({
      ...choixMagie,
      rituels: retire ? choixMagie.rituels.filter((id) => id !== rituelId) : [...choixMagie.rituels, rituelId],
    });
  };

  // Une compétence retirée ou une espèce changée peut fermer une école : on retire les choix devenus invalides.
  useEffect(() => {
    const propre = nettoyerChoix(choixMagie, nomsCompetences, formData.espece);
    if (!memeChoix(propre, choixMagie)) appliquerChoixMagie(propre);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nomsCompetences.join("|"), formData.espece]);

  const handleAnnulerCreation = () => {
    const hasData = formData.nomTO || formData.nomTI || formData.espece || formData.competences.length > 0;

    if (hasData) {
      const confirmer = window.confirm("Voulez-vous supprimer le brouillon en cours ? (Cliquez sur Annuler pour conserver le brouillon)");
      if (confirmer) {
        localStorage.removeItem('personnage_en_cours');
        toast.info("Brouillon supprimé");
      } else {
        toast.info("Brouillon conservé pour plus tard");
      }
    }

    setShowForm(false);
  };

  const sauvegarderPersonnage = async () => {
    if (!formData.nomTO.trim() || !formData.nomTI.trim()) {
      toast.error("Les noms TO et TI sont requis");
      return;
    }

    if (!formData.espece) {
      toast.error("Vous devez choisir une espèce");
      return;
    }

    // Compétences obligatoires imposées par les origines de la faction
    const manquantes = obligationsFaction.filter(o => !o.satisfaite);
    if (manquantes.length > 0) {
      const o = manquantes[0];
      toast.error(`${o.origine} — ${L(o.libelle.fr, o.libelle.en, o.libelle.nl)} : ${o.parmi.join(", ")}`);
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      toast.error("Une adresse email valide est requise");
      return;
    }

    const nouveauPersonnage: Personnage = {
      id: editId || crypto.randomUUID(),
      ...formData,
      marqueIndividuelle: marqueForcee || formData.marqueIndividuelle || "",
      marqueIndividuelleDetail:
        (marqueForcee || formData.marqueIndividuelle) === MARQUE_AUTRE
          ? (formData.marqueIndividuelleDetail || "").trim()
          : ""
    };

    // Mode édition / évolution d'une fiche existante
    if (editId) {
      const { error } = await supabase
        .from("personnages")
        .update({
          nom: nouveauPersonnage.nomTI,
          prenom: nouveauPersonnage.nomTO,
          faction: nouveauPersonnage.faction || null,
          espece: nouveauPersonnage.espece,
          email: nouveauPersonnage.email,
          // L'Organisation corrige sans invalider la fiche ; les autres la resoumettent.
          statut: estOrga && ficheMeta ? (ficheMeta.statut as any) : "soumis",
          data: { ...nouveauPersonnage, evenementsParticipes } as any,
        })
        .eq("id", editId);
      if (error) {
        toast.error(error.message);
        return;
      }
      setFicheMeta((m) => (m ? { ...m, statut: "soumis" } : m));
      toast.success(
        L(
          "Fiche mise à jour et soumise à validation de l'Organisation.",
          "Sheet updated and submitted for the Organisation's approval.",
          "Blad bijgewerkt en ingediend ter goedkeuring van de Organisatie.",
        ),
      );
      return;
    }

    // Générer la fiche de personnage HTML complète pour l'email
    const especeData = especes.find(e => e.nom === nouveauPersonnage.espece);
    const factionData = factions.find(f => f.nom === nouveauPersonnage.faction);
    const factionInterdit = (() => {
      if (!factionData || !factionData.titres) return 'Aucun';
      const interdits: string[] = [];
      factionData.titres.forEach(titreNom => {
        const titre = titresCarrieres.find(tc => tc.nom === titreNom);
        if (titre && titre.incompatible) {
          const incompatibles = titre.incompatible.split(',').map(s => s.trim());
          interdits.push(...incompatibles);
        }
      });
      return interdits.length > 0 ? interdits.join(' + ') : 'Aucun';
    })();

    const sheetHTML = generateCharacterSheetHTML({
      nom: nouveauPersonnage.nomTI,
      prenom: nouveauPersonnage.nomTO,
      faction: nouveauPersonnage.faction,
      espece: nouveauPersonnage.espece,
      competences: nouveauPersonnage.competences.map(c => c.nom),
      pvTotal: nouveauPersonnage.pv,
      paTotal: nouveauPersonnage.pa,
      scoreBagarre: nouveauPersonnage.scoreBagarre,
      email: nouveauPersonnage.email,
      pierresDeVie: nouveauPersonnage.pierresDeVie,
      abime: nouveauPersonnage.abime,
      goOrigine: nouveauPersonnage.goOrigine,
      especeGratuit: especeData?.gratuit,
      especeInterdit: especeData?.interdit,
      factionInterdit: factionInterdit,
      origines: factionData?.origines || undefined,
      marqueCollective: factionData?.marque_collective || undefined,
      marqueCollectiveDetail: factionData?.marque_collective_detail || undefined,
      marqueIndividuelle: nouveauPersonnage.marqueIndividuelle || undefined,
      marqueIndividuelleDetail: nouveauPersonnage.marqueIndividuelleDetail || undefined,
      glandeDraconique: nouveauPersonnage.glandeDraconique || undefined,
      sorts: nouveauPersonnage.sorts,
      ecolesMagie: nouveauPersonnage.ecolesMagie,
      ecolesRituelsMagie: nouveauPersonnage.ecolesRituelsMagie,
      sortsChoisis: nouveauPersonnage.sortsChoisis,
      rituelsChoisis: nouveauPersonnage.rituelsChoisis,
      afficherSortilleges: nouveauPersonnage.afficherSortilleges,
    }, language, t);

    if (!await preview(sheetHTML, L("Enregistrer et envoyer les PDF", "Save and send PDFs", "Opslaan en PDF’s verzenden"))) return;

    setPersonnages([...personnages, nouveauPersonnage]);
    setShowForm(false);

    // Nettoyer le localStorage après sauvegarde réussie
    localStorage.removeItem('personnage_en_cours');

    setFormData({
      nomTO: "",
      nomTI: "",
      faction: "",
      espece: "",
      origine: "",
      goOrigine: 0,
      pa: 0,
      pv: 1,
      abime: 10,
      abimeMax: 10,
      scoreBagarre: 1,
      foi: 1,
      pointsCreation: 12,
      pointsDepenses: 0,
      competences: [],
      sorts: { niv1: 0, niv2: 0, niv3: 0, niv4: 0 },
      ecolesMagie: [],
      ecolesRituelsMagie: [],
      sortsChoisis: [],
      rituelsChoisis: [],
      pierresDeVie: 0,
      materielTO: [],
      email: "",
      nbEvenements: 0,

      afficherSortilleges: false,
      competencesGratuitesUtilisees: 0,
      niveauxSortsGratuitsUtilises: 0,
      chamanismeTatoueur: "",
      marqueIndividuelle: "",
      marqueIndividuelleDetail: ""
    });
    setEvenementsParticipes([]);
    setRecapitulatif([]);


    toast.success(L("Personnage créé avec succès.", "Character created successfully.", "Personage succesvol aangemaakt."));

    // Extraire uniquement le contenu du body pour l'email (pas le DOCTYPE/head)
    const bodyMatch = sheetHTML.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    const sheetBodyHTML = bodyMatch ? bodyMatch[1] : sheetHTML;

    // Génération du PDF de la fiche (pièce jointe email, non bloquant)
    let pdfBase64: string | null = null;
    try {
      pdfBase64 = await generateCharacterSheetPdfBase64(sheetHTML);
    } catch (pdfErr) {
      console.error("Erreur de génération du PDF:", pdfErr);
    }

    // Sauvegarde en base de données (non bloquant)
    try {
      const { error: dbError } = await supabase.from("personnages").insert({
        nom: nouveauPersonnage.nomTI,
        prenom: nouveauPersonnage.nomTO,
        faction: nouveauPersonnage.faction || null,
        espece: nouveauPersonnage.espece,
        email: nouveauPersonnage.email,
        statut: "soumis",
        xp: 0,
        data: { ...nouveauPersonnage, evenementsParticipes } as any,
      });
      if (dbError) {
        console.error("Erreur de sauvegarde personnage:", dbError);
      }
    } catch (dbErr) {
      console.error("Erreur de sauvegarde personnage:", dbErr);
    }

    // Envoi d'email non-bloquant
    try {
      const { data: emailResult, error: emailError } = await supabase.functions.invoke("send-character-email", {
        body: {
          nomTO: nouveauPersonnage.nomTO,
          nomTI: nouveauPersonnage.nomTI,
          contactEmail: nouveauPersonnage.email,
          faction: nouveauPersonnage.faction,
          espece: nouveauPersonnage.espece,
          origine: nouveauPersonnage.origine,
          pv: nouveauPersonnage.pv,
          pa: nouveauPersonnage.pa,
          scoreBagarre: nouveauPersonnage.scoreBagarre,
          abime: nouveauPersonnage.abime,
          abimeMax: nouveauPersonnage.abimeMax,
          pierresDeVie: nouveauPersonnage.pierresDeVie,
          foi: nouveauPersonnage.foi,
          competences: nouveauPersonnage.competences,
          sorts: nouveauPersonnage.sorts,
          pointsCreation: nouveauPersonnage.pointsCreation,
          pointsDepenses: Math.max(
            0,
            nouveauPersonnage.pointsDepenses +
              (nouveauPersonnage.sorts.niv1 + nouveauPersonnage.sorts.niv2 * 2 + nouveauPersonnage.sorts.niv3 * 3 + nouveauPersonnage.sorts.niv4 * 4) -
              (nouveauPersonnage.niveauxSortsGratuitsUtilises || 0)
          ),
          characterSheetHTML: sheetBodyHTML,
          pdfBase64,
          language,
        },
      });

      if (emailError || !emailResult?.success) {
        console.error("Erreur d'envoi d'email personnage:", emailError);
        toast.error(L(
          "Fiche enregistrée, mais l'email de notification n'a pas pu être envoyé. Préviens l'organisation.",
          "Sheet saved, but the notification email could not be sent. Please inform the organisers.",
          "Blad opgeslagen, maar de meldingsmail kon niet worden verzonden. Verwittig de organisatie."
        ));
      } else {
        toast.success(L("PDF envoyé au joueur et à l’organisation.", "PDF sent to the player and organisers.", "PDF verzonden naar de speler en de organisatie."));
      }
    } catch (emailErr) {
      console.error("Erreur d'envoi d'email personnage:", emailErr);
      toast.error(L(
        "Fiche enregistrée, mais l'email de notification n'a pas pu être envoyé. Préviens l'organisation.",
        "Sheet saved, but the notification email could not be sent. Please inform the organisers.",
        "Blad opgeslagen, maar de meldingsmail kon niet worden verzonden. Verwittig de organisatie."
      ));
      // Ne pas bloquer - le personnage est déjà sauvegardé
    }
  };

  // Grouper les compétences par catégorie
  const categoriesCompetences = Array.from(new Set(competencesDisponibles.map(c => c.categorie)));

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {previewDialog}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <Scroll className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-primary">
                {editId
                  ? `${formData.nomTO} ${formData.nomTI}`.trim() ||
                    L("Gestion de la fiche", "Sheet management", "Bladbeheer")
                  : t('characters.title')}
              </h1>
              {editId && ficheMeta && (
                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">
                  {ficheMeta.statut} · {ficheMeta.xp} XP
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <LanguageSwitcher />
              <BlankCharacterSheet />
              {!showForm && !editId && (
                <Button onClick={() => setShowForm(true)} className="gap-2">
                  <Plus className="h-5 w-5" />
                  {t('characters.create')}
                </Button>
              )}
              <GuideButton />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {chargementFiche && (
          <p className="text-muted-foreground mb-4">{L("Chargement de la fiche…", "Loading the sheet…", "Blad laden…")}</p>
        )}
        {editId && ficheRemiseANiveau && (
          <div role="alert" className="relative mb-6 rounded-lg border-2 border-destructive bg-white p-4 pr-10 text-sm font-medium text-destructive">
            <button
              type="button"
              onClick={fermerAvisRemiseANiveau}
              aria-label={L("Fermer", "Close", "Sluiten")}
              className="absolute right-2 top-2 rounded p-1 hover:bg-destructive/10"
            >
              <X className="h-4 w-4" />
            </button>
            {L(
              "Suite à une mise à jour, votre fiche a peut-être été remise à niveau. Cela peut signifier qu'une compétence gratuite a été ajoutée et/ou qu'une compétence erronée a été retirée. Les points de compétence liés à toute annulation sont bien entendu remboursés dans votre décompte. Dans ce cas, la gestion de votre fiche de personnage vous permet de reprendre une ou plusieurs nouvelles compétences. Merci de votre compréhension, l'équipe Orga.",
              "Following an update, your sheet may have been brought up to date. This may mean that a free skill has been added and/or that an incorrect skill has been removed. The skill points linked to any cancellation are, of course, refunded in your count. In that case, your character sheet management lets you take one or more new skills. Thank you for your understanding, the Orga team.",
              "Na een update is je blad mogelijk bijgewerkt. Dit kan betekenen dat een gratis vaardigheid werd toegevoegd en/of dat een foutieve vaardigheid werd verwijderd. De vaardigheidspunten van elke geannuleerde keuze worden uiteraard terugbetaald in je telling. In dat geval kun je via het beheer van je personageblad één of meer nieuwe vaardigheden kiezen. Bedankt voor je begrip, het Orga-team.",
            )}
          </div>
        )}
        {editId && !chargementFiche && showForm && (
          <div className="mb-6 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
            {L(
              "Vous modifiez une fiche existante : cochez les nouveaux épisodes auxquels le personnage a participé, ajustez compétences et sorts, puis enregistrez pour soumettre l'évolution à validation.",
              "You are editing an existing sheet: tick the new episodes the character attended, adjust skills and spells, then save to submit the evolution for approval.",
              "Je bewerkt een bestaand blad: vink de nieuwe episodes aan, pas vaardigheden en spreuken aan en sla op om de evolutie ter goedkeuring in te dienen.",
            )}
          </div>
        )}
        {editId && !chargementFiche && showForm && magieAChoisir(formData) && (
          <div role="status" data-testid="avis-magie" className="mb-6 rounded-lg border-2 border-primary bg-primary/10 p-4 text-sm space-y-3">
            <p className="font-semibold">
              {L(
                "Nouveau : choisissez vos écoles, sortilèges et rituels",
                "New: choose your schools, spells and rituals",
                "Nieuw: kies je scholen, spreuken en rituelen",
              )}
            </p>
            <p>
              {L(
                "Votre fiche a été rechargée avec la dernière mise à jour : tout ce que vous aviez encodé est conservé. Il vous reste à sélectionner vos écoles de magie, vos sorts et vos rituels, puis à enregistrer. Inutile de recréer votre personnage.",
                "Your sheet has been reloaded with the latest update: everything you entered is kept. You only need to select your schools of magic, spells and rituals, then save. There is no need to recreate your character.",
                "Je blad is herladen met de laatste update: alles wat je had ingevuld blijft bewaard. Je hoeft alleen nog je magiescholen, spreuken en rituelen te kiezen en op te slaan. Je personage opnieuw aanmaken is niet nodig.",
              )}
            </p>
            <Button type="button" size="sm" onClick={allerALaMagie}>
              {L("Choisir mes sorts et rituels", "Choose my spells and rituals", "Mijn spreuken en rituelen kiezen")}
            </Button>
          </div>
        )}
        {showForm ? (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Formulaire principal */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="ornament-border">
                <CardHeader>
                  <CardTitle>{t('characters.events')}</CardTitle>
                  <CardDescription>
                    {t('characters.eventsDescription')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Label>{t('characters.eventsCompleted')}</Label>
                  {evenementsDispo.filter(e => e.statut !== "a_venir" && e.statut !== "annule").length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      {language === "en" ? "No past episode registered yet." : language === "nl" ? "Nog geen afgelopen episode geregistreerd." : "Aucun épisode passé enregistré pour le moment."}
                    </p>
                  )}
                  <div className="space-y-2">
                    {evenementsDispo
                      .filter(e => e.statut !== "a_venir" && e.statut !== "annule")
                      .map((e) => {
                        const checked = evenementsParticipes.includes(e.id);
                        return (
                          <label key={e.id} className="flex items-start gap-3 border border-border/60 rounded px-3 py-2 cursor-pointer">
                            <input
                              type="checkbox"
                              className="mt-1 accent-primary"
                              checked={checked}
                              onChange={(ev) => {
                                const next = ev.target.checked
                                  ? [...evenementsParticipes, e.id]
                                  : evenementsParticipes.filter(id => id !== e.id);
                                if (!ev.target.checked) {
                                  const dispo = next.length * 2;
                                  if (formData.competencesGratuitesUtilisees > dispo || formData.niveauxSortsGratuitsUtilises > dispo) {
                                    toast.error(L(
                                      "Retire d'abord des compétences ou sorts gratuits : cet événement les finance.",
                                      "First remove free skills or spells: this event pays for them.",
                                      "Verwijder eerst gratis vaardigheden of spreuken: dit evenement betaalt ze."
                                    ));
                                    return;
                                  }
                                }
                                setEvenementsParticipes(next);
                                setFormData(fd => ({ ...fd, nbEvenements: next.length }));
                              }}
                            />
                            <span className="text-sm">
                              <span className="font-medium">{nomEvenement(e)}</span>
                              <span className="block text-xs text-muted-foreground">
                                {datesEvenement(e)}{e.lieu ? ` · ${e.lieu}` : ""}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                  </div>

                  <p className="text-sm">
                    {t('characters.eventsCompleted')}: <strong>{formData.nbEvenements}</strong>
                    {" · "}
                    {language === "en" ? "Free skills" : language === "nl" ? "Gratis vaardigheden" : "Compétences gratuites"}: <strong>{formData.nbEvenements * 2}</strong>
                  </p>

                  {evenementsDispo.filter(e => e.statut === "a_venir").length > 0 && (
                    <div className="text-xs text-muted-foreground border-t border-border pt-2">
                      {language === "en" ? "Next episode: " : language === "nl" ? "Volgende episode: " : "Prochain épisode : "}
                      {evenementsDispo.filter(e => e.statut === "a_venir").map(e => `${nomEvenement(e)} (${datesEvenement(e)})`).join(", ")}
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground">
                    {t('characters.eventsNote')}
                  </p>
                </CardContent>

              </Card>

              <Card className="ornament-border">
                <CardHeader>
                  <CardTitle>{t('characters.basicInfo')}</CardTitle>
                  <CardDescription>
                    {t('characters.creationPoints')}: {pointsRestants}/{formData.pointsCreation}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nomTO">{t('characters.nameTO')}</Label>
                      <Input
                        id="nomTO"
                        value={formData.nomTO}
                        onChange={(e) => setFormData({ ...formData, nomTO: e.target.value })}
                        placeholder={t('characters.nameTOPlaceholder')}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nomTI">{t('characters.nameTI')}</Label>
                      <Input
                        id="nomTI"
                        value={formData.nomTI}
                        onChange={(e) => setFormData({ ...formData, nomTI: e.target.value })}
                        placeholder={t('characters.nameTIPlaceholder')}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="faction">{t('characters.faction')}</Label>
                    <Select
                      disabled={champVerrouille}
                      value={formData.faction || "__test__"}
                      onValueChange={(value) => setFormData({ ...formData, faction: value === "__test__" ? "" : value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('characters.factionNone')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__test__">{L("Spécial – essai sans faction", "Special – test without a faction", "Speciaal – testen zonder factie")}</SelectItem>
                        {factions.map((faction) => (
                          <SelectItem key={faction.nom} value={faction.nom} disabled={estConnecte === false}>
                            {faction.nom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {estConnecte === false && (
                      <p className="text-sm text-destructive">
                        {L(
                          "Sans compte, seul « Spécial – essai sans faction » est possible. Pour rejoindre une faction et créer votre vrai personnage, créez votre compte, validez-le via l'email reçu, puis connectez-vous.",
                          "Without an account, only “Special – test without a faction” is available. To join a faction and create your real character, create your account, confirm it via the email you receive, then sign in.",
                          "Zonder account is enkel “Speciaal – testen zonder factie” mogelijk. Om je bij een factie aan te sluiten en je echte personage te maken, maak je een account aan, bevestig je het via de ontvangen e-mail en meld je je aan.",
                        )}{" "}
                        <Link to="/auth?next=/personnages" className="underline font-semibold">{L("Créer mon compte / me connecter", "Create my account / sign in", "Account aanmaken / aanmelden")}</Link>
                      </p>
                    )}
                    {formData.faction && originesFaction.length === 0 && (factionCourante?.titres?.length || 0) > 0 && (
                      <p className="text-xs text-muted-foreground">
                        {L("Titres de cette faction", "Titles of this faction", "Titels van deze factie")} : {factionCourante?.titres?.join(", ")}
                      </p>
                    )}
                    {formData.faction && (originesFaction.length > 0 || marqueCollectiveFaction) && (
                      <div className="mt-2 space-y-2 rounded-lg border border-primary/25 bg-primary/5 p-3">
                        <p className="text-sm font-semibold text-primary">
                          {L("Ce que votre faction impose", "What your faction imposes", "Wat uw factie oplegt")}
                        </p>
                        {originesFaction.map((nom) => {
                          const o = getOrigine(nom);
                          return (
                            <div key={nom} className="space-y-0.5">
                              <p className="text-sm font-medium">{TF(nom)}</p>
                              {o?.description && <p className="text-xs text-muted-foreground">{TF(o.description)}</p>}
                              {o?.especes && o.especes !== "-" && (
                                <p className="text-xs"><strong>{L("Espèces", "Species", "Soorten")} :</strong> {TF(o.especes)}</p>
                              )}
                              {o?.limitations && o.limitations !== "-" && (
                                <p className="text-xs text-destructive"><strong>{L("Limitations", "Limitations", "Beperkingen")} :</strong> {TF(o.limitations)}</p>
                              )}
                              {o?.prerequis && o.prerequis !== "-" && (
                                <p className="text-xs"><strong>{L("Prérequis", "Prerequisites", "Vereisten")} :</strong> {TF(o.prerequis)}</p>
                              )}
                            </div>
                          );
                        })}
                        {marqueCollectiveFaction && (() => {
                          const m = getMarqueCollective(marqueCollectiveFaction);
                          return (
                            <div className="space-y-0.5 border-t border-primary/20 pt-2">
                              <p className="text-sm font-medium">
                                {L("Marque collective", "Collective Mark", "Collectief Merk")} : {TF(marqueCollectiveFaction)}
                              </p>
                              {m?.pourQui && <p className="text-xs text-muted-foreground">{TF(m.pourQui)}</p>}
                              {m?.interdits && <p className="text-xs text-destructive">{TF(m.interdits)}</p>}
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>


                  <SpeciesSelector value={formData.espece} onChange={changerEspece} />

                  {formData.espece === "Draconide" && (
                    <div className="space-y-2 p-3 border-2 border-primary/40 rounded-md bg-primary/5">
                      <Label htmlFor="glande" className="font-bold text-primary">
                        {L("Type de glandes draconiques (obligatoire)", "Draconic gland type (required)", "Type drakenklieren (verplicht)")}
                      </Label>
                      <Select
                        value={formData.glandeDraconique || ""}
                        onValueChange={(value) => setFormData({ ...formData, glandeDraconique: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={L("Choisir la couleur de vos glandes…", "Choose the colour of your glands…", "Kies de kleur van uw klieren…")}>
                            {formData.glandeDraconique
                              ? (() => {
                                  const g = getGlande(formData.glandeDraconique);
                                  return g ? `${glandeTexte(g, language).couleur} — « ${g.annonce} »` : formData.glandeDraconique;
                                })()
                              : undefined}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="max-h-[400px]">
                          {glandesDraconiques.map((g) => (
                            <SelectItem key={g.couleur} value={g.couleur}>
                              <div className="flex flex-col">
                                <span className="font-medium">{glandeTexte(g, language).couleur} — {glandeTexte(g, language).crachat} (« {g.annonce} »)</span>
                                <span className="text-xs text-muted-foreground line-clamp-2">{L("Résistance", "Resistance", "Weerstand")} : {glandeTexte(g, language).resistance}</span>
                                <span className="text-xs text-destructive line-clamp-2">{L("Sensibilité", "Vulnerability", "Gevoeligheid")} : {glandeTexte(g, language).sensibilite}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formData.glandeDraconique && (() => {
                        const g = getGlande(formData.glandeDraconique);
                        if (!g) return null;
                        const tx = glandeTexte(g, language);
                        return (
                          <div className="rounded-md border bg-background/70 p-3 space-y-1 text-xs">
                            <p className="font-bold text-primary text-sm">
                              {tx.couleur} — {L("ce que cela fait en jeu", "what it does in play", "wat dit in het spel doet")}
                            </p>
                            <p>
                              <span className="font-semibold">{L("Crachat", "Spit", "Spuwsel")} :</span>{" "}
                              {tx.crachat} (« {g.annonce} », 1×/{L("jour", "day", "dag")})
                            </p>
                            <p>
                              <span className="font-semibold">{L("Résistance et particularité", "Resistance and particularity", "Weerstand en eigenheid")} :</span>{" "}
                              {tx.resistance}
                            </p>
                            <p className="text-destructive">
                              <span className="font-semibold">{L("Sensibilité (malus symétrique)", "Vulnerability (symmetrical penalty)", "Gevoeligheid (symmetrische malus)")} :</span>{" "}
                              {tx.sensibilite}
                            </p>
                            {tx.note && (
                              <p className="text-amber-600 dark:text-amber-400 flex items-start gap-1">
                                <AlertCircle className="h-3 w-3 mt-0.5 shrink-0" />
                                {tx.note}
                              </p>
                            )}
                          </div>
                        );
                      })()}
                      <p className="text-xs text-muted-foreground italic">
                        {L("Choix définitif à la création. Background à envoyer 2 mois avant le GN à steampunk.barok@gmail.com.", "Final choice at creation. Background to be sent two months before the event to steampunk.barok@gmail.com.", "Definitieve keuze bij de creatie. Achtergrond twee maanden voor het evenement te sturen naar steampunk.barok@gmail.com.")}
                      </p>
                    </div>
                  )}

                  {/* MARQUE INDIVIDUELLE DE DESTINÉE */}
                  {formData.espece && (
                    <div className="space-y-2 p-3 border rounded-md bg-muted/30">
                      <Label className="font-bold text-primary">
                        {L("Marque individuelle de Destinée", "Individual Mark of Destiny", "Individueel Lotsmerk")}
                      </Label>
                      {marqueForcee ? (
                        <div className="space-y-1">
                          <p className="text-sm font-medium">
                            {TF(marqueForcee)} — {L("imposée par votre espèce", "imposed by your species", "opgelegd door uw soort")}
                          </p>
                          {(() => {
                            const m = getMarqueIndividuelle(marqueForcee);
                            return (
                              <>
                                {m?.pourQui && <p className="text-xs text-muted-foreground">{TF(m.pourQui)}</p>}
                                {m?.interdits && <p className="text-xs text-destructive">{TF(m.interdits)}</p>}
                              </>
                            );
                          })()}
                        </div>
                      ) : (
                        <>
                          <Select
                            value={formData.marqueIndividuelle || "__aucune__"}
                            onValueChange={(value) =>
                              setFormData({ ...formData, marqueIndividuelle: value === "__aucune__" ? "" : value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder={L("Aucune Marque", "No Mark", "Geen Merk")} />
                            </SelectTrigger>
                            <SelectContent className="max-h-[400px]">
                              <SelectItem value="__aucune__">{L("Aucune Marque", "No Mark", "Geen Merk")}</SelectItem>
                              {marquesIndividuellesFiltrees(formData.espece, originesFaction, marqueCollectiveFaction || undefined)
                                .filter(({ marque }) => !marque.imposeePourEspece)
                                .map(({ marque, verdict }) => (
                                  <SelectItem key={marque.nom} value={marque.nom} disabled={!verdict.ok}>
                                    <div className="flex flex-col max-w-[520px]">
                                      <span className="font-medium">{TF(marque.nom)}</span>
                                      <span className="text-xs text-muted-foreground line-clamp-2">{TF(marque.pourQui)}</span>
                                      {!verdict.ok && <span className="text-xs text-destructive">{verdict.raison}</span>}
                                    </div>
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                          {formData.marqueIndividuelle && (() => {
                            const m = getMarqueIndividuelle(formData.marqueIndividuelle);
                            if (!m) return null;
                            return (
                              <div className="space-y-1 pt-1">
                                {m.citation && <p className="text-sm italic">« {TF(m.citation)} »</p>}
                                <p className="text-xs">{TF(m.pourQui)}</p>
                                {m.interdits && <p className="text-xs text-destructive">{TF(m.interdits)}</p>}
                              </div>
                            );
                           })()}
                          {formData.marqueIndividuelle === "Téphromancie" && (
                            <p className="text-xs text-primary font-medium pt-1">
                              {L(
                                "Vos Pierres de Vie sont automatiquement transformées en Obsidiennes de la Mort : aucune Pierre de Vie n'est conservée.",
                                "Your Life Stones are automatically turned into Death Obsidians: no Life Stones are kept.",
                                "Uw Levensstenen worden automatisch omgezet in Obsidianen van de Dood: er blijven geen Levensstenen over."
                              )}
                            </p>
                          )}
                        </>
                      )}
                      {formData.marqueIndividuelle === MARQUE_AUTRE && (
                        <div className="space-y-1 pt-1">
                          <Label htmlFor="marqueAutre">
                            {L("Décrivez votre Marque personnelle", "Describe your personal Mark", "Beschrijf uw persoonlijke Merk")}
                          </Label>
                          <Textarea
                            id="marqueAutre"
                            rows={3}
                            value={formData.marqueIndividuelleDetail || ""}
                            onChange={(e) => setFormData({ ...formData, marqueIndividuelleDetail: e.target.value })}
                            placeholder={L(
                              "En cas d'hésitation ou sans idée précise, écrivez « Je contacterai l'Orga » : nous en discuterons ensemble.",
                              "If you hesitate or have no precise idea, write \"I will contact the Orga\": we will discuss it together.",
                              "Bij twijfel of zonder duidelijk idee, schrijf \"Ik neem contact op met de Orga\": we bespreken het samen.",
                            )}
                          />
                          <p className="text-xs text-muted-foreground">
                            {L(
                              "Ce texte apparaîtra dans le récapitulatif et sur la fiche générée.",
                              "This text will appear in the summary and on the generated sheet.",
                              "Deze tekst verschijnt in de samenvatting en op het gegenereerde blad.",
                            )}
                          </p>
                        </div>
                      )}
                      <p className="text-xs text-amber-600 dark:text-amber-400 flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 mt-0.5 shrink-0" />
                        {L(
                          "Toute Marque doit être validée par l'Orga, deux mois avant l'événement.",
                          "Every Mark must be approved by the Orga, two months before the event.",
                          "Elk Merk moet twee maanden voor het evenement door de Orga worden goedgekeurd.",
                        )}
                      </p>
                    </div>
                  )}




                  <div className="space-y-2">
                    <Label htmlFor="origine">{t('characters.origin')}</Label>
                    <Select
                      value={formData.origine}
                      onValueChange={(value) => {
                        const goValues: { [key: string]: number } = {
                          "Parlos": 12,
                          "Îles éparses": 6,
                          "Nations du Dominion": 6,
                          "Nations extérieures": 6,
                          "Extraplanaire": 2
                        };
                        setFormData({
                          ...formData,
                          origine: value,
                          goOrigine: goValues[value] || 0
                        });
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('characters.originPlaceholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Parlos">{translateGameData("Parlos", 'origine', language)} (12 GO)</SelectItem>
                        <SelectItem value="Îles éparses">{translateGameData("Îles éparses", 'origine', language)} (6 GO)</SelectItem>
                        <SelectItem value="Nations du Dominion">{translateGameData("Nations du Dominion", 'origine', language)} (6 GO)</SelectItem>
                        <SelectItem value="Nations extérieures">{translateGameData("Nations extérieures", 'origine', language)} (6 GO)</SelectItem>
                        <SelectItem value="Extraplanaire">{translateGameData("Extraplanaire", 'origine', language)} (2 GO)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="ornament-border">
                <CardHeader>
                  <CardTitle>{t('characters.skills')}</CardTitle>
                  <CardDescription>
                    <div className="space-y-1">
                      <div>{t('characters.skillsRemaining')}: <span className="font-bold text-primary">{pointsRestants}</span></div>
                      {formData.nbEvenements > 0 && (
                        <div className="text-xs bg-accent/30 px-2 py-1 rounded">
                          📚 {t('characters.skillsFree')}: <span className="font-bold text-primary">{competencesGratuitesRestantes}/{competencesGratuitesDisponibles}</span> {t('selection.available')}
                          <div className="text-muted-foreground mt-1">
                            {t('selection.used')}: {formData.competencesGratuitesUtilisees} | {formData.nbEvenements} {t('selection.events')} × 2 {t('selection.skills')}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {obligationsFaction.map((ob) => (
                    <div
                      key={ob.origine}
                      className={`p-3 rounded-lg border text-sm ${ob.satisfaite ? 'border-green-600/40 bg-green-600/10' : 'border-yellow-600/50 bg-yellow-600/10'}`}
                    >
                      <div className="font-semibold">
                        {ob.satisfaite ? '✅' : '⚠️'} {ob.origine} — {L(ob.libelle.fr, ob.libelle.en, ob.libelle.nl)}
                      </div>
                      <div className="text-muted-foreground mt-1">
                        {L("Au choix", "Choose one", "Naar keuze")} : {ob.parmi.join(", ")}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center space-x-2 bg-accent/20 p-3 rounded-lg">
                    <input
                      type="checkbox"
                      id="afficherSortilleges"
                      checked={formData.afficherSortilleges}
                      onChange={(e) => setFormData({ ...formData, afficherSortilleges: e.target.checked })}
                      className="h-4 w-4"
                    />
                    <Label htmlFor="afficherSortilleges" className="text-sm cursor-pointer">
                      {t('selection.showSpells')}
                    </Label>
                  </div>
                  {formData.faction && getInterditsFromFaction().length > 0 && (
                    <div className="text-xs text-destructive bg-destructive/10 p-3 rounded-lg">
                      <strong>{t('selection.forbiddenByFaction')}:</strong> {getInterditsFromFaction().map(i => translateGameData(i, 'competence', language)).join(", ")}
                    </div>
                  )}
                  <Select onValueChange={ajouterCompetence}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('characters.skillsAdd')} />
                    </SelectTrigger>
                    <SelectContent className="max-h-[400px]">
                      {categoriesCompetences.map((categorie) => (
                        <SelectGroup key={categorie}>
                          <SelectLabel>{translateGameData(categorie, 'categorie', language)}</SelectLabel>
                          {competencesDisponibles
                            .filter(c => c.categorie === categorie)
                            .map((comp) => {
                              const interdits = getInterditsFromFaction();
                              const verdictComp = competenceAutorisee(comp, contexteRegles);
                              const isInterdit = !verdictComp.ok || interdits.some(interdit =>
                                comp.nom.toLowerCase().includes(interdit.toLowerCase()) ||
                                interdit.toLowerCase().includes(comp.nom.toLowerCase())
                              );

                              return (
                                <SelectItem
                                  key={comp.nom}
                                  value={comp.nom}
                                  disabled={formData.competences.some(c => c.nom === comp.nom) || isInterdit}
                                >
                                  <div className="flex flex-col">
                                    <span className={`font-medium ${isInterdit ? 'text-destructive' : ''}`}>
                                      {translateGameData(comp.nom, 'competence', language)} ({comp.cout} {t('selection.pts')}) {isInterdit ? `(${t('selection.forbidden')})` : ''}
                                    </span>
                                    {!verdictComp.ok && (
                                      <span className="text-xs text-destructive">{verdictComp.raison}</span>
                                    )}

                                    <span className="text-xs text-muted-foreground">{translateGameData(comp.effet, 'effet', language)}</span>
                                    {comp.prerequis && (
                                      <span className="text-xs text-primary">{t('selection.prerequisites')}: {comp.prerequis.split(' + ').map(p => translateGameData(p.trim(), 'competence', language)).join(' + ')}</span>
                                    )}
                                  </div>
                                </SelectItem>
                              );
                            })}
                        </SelectGroup>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="space-y-2">
                    {formData.competences.map((comp, idx) => {
                      const compData = competencesDisponibles.find(c => c.nom === comp.nom);
                      return (
                        <div key={idx} className="flex flex-col gap-2 bg-accent/20 p-3 rounded-lg">
                          <div className="flex items-start gap-2">
                            <div className="flex-1">
                              <p className="font-medium text-sm">{translateGameData(comp.nom, 'competence', language)} <span className="text-primary">({comp.cout} {t('selection.pts')})</span></p>
                              {compData && (
                                <p className="text-xs text-muted-foreground mt-1">{translateGameData(compData.effet, 'effet', language)}</p>
                              )}
                            </div>
                            <Button onClick={() => retirerCompetence(idx)} variant="ghost" size="icon" className="h-8 w-8">
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          {/* Champ Chamanisme pour Tatoueur */}
                          {comp.nom === "Tatoueur" && (
                            <div className="space-y-1 mt-2 pl-2 border-l-2 border-primary/50">
                              <Label htmlFor="chamanismeTatoueur" className="text-xs">
                                {t('characters.shamanismChosen')}:
                              </Label>
                              <Input
                                id="chamanismeTatoueur"
                                value={formData.chamanismeTatoueur}
                                onChange={(e) => {
                                  setFormData({ ...formData, chamanismeTatoueur: e.target.value });
                                  genererRecapitulatif();
                                }}
                                placeholder={t('characters.shamanismPlaceholder')}
                                className="h-8 text-sm"
                              />
                              <p className="text-xs text-muted-foreground italic">
                                {t('characters.shamanismNote')}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {formData.competences.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <AlertCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>{t('selection.noSkillSelected')}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Écoles, sortilèges et rituels - visible si compétence magique OU case cochée */}
              {(formData.competences.some(c =>
                ["Initié", "Ritualiste", "Tisseur", "Guérisseur", "Clerc", "Cérémonialiste"].includes(c.nom)
              ) || formData.afficherSortilleges) && (
                <div id="section-magie" className="scroll-mt-4">
                <MagieSelector
                  language={language}
                  competences={nomsCompetences}
                  espece={formData.espece}
                  choix={choixMagie}
                  coutSorts={coutSorts}
                  sortsSansNom={sortsSansNom}
                  niveauxGratuitsRestants={niveauxSortsGratuitsRestants}
                  niveauxGratuitsDisponibles={niveauxSortsGratuitsDisponibles}
                  onEcole={changerEcoleMagie}
                  onEcoleRituel={changerEcoleRituel}
                  onSort={basculerSort}
                  onRituel={basculerRituel}
                />
                </div>
              )}

              <Card className="ornament-border">
                <CardHeader>
                  <CardTitle>{t('characters.email')}</CardTitle>
                  <CardDescription>
                    {t('email.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('characters.email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t('characters.emailPlaceholder')}
                      disabled={champVerrouille}
                    />
                    {champVerrouille && (
                      <p className="text-xs text-muted-foreground">
                        {L("Seule l'Organisation peut changer l'email ou la faction d'une fiche existante.", "Only the organisers can change the email or faction of an existing sheet.", "Alleen de organisatie kan het e-mailadres of de factie van een bestaand blad wijzigen.")}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button onClick={sauvegarderPersonnage} className="flex-1 gap-2">
                  <Save className="h-4 w-4" />
                  {editId
                    ? L("Enregistrer et soumettre à validation", "Save and submit for approval", "Opslaan en ter goedkeuring indienen")
                    : t('characters.save')}
                </Button>
                {!editId && (
                  <Button onClick={handleAnnulerCreation} variant="outline">
                    {t('characters.cancel')}
                  </Button>
                )}
              </div>
            </div>

            {/* Récapitulatif */}
            <div className="lg:col-span-1">
              <Card className="ornament-border sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-5 w-5" />
                    {t('characters.summary')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {recapitulatif.length > 0 ? (
                    <div className="bg-muted/30 p-4 rounded-lg font-mono text-xs space-y-1 whitespace-pre-wrap">
                      {recapitulatif.map((ligne, idx) => (
                        ligne.startsWith('!!') ? <div key={idx} className="font-bold text-destructive">{ligne.slice(2)}</div> : <div key={idx}>{ligne}</div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="text-sm">{t('selection.chooseSpecies')}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {personnages.length === 0 ? (
              <Card className="ornament-border text-center py-12">
                <CardContent>
                  <Scroll className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-xl text-muted-foreground mb-4">{t('characters.none')}</p>
                  <Button onClick={() => setShowForm(true)} className="gap-2">
                    <Plus className="h-5 w-5" />
                    {t('characters.createFirst')}
                  </Button>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {L("Curieux des règles avant de commencer ?", "Curious about the rules before you start?", "Benieuwd naar de regels voor je begint?")}{" "}
                    <LienReglesDrive language={language} />
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {personnages.map((perso) => (
                  <Card key={perso.id} className="ornament-border">
                    <CardHeader>
                      <CardTitle>{perso.nomTI}</CardTitle>
                      <CardDescription>
                        {translateGameData(perso.espece, 'espece', language)} {perso.faction && `- ${perso.faction}`}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="bg-muted/50 p-2 rounded text-center">
                          <p className="text-xs text-muted-foreground">{language === 'en' ? 'HP/loc' : 'PV/loc'}</p>
                          <p className="font-bold text-primary">{perso.pv}</p>
                        </div>
                        <div className="bg-muted/50 p-2 rounded text-center">
                          <p className="text-xs text-muted-foreground">{language === 'en' ? 'AP/loc' : 'PA/loc'}</p>
                          <p className="font-bold text-primary">{perso.pa}</p>
                        </div>
                        <div className="bg-muted/50 p-2 rounded text-center">
                          <p className="text-xs text-muted-foreground">{t('summary.brawlScore')}</p>
                          <p className="font-bold text-primary">{perso.scoreBagarre}</p>
                        </div>
                      </div>
                      {perso.espece !== "Êtres Mécaniques" && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{t('summary.abyss')}:</span>
                          <span className="font-bold">{perso.abime}/{perso.abimeMax}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t('card.skills')}:</span>
                        <span className="font-bold">{perso.competences.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{perso.marqueIndividuelle === "Téphromancie" ? t('sheet.deathObsidian') : t('card.lifeStones')}:</span>
                        <span className="font-bold">{perso.pierresDeVie}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t('card.pointsUsed')}:</span>
                        <span className="font-bold">{perso.pointsDepenses}/{perso.pointsCreation}</span>
                      </div>
                       <CharacterSheet
                        character={{
                          nom: perso.nomTI,
                          prenom: perso.nomTO,
                          faction: perso.faction || t('card.noFaction'),
                          espece: perso.espece,
                          competences: perso.competences.map(c => c.nom),
                          pvTotal: perso.pv,
                          paTotal: perso.pa,
                          scoreBagarre: perso.scoreBagarre,
                          email: perso.email,
                          pierresDeVie: perso.pierresDeVie,
                          abime: perso.abime,
                          goOrigine: perso.goOrigine,
                          especeGratuit: especes.find(e => e.nom === perso.espece)?.gratuit,
                          especeInterdit: especes.find(e => e.nom === perso.espece)?.interdit,
                          factionInterdit: (() => {
                            const faction = factions.find(f => f.nom === perso.faction);
                            if (!faction || !faction.titres) return 'Aucun';
                            const interdits: string[] = [];
                            faction.titres.forEach(titreNom => {
                              const titre = titresCarrieres.find(t => t.nom === titreNom);
                              if (titre && titre.incompatible) {
                                const incompatibles = titre.incompatible.split(',').map(s => s.trim());
                                interdits.push(...incompatibles);
                              }
                            });
                            return interdits.length > 0 ? interdits.join(' + ') : 'Aucun';
                          })(),
                          origines: factions.find(f => f.nom === perso.faction)?.origines || undefined,
                          marqueCollective: factions.find(f => f.nom === perso.faction)?.marque_collective || undefined,
                          marqueCollectiveDetail: factions.find(f => f.nom === perso.faction)?.marque_collective_detail || undefined,
                          marqueIndividuelleDetail: perso.marqueIndividuelleDetail || undefined,
                          marqueIndividuelle: perso.marqueIndividuelle || undefined,
                          glandeDraconique: perso.glandeDraconique || undefined,
                          sorts: perso.sorts,
                          ecolesMagie: perso.ecolesMagie,
                          ecolesRituelsMagie: perso.ecolesRituelsMagie,
                          sortsChoisis: perso.sortsChoisis,
                          rituelsChoisis: perso.rituelsChoisis,
                          afficherSortilleges: perso.afficherSortilleges || false
                        }}
                      />
                      <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                        <p className="text-xs text-amber-700 dark:text-amber-300">
                          {language === 'en'
                            ? "Remember to print and save your character sheet yourself. You can use the button above to download it as PDF."
                            : "N'oubliez pas d'imprimer et de sauvegarder vous-même votre fiche de personnage. Vous pouvez utiliser le bouton ci-dessus pour la télécharger en PDF."}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Personnages;
