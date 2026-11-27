import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTri } from "@/i18n/tri";
import { useSheetPreview } from "@/components/SheetPreview";
import { generateBlankCharacterSheetHTML } from "@/utils/blankCharacterSheetHTML";
import { downloadSheetPdf } from "@/utils/characterSheetPdf";

export const BlankCharacterSheet = () => {
  const { t, language } = useLanguage();
  const { L } = useTri();
  const { preview, previewDialog } = useSheetPreview();
  const handleDownload = async () => {
    const html = generateBlankCharacterSheetHTML(language, t);
    if (!await preview(html, L("Télécharger PDF", "Download PDF", "PDF downloaden"))) return;
    try { await downloadSheetPdf(html, `Barok_fiche_vierge_${language}.pdf`); }
    catch { toast.error(L("Le PDF n'a pas pu être généré. Réessayez.", "The PDF could not be generated. Please retry.", "De PDF kon niet worden gemaakt. Probeer opnieuw.")); }
  };
  return <>{previewDialog}<Button onClick={handleDownload} variant="outline" className="gap-2"><FileDown className="h-4 w-4" />{t('sheet.blankSheet')}</Button></>;
};
