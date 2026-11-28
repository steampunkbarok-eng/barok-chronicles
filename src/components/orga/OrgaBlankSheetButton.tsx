import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTri } from "@/i18n/tri";
import { useSheetPreview } from "@/components/SheetPreview";
import { generateOrgaBlankSheetHTML } from "@/utils/orgaBlankSheetHTML";
import { downloadSheetPdf } from "@/utils/characterSheetPdf";

export const OrgaBlankSheetButton = () => {
  const { t, language } = useLanguage();
  const { L } = useTri();
  const { preview, previewDialog } = useSheetPreview();
  const handle = async () => {
    const html = generateOrgaBlankSheetHTML(language, t);
    if (!await preview(html, L("Télécharger PDF", "Download PDF", "PDF downloaden"))) return;
    try { await downloadSheetPdf(html, `Barok_fiche_vierge_orga_${language}.pdf`); }
    catch { toast.error(L("Le PDF n'a pas pu être généré. Réessayez.", "The PDF could not be generated. Please retry.", "De PDF kon niet worden gemaakt. Probeer opnieuw.")); }
  };
  return <>{previewDialog}<Button size="sm" variant="outline" className="gap-2 mr-2" onClick={handle}><FileDown className="h-4 w-4" />{L("Fiche vierge à imprimer (Orga)", "Printable blank sheet (Orga)", "Blanco blad om af te drukken (Orga)")}</Button></>;
};
