import { Button } from "@/components/ui/button";
import { FileDown, Printer } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { generateCharacterSheetHTML } from "@/utils/characterSheetHTML";
import { downloadSheetPdf, printSheet } from "@/utils/characterSheetPdf";
import { tri } from "@/i18n/tri";
import { useSheetPreview } from "@/components/SheetPreview";

interface CharacterSheetProps {
  character: {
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
    sorts?: { niv1: number; niv2: number; niv3: number; niv4: number };
    afficherSortilleges?: boolean;
    ecolesMagie?: string[];
    ecolesRituelsMagie?: string[];
    sortsChoisis?: string[];
    rituelsChoisis?: string[];
    glandeDraconique?: string;
  };
}

export const CharacterSheet = ({ character }: CharacterSheetProps) => {
  const { language, t } = useLanguage();
  const { preview, previewDialog } = useSheetPreview();
  
  const handlePrint = () => {
    try { printSheet(generateCharacterSheetHTML(character, language, t)); }
    catch { toast.error(tri(language, "Autorisez l'ouverture de la fenêtre d'impression.", "Allow the print window to open.", "Sta toe dat het afdrukvenster wordt geopend.")); }
  };

  const handleDownloadPDF = async () => {
    const html = generateCharacterSheetHTML(character, language, t);
    if (!await preview(html, tri(language, "Télécharger PDF", "Download PDF", "PDF downloaden"))) return;
    try { await downloadSheetPdf(html, `Fiche_${character.nom}.pdf`); }
    catch { toast.error(tri(language, "Le PDF n'a pas pu être généré. Réessayez.", "The PDF could not be generated. Please retry.", "De PDF kon niet worden gemaakt. Probeer opnieuw.")); }
  };

  return (
    <div className="flex gap-2 mt-4">
      {previewDialog}
      <Button onClick={handlePrint} variant="outline" className="gap-2">
        <Printer className="h-4 w-4" />
        {tri(language, "Imprimer", "Print", "Afdrukken")}
      </Button>
      <Button onClick={handleDownloadPDF} variant="outline" className="gap-2">
        <FileDown className="h-4 w-4" />
        {tri(language, "Télécharger PDF", "Download PDF", "PDF downloaden")}
      </Button>
    </div>
  );
};
